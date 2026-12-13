// ApplicationReviewPage - the coordinator reads one tutor application and makes a decision.
// Route: /coordinator/applications/:applicationId
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../../components/Navbar.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import FieldError from '../../components/FieldError.jsx';
import Footer from '../../components/Footer.jsx';
import Toast from '../../components/Toast.jsx';
import daysAgoText from '../../components/js/daysAgoText.js';
import { apiRequest } from '../../lib/api.js';

// The text and colors of the status tag
const statusTags = {
  pending: { label: 'Pending review', colors: 'bg-secondary-fixed text-on-secondary-fixed' },
  approved: { label: 'Approved', colors: 'bg-tertiary-fixed text-tertiary-container' },
  waiting: { label: 'Waiting for applicant', colors: 'bg-surface-container text-primary' },
  declined: { label: 'Declined', colors: 'bg-error-container text-on-error-container' },
};

// The 3 decisions. Each id is also the new status of the application.
//   chosenColors = look of the option when it is selected
//   buttonColors = look of the confirm button
//   noteLabel    = the title of the note box ('' = this decision doesn't need a note)
const decisions = [
  {
    id: 'approved',
    label: 'Approve as tutor',
    hint: 'The student can start accepting requests.',
    icon: 'verified_user',
    iconColor: 'text-tertiary-container',
    chosenColors: 'border-tertiary-container bg-tertiary-fixed',
    noteLabel: '',
    buttonLabel: 'Approve application',
    buttonColors: 'bg-tertiary-container text-on-tertiary hover:bg-tertiary',
  },
  {
    id: 'waiting',
    label: 'Ask for more info',
    hint: 'Ask a question or request a missing document.',
    icon: 'contact_support',
    iconColor: 'text-secondary',
    chosenColors: 'border-secondary bg-secondary-fixed',
    noteLabel: 'What do you need from the student?',
    buttonLabel: 'Send question',
    buttonColors: 'bg-secondary-container text-on-surface hover:bg-secondary-fixed',
  },
  {
    id: 'declined',
    label: 'Decline kindly',
    hint: 'Explain why, and how the student can improve.',
    icon: 'cancel',
    iconColor: 'text-error',
    chosenColors: 'border-error bg-error-container',
    noteLabel: 'Kind message to the student',
    buttonLabel: 'Decline application',
    buttonColors: 'bg-error text-on-error hover:bg-on-error-container',
  },
];

// What the panel shows after a decision
const results = {
  approved: {
    icon: 'task_alt',
    iconColors: 'bg-tertiary-fixed text-tertiary-container',
    title: 'Approved as tutor',
    text: 'The student can now set their schedule and accept requests.',
  },
  waiting: {
    icon: 'mark_email_read',
    iconColors: 'bg-secondary-fixed text-on-secondary-fixed',
    title: 'Question sent',
    text: 'You can review this application again after the student answers.',
  },
  declined: {
    icon: 'forward_to_inbox',
    iconColors: 'bg-error-container text-on-error-container',
    title: 'Application declined',
    text: 'Your message was sent. The student can improve and apply again.',
  },
};

// Look of the white cards and their headings
const cardClass = 'bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-sm';
const headingClass = 'font-title-md text-title-md font-bold text-on-surface';

export default function ApplicationReviewPage() {
  // The application's id from the URL,
  // e.g. /coordinator/applications/application-1 -> 'application-1'
  const { applicationId } = useParams();

  const [applications, setApplications] = useState([]);
  const [application, setApplication] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  // Which decision is selected: 'approved', 'waiting', 'declined' or '' (none yet)
  const [choice, setChoice] = useState('');
  // The note to the student, and the error message under it
  const [note, setNote] = useState('');
  const [noteError, setNoteError] = useState('');
  // The message in the Toast ('' = nothing is showing)
  const [toastMessage, setToastMessage] = useState('');

  // "Next application" opens this same page with a different id, so React keeps the old
  // values above. This runs when the id changes, so each application starts with an empty panel.
  useEffect(() => {
    let active = true;
    setChoice('');
    setNote('');
    setNoteError('');
    setLoadError('');
    setActionError('');
    setApplication(null);
    setIsLoading(true);
    Promise.all([
      apiRequest(`/api/tutor-applications/${encodeURIComponent(applicationId)}`),
      apiRequest('/api/coordinator/applications?status=all'),
    ])
      .then(([item, allApplications]) => {
        if (!active) return;
        setApplication(item);
        setApplications(allApplications);
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [applicationId]);

  if (isLoading) {
    return (
      <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
        <Navbar role="coordinator" />
        <main className="min-h-[calc(100vh-280px)] p-space-xl text-center" role="status">Loading application…</main>
        <BottomNav role="coordinator" />
      </div>
    );
  }

  if (!application) {
    return (
      <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
        <Navbar role="coordinator" />
        <main className="w-full px-gutter-mobile py-space-xl min-h-[calc(100vh-280px)] flex flex-col items-center gap-space-md text-center">
          <span aria-hidden="true" className="material-symbols-outlined text-[48px] text-primary">search_off</span>
          <h1 className="font-headline-md text-headline-md font-bold text-primary">{loadError || "We couldn't find this application"}</h1>
          <Link className="min-h-[44px] flex items-center text-primary hover:underline font-label-lg text-label-lg" to="/coordinator">
            Back to applications
          </Link>
        </main>
        <Footer />
        <BottomNav role="coordinator" />
      </div>
    );
  }

  // This application's place in the list, for "1 of 3".
  // findIndex() starts counting at 0, so we add 1.
  const position = applications.findIndex((item) => item.id === applicationId) + 1;
  // Another application that still needs a review (undefined if there are none)
  const nextApplication = applications.find((item) => item.status === 'pending' && item.id !== applicationId);

  const firstName = application.name.split(' ')[0];
  const statusTag = statusTags[application.status];
  // The details of the selected decision (undefined if none is selected)
  const chosenDecision = decisions.find((decision) => decision.id === choice);
  // The result to show (undefined while the application is still pending)
  const result = results[application.status];

  // The 3 checks. isDone decides the icon: green check or amber clock.
  const checklist = [
    { isDone: application.averageVerified, doneText: `Average verified (${application.gwa})`, waitingText: `Average not verified yet (${application.gwa})` },
    { isDone: application.recommendationReceived, doneText: 'Teacher recommendation received', waitingText: 'Waiting for the teacher recommendation' },
    { isDone: application.parentConsent, doneText: 'Parent consent received', waitingText: 'Waiting for parent consent' },
  ];

  // Selects one of the 3 decisions
  function chooseDecision(decisionId) {
    setChoice(decisionId);
    setNoteError('');
  }

  async function saveDecision(newStatus, newNote, message) {
    setIsSaving(true);
    setActionError('');
    try {
      const result = await apiRequest(`/api/tutor-applications/${encodeURIComponent(application.id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ decision: newStatus, note: newNote || '' }),
      });
      setApplication((current) => ({ ...current, status: newStatus, reviewNote: newNote }));
      setApplications((current) => current.map((item) => (
        item.id === application.id ? { ...item, status: newStatus, reviewNote: newNote } : item
      )));
      setToastMessage(result.message || message);
    } catch (error) {
      setActionError(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  // Runs when the confirm button is pressed
  function handleConfirm() {
    // "Ask for more info" and "Decline kindly" need a note
    if (chosenDecision.noteLabel !== '' && note.trim() === '') {
      setNoteError('Please write a short note for the student.');
      document.getElementById('decision-note').focus(); // jump to the note box
      return;
    }

    if (choice === 'approved') saveDecision('approved', null, `${firstName} is now a peer tutor.`);
    if (choice === 'waiting') saveDecision('waiting', note.trim(), `Your question was sent to ${firstName}.`);
    if (choice === 'declined') saveDecision('declined', note.trim(), `Your message was sent to ${firstName}.`);
  }

  // Runs when "Undo" is pressed: the application goes back to pending.
  // The selected decision and the note stay, so they are easy to change.
  function undoDecision() {
    saveDecision('pending', null, 'Decision undone. This application is pending again.');
  }

  return (
    // pb-16 leaves room for the phone tab bar (BottomNav). It is not needed on bigger screens.
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      <Navbar role="coordinator" />

      <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="max-w-[1200px] mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-lg">
          {actionError && <p className="rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">{actionError}</p>}

          {/* ===== 1. Back link, then the applicant's name and status ===== */}
          <div className="flex flex-col gap-space-sm">
            <Link className="min-h-[44px] self-start flex items-center gap-space-xs text-primary hover:underline font-label-lg text-label-lg" to="/coordinator">
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">arrow_back</span>
              Back to applications ({position} of {applications.length})
            </Link>
            <div className="flex flex-wrap items-center gap-space-md">
              <span aria-hidden="true" className="w-16 h-16 shrink-0 rounded-full bg-primary-container text-on-primary font-headline-sm text-headline-sm font-bold flex items-center justify-center">
                {application.initials}
              </span>
              <div>
                <h1 className="font-headline-md text-headline-md font-bold text-primary">{application.name}</h1>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {application.gradeLabel} · {application.strand} · Applied {daysAgoText(application.daysAgo)}
                </p>
              </div>
              <span className={'px-space-md py-1 rounded-full font-label-lg text-label-lg font-bold ' + statusTag.colors}>{statusTag.label}</span>
            </div>
          </div>

          {/* ===== 2. Two columns: the left one is wider. On phones and tablets they are stacked. ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-space-lg">

            {/* ----- LEFT: the application ----- */}
            <div className="lg:col-span-2 flex flex-col gap-space-md">

              {/* Checklist */}
              <section className={cardClass}>
                <h2 className={headingClass}>Checklist</h2>
                <ul className="flex flex-col gap-space-sm">
                  {checklist.map((check) => (
                    <li key={check.doneText} className="flex items-center gap-space-sm font-body-md text-body-md text-on-surface">
                      <span
                        aria-hidden="true"
                        className={'material-symbols-outlined shrink-0 text-[24px] ' + (check.isDone ? 'text-tertiary-container' : 'text-secondary')}
                      >
                        {check.isDone ? 'check_circle' : 'schedule'}
                      </span>
                      {check.isDone ? check.doneText : check.waitingText}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Subjects and grade levels */}
              <section className={cardClass}>
                <h2 className={headingClass}>Subjects {firstName} wants to teach</h2>
                <ul className="flex flex-wrap gap-space-sm">
                  {application.subjects.map((subject) => (
                    <li key={subject.name} className="px-space-md py-space-sm rounded-xl bg-surface-container font-label-lg text-label-lg text-on-surface">
                      {subject.name}: <strong className="text-primary">{subject.grade}</strong>
                    </li>
                  ))}
                </ul>
                {/* Remove "Grade " and " SHS", so ['Grade 7', 'Grade 11 SHS'] becomes "7, 11" */}
                <p className="font-body-md text-body-md text-on-surface">
                  Can help: Grades {application.helpGrades.map((grade) => grade.replace('Grade ', '').replace(' SHS', '')).join(', ')}
                </p>
              </section>

              {/* Available times and preferred place */}
              <section className={cardClass}>
                <h2 className={headingClass}>Available times</h2>
                <ul className="flex flex-wrap gap-space-sm">
                  {application.availableTimes.map((time) => (
                    <li key={time} className="px-space-md py-space-xs rounded-full bg-surface-container font-label-lg text-label-lg text-primary">{time}</li>
                  ))}
                </ul>
                <p className="flex items-center gap-space-xs font-body-md text-body-md text-on-surface">
                  <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-[20px] text-primary">location_on</span>
                  Preferred place: {application.preferredPlace || 'No preference'}
                </p>
              </section>

              {/* The student's reason */}
              <section className={cardClass}>
                <h2 className={headingClass}>Why I want to tutor</h2>
                <blockquote className="pl-space-md border-l-4 border-primary-container font-body-md text-body-md text-on-surface">
                  “{application.reason}”
                </blockquote>
              </section>

              {/* The teacher's comment */}
              <section className={cardClass}>
                <h2 className={headingClass}>Teacher's comment</h2>
                {application.teacherComment ? (
                  <blockquote className="pl-space-md border-l-4 border-tertiary-container font-body-md text-body-md text-on-surface">
                    “{application.teacherComment}”
                  </blockquote>
                ) : (
                  <p className="font-body-md text-body-md text-on-surface-variant">No comment yet.</p>
                )}
                <p className="font-body-sm text-body-sm text-on-surface-variant">{application.teacherName}</p>
              </section>
            </div>

            {/* ----- RIGHT: the decision -----
                "lg:sticky" keeps this panel on the screen while the left side scrolls (computers only) */}
            <section className={cardClass + ' lg:sticky lg:top-20'}>
              <h2 className={headingClass}>Your decision</h2>

              {result ? (
                /* After a decision: show the result */
                <div className="flex flex-col items-center gap-space-sm text-center">
                  <span className={'w-16 h-16 rounded-full flex items-center justify-center ' + result.iconColors}>
                    <span aria-hidden="true" className="material-symbols-outlined text-[32px]">{result.icon}</span>
                  </span>
                  <h3 className="font-title-md text-title-md font-bold text-on-surface">{result.title}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{result.text}</p>
                  {application.reviewNote && (
                    <p className="w-full p-space-sm rounded-xl bg-surface-container-low font-body-sm text-body-sm text-on-surface text-left break-words">
                      Your note: “{application.reviewNote}”
                    </p>
                  )}

                  {/* If there are no more applications to review, go back to the Overview page instead */}
                  <Link
                    className="w-full min-h-[48px] px-space-md rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center justify-center transition-colors"
                    to={nextApplication ? `/coordinator/applications/${nextApplication.id}` : '/coordinator'}
                  >
                    {nextApplication ? 'Next application' : 'All done! Back to Overview'}
                  </Link>
                  <button
                    className="w-full min-h-[44px] px-space-md rounded-xl text-primary hover:bg-surface-container-low font-label-lg text-label-lg transition-colors"
                    type="button"
                    disabled={isSaving}
                    onClick={undoDecision}
                  >
                    Undo
                  </button>
                </div>
              ) : (
                /* Before a decision: show the 3 options, the note box and the confirm button */
                <>
                  {decisions.map((decision) => {
                    const isChosen = decision.id === choice;
                    return (
                      // aria-pressed tells screen readers which option is selected
                      <button
                        key={decision.id}
                        aria-pressed={isChosen}
                        className={
                          'p-space-md rounded-xl border-2 flex items-center gap-space-md text-left transition-colors ' +
                          (isChosen ? decision.chosenColors : 'border-outline-variant hover:bg-surface-container-low')
                        }
                        type="button"
                        onClick={() => chooseDecision(decision.id)}
                      >
                        <span aria-hidden="true" className={'material-symbols-outlined shrink-0 text-[28px] ' + decision.iconColor}>{decision.icon}</span>
                        <span className="flex flex-col">
                          <span className="font-title-sm text-title-sm font-bold text-on-surface">{decision.label}</span>
                          <span className="font-body-sm text-body-sm text-on-surface-variant">{decision.hint}</span>
                        </span>
                      </button>
                    );
                  })}

                  {/* Note box, only for the decisions that need a note */}
                  {chosenDecision && chosenDecision.noteLabel !== '' && (
                    <div className="flex flex-col gap-space-xs">
                      <label className="font-label-lg text-label-lg text-on-surface" htmlFor="decision-note">{chosenDecision.noteLabel} (required)</label>
                      <textarea
                        aria-describedby="decision-note-error"
                        aria-invalid={noteError !== ''}
                        className="w-full p-space-sm rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                        id="decision-note"
                        maxLength="500"
                        rows="4"
                        value={note}
                        onChange={(event) => {
                          setNote(event.target.value);
                          setNoteError('');
                        }}
                      />
                      <FieldError id="decision-note-error" message={noteError} />
                    </div>
                  )}

                  {/* Confirm button. Its text and color change with the decision,
                      and it can't be clicked until one is selected. */}
                  <button
                    className={
                      'min-h-[48px] px-space-md rounded-xl font-label-lg text-label-lg font-bold transition-colors ' +
                      (chosenDecision ? chosenDecision.buttonColors : 'bg-surface-container-high text-on-surface-variant cursor-not-allowed') +
                      (isSaving ? ' opacity-60' : '')
                    }
                    disabled={!chosenDecision || isSaving}
                    type="button"
                    onClick={handleConfirm}
                  >
                    {isSaving ? 'Saving decision…' : chosenDecision ? chosenDecision.buttonLabel : 'Choose a decision first'}
                  </button>
                </>
              )}
            </section>
          </div>
        </div>
      </main>

      <Footer />
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
      <BottomNav role="coordinator" />
    </div>
  );
}
