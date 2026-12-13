// TutorApplicationPage - the 3-step form for students who want to become a peer tutor.
// Route: /become-a-tutor/apply
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import FieldError from '../../components/FieldError.jsx';
import Footer from '../../components/Footer.jsx';
import { gradeFilters, placeChoices, subjectChoices, timeChoices, weekDays } from '../../data/sampleData.js';
import { useAuth } from '../../auth/AuthContext.jsx';
import { apiRequest } from '../../lib/api.js';
import { gradeFilters, placeChoices, subjectChoices, timeChoices, weekDays } from '../data/constants.js';

// The name of each step
const stepTitles = ['Subjects and grades', 'Available times', 'About you'];

// The rules from the Become a Tutor page
const LOWEST_GRADE_LEVEL = 9; // tutors must be in Grade 9 or higher
const MAX_SUBJECTS = 3;
const MIN_AVERAGE = 88; // the lowest average (GWA) allowed
const MIN_SUBJECT_GRADE = 90; // the lowest grade allowed in a subject they want to teach

// Look of the text boxes and menus
const inputClass =
  'w-full min-h-[48px] px-space-md py-space-sm rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary';
// Look of the labels
const labelClass = 'font-label-lg text-label-lg text-on-surface';

// Gets the number from a grade, e.g. 'Grade 11 SHS' -> 11
function getGradeNumber(gradeText) {
  return Number(gradeText?.split(' ')[1]) || 0;
}

// True if the text is a number from `lowest` to 100
function isGradeFrom(lowest, text) {
  return text !== '' && Number(text) >= lowest && Number(text) <= 100;
}

export default function TutorApplicationPage() {
  const { user } = useAuth();
  const myGradeNumber = getGradeNumber(user.grade);

  // Which step is showing: 1, 2 or 3
  const [currentStep, setCurrentStep] = useState(1);
  // The error message of each field, e.g. { reason: 'Please tell us why you want to tutor.' }
  const [errors, setErrors] = useState({});
  // true = the application was sent, so we show the success screen.
  // It starts as true if the student already applied before.
  const [isSubmitted, setIsSubmitted] = useState(user.tutorStatus === 'pending');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitMessage, setSubmitMessage] = useState('The coordinator will review it within 3 school days.');

  // Everything the student chooses or types, kept in one object
  const [form, setForm] = useState({
    subjects: [], // e.g. ['Biology', 'Chemistry']
    helpGrades: [], // e.g. ['Grade 7', 'Grade 8']
    availableDays: [], // e.g. ['Monday', 'Friday']
    availableTimes: [], // e.g. ['3:00 - 4:00 PM']
    preferredPlace: '', // '' = no preference
    gwa: '', // the student's average
    subjectGrades: {}, // one grade for each subject, e.g. { Biology: '95' }
    reason: '',
    teacherName: '',
    agreed: false,
  });

  // The grades this student can help: their own grade or lower.
  // slice(1) skips the first item, 'All Grades'.
  const gradeChoices = gradeFilters.slice(1).filter((grade) => getGradeNumber(grade) <= myGradeNumber);

  // Updates one field of the form, and hides its error because the student is fixing it
  function updateField(fieldName, value) {
    setForm({ ...form, [fieldName]: value });
    setErrors({ ...errors, [fieldName]: '' });
    setSubmitError('');
  }

  // For the checkboxes: adds a choice to a list, or removes it if it is already there
  function toggleChoice(fieldName, choice) {
    const oldList = form[fieldName];
    const newList = oldList.includes(choice) ? oldList.filter((item) => item !== choice) : [...oldList, choice];
    updateField(fieldName, newList);
  }

  // Updates the grade of one subject. `index` is the subject's place in the list (0, 1 or 2).
  function updateSubjectGrade(subject, index, value) {
    setForm({ ...form, subjectGrades: { ...form.subjectGrades, [subject]: value } });
    setErrors({ ...errors, ['subjectGrade' + index]: '' });
  }

  // Checks one step. Returns an error message for every field that has a problem,
  // or {} if the step is OK. Each field's name is also its id on the page, so we can jump to it.
  // The fields are checked from top to bottom, so the first error is the highest one on the page.
  function checkStep(step) {
    const problems = {};
    if (step === 1) {
      if (form.subjects.length === 0) problems.subjects = 'Please choose at least 1 subject.';
      if (form.subjects.length > MAX_SUBJECTS) problems.subjects = `Please choose up to ${MAX_SUBJECTS} subjects only.`;
      if (form.helpGrades.length === 0) problems.helpGrades = 'Please choose at least 1 grade level.';
    }
    if (step === 2) {
      if (form.availableDays.length === 0) problems.availableDays = 'Please choose at least 1 day.';
      if (form.availableTimes.length === 0) problems.availableTimes = 'Please choose at least 1 time.';
    }
    if (step === 3) {
      if (!isGradeFrom(0, form.gwa)) problems.gwa = 'Please enter your average as a number from 0 to 100.';
      else if (!isGradeFrom(MIN_AVERAGE, form.gwa)) problems.gwa = `Tutors need an average of at least ${MIN_AVERAGE}.`;

      // Check the grade of each subject the student chose
      form.subjects.forEach((subject, index) => {
        const grade = form.subjectGrades[subject] || ''; // '' if nothing was typed yet
        if (!isGradeFrom(0, grade)) problems['subjectGrade' + index] = 'Please enter a number from 0 to 100.';
        else if (!isGradeFrom(MIN_SUBJECT_GRADE, grade)) {
          problems['subjectGrade' + index] = `You need at least ${MIN_SUBJECT_GRADE} to teach this subject.`;
        }
      });

      if (form.reason.trim() === '') problems.reason = 'Please tell us why you want to tutor.';
      if (form.teacherName.trim() === '') problems.teacherName = 'Please enter the name of the teacher who can recommend you.';
      if (!form.agreed) problems.agreed = 'Please tick the agreement box to continue.';
    }
    return problems;
  }

  // Opens a step and scrolls back to the top of the page
  function openStep(step) {
    setCurrentStep(step);
    setErrors({});
    window.scrollTo(0, 0);
  }

  // Runs when "Continue" or "Submit application" is pressed
  async function handleNext(event) {
    event.preventDefault(); // stop the browser from reloading the page
    if (isSubmitting) return;

    const problems = checkStep(currentStep);
    setErrors(problems);
    const badFields = Object.keys(problems); // e.g. ['gwa', 'reason']
    if (badFields.length > 0) {
      document.getElementById(badFields[0]).focus(); // jump to the first error
      return;
    }

    if (currentStep < 3) {
      openStep(currentStep + 1);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');
    try {
      const result = await apiRequest('/api/tutor-applications', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setSubmitMessage(result.message);
      setIsSubmitted(true);
      window.scrollTo(0, 0);
    } catch (error) {
      if (error.field) {
        const stepByField = {
          subjects: 1,
          helpGrades: 1,
          availableDays: 2,
          availableTimes: 2,
        };
        setCurrentStep(stepByField[error.field] || 3);
        setErrors({ [error.field]: error.message });
      } else {
        setSubmitError(error.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  // Draws one group of checkboxes, with its title, hint and error message.
  // We use it 4 times below, so the same code is not repeated.
  //   fieldName = the list in the form, e.g. 'subjects'
  //   choices   = the choices to show, e.g. ['Biology', 'Chemistry']
  function renderCheckboxes(fieldName, title, hint, choices) {
    return (
      // A fieldset groups the checkboxes together, and its legend is their title
      <fieldset aria-describedby={fieldName + '-hint ' + fieldName + '-error'}>
        <legend className={labelClass}>{title}</legend>
        <p className="font-body-sm text-body-sm text-on-surface-variant" id={fieldName + '-hint'}>{hint}</p>

        {/* tabIndex="-1" lets our code jump here if there is an error */}
        <div className="my-space-sm grid grid-cols-1 sm:grid-cols-2 gap-space-sm focus:outline-none" id={fieldName} tabIndex="-1">
          {choices.map((choice) => {
            const isChecked = form[fieldName].includes(choice);
            return (
              // The checkbox is inside its label, so the whole box can be clicked
              <label
                key={choice}
                className={
                  'min-h-[48px] px-space-md py-space-sm rounded-xl border flex items-center gap-space-sm cursor-pointer font-body-md text-body-md transition-colors ' +
                  (isChecked
                    ? 'border-primary bg-surface-container text-primary font-semibold'
                    : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low')
                }
              >
                <input className="w-5 h-5 shrink-0" checked={isChecked} type="checkbox" onChange={() => toggleChoice(fieldName, choice)} />
                {choice}
              </label>
            );
          })}
        </div>

        <FieldError id={fieldName + '-error'} message={errors[fieldName]} />
      </fieldset>
    );
  }

  // If we should not show the form, this is the message to show instead (null = show the form)
  let infoMessage = null;
  if (isSubmitted) {
    infoMessage = {
      icon: 'task_alt',
      title: 'Application submitted',
      text: submitMessage,
    };
  } else if (user.tutorStatus === 'approved') {
    infoMessage = {
      icon: 'verified',
      title: 'You are already an approved tutor',
      text: 'Your tutor profile and schedule are available from the Tutor Dashboard.',
    };
  } else if (myGradeNumber < LOWEST_GRADE_LEVEL) {
    infoMessage = {
      icon: 'school',
      title: 'You can apply in Grade ' + LOWEST_GRADE_LEVEL,
      text: 'Peer tutors must be in Grade ' + LOWEST_GRADE_LEVEL + ' or higher. We hope to see you then!',
    };
  }

  return (
    // pb-16 leaves room for the phone tab bar (BottomNav). It is not needed on bigger screens.
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      <Navbar role="tutee" />

      <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="max-w-3xl mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-lg">
          {submitError && <p className="rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">{submitError}</p>}

          {infoMessage ? (
            /* ===== Message screen: application sent, or the student can't apply yet ===== */
            <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-lg md:p-space-xl flex flex-col items-center gap-space-md text-center">
              <div className="w-20 h-20 rounded-full bg-tertiary-fixed text-tertiary-container flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-[40px]">{infoMessage.icon}</span>
              </div>
              <h1 className="font-headline-md text-headline-md font-bold text-primary">{infoMessage.title}</h1>
              <p className="font-body-md text-body-md text-on-surface-variant">{infoMessage.text}</p>
              <Link
                className="min-h-[48px] px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center justify-center transition-colors"
                to="/find-tutors"
              >
                Back to Find Tutors
              </Link>
            </section>
          ) : (
            <>
              {/* ===== 1. Heading and progress ===== */}
              <div>
                <Link className="min-h-[44px] inline-flex items-center gap-space-xs text-primary hover:underline font-label-lg text-label-lg" to="/become-a-tutor">
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px]">arrow_back</span>
                  Back to Become a Tutor
                </Link>
                <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">Tutor Application</h1>
                <p className="mt-space-xs font-body-md text-body-md text-on-surface-variant">
                  Step {currentStep} of 3. It only takes a few minutes.
                </p>
              </div>

              {/* One bar for each step. The finished steps and the current step are navy. */}
              <ol className="grid grid-cols-3 gap-space-sm">
                {stepTitles.map((title, index) => {
                  const step = index + 1; // lists start counting at 0, but our steps start at 1
                  return (
                    <li key={title} aria-current={step === currentStep ? 'step' : undefined} className="flex flex-col gap-space-xs">
                      <span className={'h-2 rounded-full ' + (step <= currentStep ? 'bg-primary' : 'bg-surface-container-high')}></span>
                      <span className={'font-label-md text-label-md ' + (step === currentStep ? 'text-primary font-bold' : 'text-on-surface-variant')}>
                        {step}. {title}
                      </span>
                    </li>
                  );
                })}
              </ol>

              {/* ===== 2. The form ===== */}
              {/* noValidate turns off the browser's own error pop-ups, because we show our own */}
              <form
                className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-lg"
                noValidate
                onSubmit={handleNext}
              >
                {/* ----- STEP 1: Subjects and grades ----- */}
                {currentStep === 1 && (
                  <>
                    {renderCheckboxes('subjects', 'Subjects you can teach', `Choose 1 to ${MAX_SUBJECTS}. You need a grade of at least ${MIN_SUBJECT_GRADE} in each one.`, subjectChoices)}
                    {renderCheckboxes('helpGrades', 'Grade levels you can teach', 'You can help students in your grade or lower.', gradeChoices)}
                  </>
                )}

                {/* ----- STEP 2: Available times ----- */}
                {currentStep === 2 && (
                  <>
                    {renderCheckboxes('availableDays', 'Days you are free', 'Choose all the days you can tutor.', weekDays)}
                    {renderCheckboxes('availableTimes', 'Times you are free', 'These times are for all the days you chose. If you are approved, you can change them for each day.', timeChoices)}

                    <div className="flex flex-col gap-space-sm">
                      <label className={labelClass} htmlFor="preferredPlace">Preferred place (optional)</label>
                      <select
                        className={inputClass}
                        id="preferredPlace"
                        value={form.preferredPlace}
                        onChange={(event) => updateField('preferredPlace', event.target.value)}
                      >
                        <option value="">No preference</option>
                        {placeChoices.map((place) => (
                          <option key={place} value={place}>{place}</option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                {/* ----- STEP 3: About you ----- */}
                {currentStep === 3 && (
                  <>
                    <div className="flex flex-col gap-space-sm">
                      <label className={labelClass} htmlFor="gwa">Your average (GWA)</label>
                      {/* inputMode="decimal" opens the number keyboard on phones */}
                      <input
                        aria-describedby="gwa-error"
                        aria-invalid={Boolean(errors.gwa)}
                        className={inputClass}
                        id="gwa"
                        inputMode="decimal"
                        placeholder="e.g. 92.5"
                        type="text"
                        value={form.gwa}
                        onChange={(event) => updateField('gwa', event.target.value.trim())}
                      />
                      <FieldError id="gwa-error" message={errors.gwa} />
                    </div>

                    {/* One grade box for each subject chosen in step 1 */}
                    {form.subjects.map((subject, index) => (
                      <div key={subject} className="flex flex-col gap-space-sm">
                        <label className={labelClass} htmlFor={'subjectGrade' + index}>Your latest grade in {subject}</label>
                        <input
                          aria-describedby={'subjectGrade' + index + '-error'}
                          aria-invalid={Boolean(errors['subjectGrade' + index])}
                          className={inputClass}
                          id={'subjectGrade' + index}
                          inputMode="decimal"
                          placeholder="e.g. 95"
                          type="text"
                          value={form.subjectGrades[subject] || ''}
                          onChange={(event) => updateSubjectGrade(subject, index, event.target.value.trim())}
                        />
                        <FieldError id={'subjectGrade' + index + '-error'} message={errors['subjectGrade' + index]} />
                      </div>
                    ))}

                    <div className="flex flex-col gap-space-sm">
                      <label className={labelClass} htmlFor="reason">Why do you want to tutor?</label>
                      <textarea
                        aria-describedby="reason-count reason-error"
                        aria-invalid={Boolean(errors.reason)}
                        className={inputClass}
                        id="reason"
                        maxLength="500"
                        placeholder="e.g. I like explaining Math and want to help younger students feel confident."
                        rows="4"
                        value={form.reason}
                        onChange={(event) => updateField('reason', event.target.value)}
                      />
                      <p className="font-label-md text-label-md text-on-surface-variant" id="reason-count">{form.reason.length} of 500 characters</p>
                      <FieldError id="reason-error" message={errors.reason} />
                    </div>

                    <div className="flex flex-col gap-space-sm">
                      <label className={labelClass} htmlFor="teacherName">Teacher who can recommend you</label>
                      <input
                        aria-describedby="teacherName-error"
                        aria-invalid={Boolean(errors.teacherName)}
                        className={inputClass}
                        id="teacherName"
                        placeholder="e.g. Mr. David Aranas"
                        type="text"
                        value={form.teacherName}
                        onChange={(event) => updateField('teacherName', event.target.value)}
                      />
                      <FieldError id="teacherName-error" message={errors.teacherName} />
                    </div>

                    <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm">
                      <label className="min-h-[44px] flex items-start gap-space-sm cursor-pointer font-body-sm text-body-sm text-on-surface">
                        <input
                          aria-describedby="agreed-error"
                          aria-invalid={Boolean(errors.agreed)}
                          className="mt-0.5 w-5 h-5 shrink-0"
                          checked={form.agreed}
                          id="agreed"
                          type="checkbox"
                          onChange={(event) => updateField('agreed', event.target.checked)}
                        />
                        My answers are true. I agree that the coordinator can check my grades with the school, and I understand that tutoring is always free.
                      </label>
                      <FieldError id="agreed-error" message={errors.agreed} />
                    </div>
                  </>
                )}

                {/* ----- Buttons: side by side, or stacked on phones ----- */}
                <div className="flex flex-col-reverse sm:flex-row justify-between gap-space-sm">
                  {currentStep > 1 && (
                    <button
                      className="min-h-[48px] px-space-lg rounded-xl bg-surface-container text-primary hover:bg-surface-container-high font-label-lg text-label-lg transition-colors"
                      type="button"
                      onClick={() => openStep(currentStep - 1)}
                    >
                      Back
                    </button>
                  )}
                  {/* "sm:ml-auto" keeps this button on the right, even in step 1 */}
                  <button
                    className="min-h-[48px] sm:ml-auto px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold transition-colors disabled:opacity-60"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting…' : currentStep === 3 ? 'Submit application' : 'Continue'}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </main>

      <Footer />
      <BottomNav role="tutee" />
    </div>
  );
}
