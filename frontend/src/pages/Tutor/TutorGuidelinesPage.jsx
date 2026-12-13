// TutorGuidelinesPage - the Peer Tutor Code of Conduct and Academic Ethics.
// Route: /guidelines  (anyone can read it)
import { Link } from 'react-router-dom';
import PageShell from '../../components/PageShell.jsx';
import { useAuth } from '../../auth/AuthContext.jsx';

const rules = [
  { number: '01', tag: 'Integrity first', title: 'Explain, never complete graded work', text: 'Tutors never solve homework, write essays, or take exams for tutees. Ask guiding questions instead of giving answers.' },
  { number: '02', tag: 'Physical safety', title: 'Campus-only supervised sessions', text: 'Sessions happen only in the Learning Resource Center or other designated study spaces, with faculty nearby. No private or off-campus meetings.' },
  { number: '03', tag: 'Kindness', title: 'Be respectful, patient and kind', text: 'Never tease, demean or get angry at a tutee who is struggling. Sarcasm and gossip about someone’s grades are not allowed.' },
  { number: '04', tag: 'Non-commercial', title: 'No money, no gifts, no favors', text: 'PeerLink is free. Asking for money, treats or favors in return for tutoring is strictly prohibited.' },
  { number: '05', tag: 'RA 10173 and DepEd', title: 'Protect student privacy', text: 'Keep a tutee’s grades, LRN, and phone number private. Never post tutoring sessions, worksheets or photos online.' },
];

const phases = [
  { phase: 'Phase 1', time: '0–10 min', title: 'Warm welcome', text: 'Greet warmly. Ask open questions to find out what is confusing, and agree on 1–2 goals for the session.' },
  { phase: 'Phase 2', time: '10–35 min', title: 'Guided demonstration', text: 'Break the idea into small steps. Think out loud and show the reasoning, not only the answer.' },
  { phase: 'Phase 3', time: '35–50 min', title: 'Independent practice', text: 'Let the tutee try a similar problem alone while you watch. Give gentle corrections.' },
  { phase: 'Phase 4', time: '50–60 min', title: 'Wrap-up', text: 'Summarize 3 key ideas and log the session on PeerLink.' },
];

const minorInfractions = [
  'Arriving 15+ minutes late without telling the tutee in the app',
  'Not confirming the session log within 24 hours',
  'Making too much noise in the Learning Resource Center',
];
const majorInfractions = [
  'Academic dishonesty: writing essays or answering graded quizzes for a tutee',
  'Asking for money, gifts or favors',
  'Harassment, sharing private records, or meeting off campus',
];

export default function TutorGuidelinesPage() {
  const { user } = useAuth();
  // Tutees and visitors can apply. Tutors and coordinators don't need to.
  const canApply = !user || user.role === 'tutee' || user.role === 'both';
  const applyLink = user ? '/become-a-tutor' : '/signup';

  return (
    <PageShell>
      <main className="max-w-[1200px] mx-auto w-full px-gutter-mobile md:px-gutter pt-space-md md:pt-space-lg pb-12 flex flex-col gap-space-xl">
        {/* Hero */}
        <section className="rounded-3xl bg-gradient-to-br from-surface-container-low to-surface-container p-space-lg md:p-space-xl flex flex-col gap-space-md">
          <span className="self-start px-space-md py-space-xs rounded-full bg-surface-container-lowest text-primary font-label-md text-label-md font-bold">
            USPF Basic Education Department standard
          </span>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">Peer tutor code of conduct and academic ethics</h1>
          <p className="max-w-3xl font-body-md text-body-md text-on-surface-variant">
            The rules every JHS and SHS peer tutor follows. They protect learners, keep tutoring honest, and build trusted peer leadership.
          </p>
          <div className="flex flex-wrap gap-space-sm">
            {/* BACKEND TODO: add the real handbook PDF (for example in the public folder) and link to it here */}
            <button className="min-h-[48px] px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center gap-space-sm print:hidden" type="button" onClick={() => window.print()}>
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">print</span>
              Print this page
            </button>
            {canApply && (
              <Link className="min-h-[48px] px-space-lg rounded-xl bg-surface-container-lowest text-primary font-label-lg text-label-lg flex items-center gap-space-sm print:hidden" to={applyLink}>
                <span aria-hidden="true" className="material-symbols-outlined text-[20px]">volunteer_activism</span>
                {user ? 'Apply to be a tutor' : 'Sign up to apply'}
              </Link>
            )}
          </div>
        </section>

        {/* 5 rules */}
        <section className="flex flex-col gap-space-md">
          <h2 className="font-headline-md text-headline-md text-primary font-bold">5 golden rules for tutors</h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
            {rules.map((rule) => (
              <li key={rule.number} className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md flex flex-col gap-space-sm">
                <div className="flex items-center justify-between gap-space-sm">
                  <span className="font-headline-sm text-headline-sm font-bold text-primary-container">{rule.number}</span>
                  <span className="px-space-sm py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md font-bold">{rule.tag}</span>
                </div>
                <h3 className="font-title-sm text-title-sm font-bold text-on-surface">{rule.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{rule.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Quote */}
        <section className="rounded-3xl bg-primary text-on-primary p-space-lg md:p-space-xl">
          <p className="font-label-md text-label-md text-secondary-fixed font-bold uppercase">Our philosophy</p>
          <blockquote className="mt-space-sm font-headline-sm text-headline-sm font-bold">“The goal of a tutor is not to impress, but to empower.”</blockquote>
          <p className="mt-space-sm max-w-3xl font-body-md text-body-md text-on-primary-container">
            When a tutee leaves a session, they should feel confident enough to try the next quiz alone.
          </p>
        </section>

        {/* 60 minute session */}
        <section className="flex flex-col gap-space-md">
          <h2 className="font-headline-md text-headline-md text-primary font-bold">A good session: the 60-minute plan</h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {phases.map((phase) => (
              <li key={phase.phase} className="bg-surface-container-lowest rounded-2xl border border-outline-variant border-t-4 border-t-primary p-space-md flex flex-col gap-space-xs">
                <p className="font-label-md text-label-md text-on-surface-variant">{phase.phase} · {phase.time}</p>
                <h3 className="font-title-sm text-title-sm font-bold text-on-surface">{phase.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{phase.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Violations */}
        <section className="flex flex-col gap-space-md">
          <h2 className="font-headline-md text-headline-md text-primary font-bold">What happens when rules are broken</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md flex flex-col gap-space-sm">
              <h3 className="font-title-md text-title-md font-bold text-on-surface">Minor infractions</h3>
              <ul className="flex flex-col gap-space-xs">
                {minorInfractions.map((item) => <li key={item} className="p-space-sm rounded-lg bg-surface-container-low font-body-sm text-body-sm text-on-surface">{item}</li>)}
              </ul>
              <p className="font-label-md text-label-md text-on-surface-variant">What happens: a written reminder, then one-on-one coaching with Guidance.</p>
            </div>
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md flex flex-col gap-space-sm">
              <h3 className="font-title-md text-title-md font-bold text-error">Major infractions</h3>
              <ul className="flex flex-col gap-space-xs">
                {majorInfractions.map((item) => <li key={item} className="p-space-sm rounded-lg bg-error-container text-on-error-container font-body-sm text-body-sm">{item}</li>)}
              </ul>
              <p className="font-label-md text-label-md text-on-surface-variant">What happens: the tutor is removed right away and the case goes to the Prefect.</p>
            </div>
          </div>
          <p className="p-space-md rounded-xl bg-surface-container-low font-body-sm text-body-sm text-on-surface-variant">
            <strong className="text-on-surface">Appeals:</strong> a tutor may send a letter of appeal to the Basic Education Guidance Committee within five (5) school days of a citation.
          </p>
        </section>

        {/* Next steps */}
        <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-md print:hidden">
          <h2 className="font-title-lg text-title-lg font-bold text-primary">Where to next?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
            <Link className="min-h-[48px] px-space-md rounded-xl bg-surface-container-low hover:bg-surface-container text-primary font-label-lg text-label-lg flex items-center justify-between" to="/safety">
              Safety and reporting <span aria-hidden="true" className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </Link>
            <Link className="min-h-[48px] px-space-md rounded-xl bg-surface-container-low hover:bg-surface-container text-primary font-label-lg text-label-lg flex items-center justify-between" to="/">
              Back to home <span aria-hidden="true" className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </Link>
          </div>
        </section>
      </main>
    </PageShell>
  );
}