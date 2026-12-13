// LegalPage - the Privacy Notice and the Terms of Service, in plain language.
// Routes: /privacy and /terms (anyone can read them, even without logging in)
//
// IMPORTANT: this is a DRAFT written for the project. Before real students use PeerLink,
// the USPF Data Protection Officer and the Basic Education Department must read it and
// change anything that is not right.
import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell.jsx';
import { guidanceOffice } from '../data/contacts.js';

const privacySections = [
  {
    title: 'What we collect',
    points: [
      'Your name, school email, grade level and section or strand.',
      'Your Learner Reference Number (LRN), only to check that you are a USPF student. It is never shown to other students.',
      'Your sessions: who tutored whom, the subject, topic, date, place, ratings and feedback.',
      'If you apply to tutor: your grades, your reason, and the teacher who recommends you.',
      'Safety reports you send, and your answers when the coordinator follows up.',
    ],
  },
  {
    title: 'Why we collect it',
    points: [
      'To match you with a tutor or tutee and organize supervised sessions on campus.',
      'To count service hours for peer tutors.',
      'To keep students safe and respond to reports.',
      'To make summaries for the Basic Education Department (the coordinator sees names; reports for the department should not show private details).',
    ],
  },
  {
    title: 'Who can see it',
    points: [
      'Tutors and tutees only see what they need for a session (name, grade, subject). Tutee names are shortened in a tutor’s feedback log.',
      'Faculty coordinators and the Guidance Office can see sessions, applications and safety reports.',
      'We do not sell your data and we do not show advertisements.',
    ],
  },
  {
    title: 'Your rights (Republic Act 10173)',
    points: [
      'You can ask to see the data we hold about you, correct it, or ask us to delete it when the law allows.',
      'You can complain if you think your data was misused.',
      'If you are under 18, your parent or guardian may also use these rights for you.',
    ],
  },
];

const termsSections = [
  {
    title: 'What PeerLink is',
    points: [
      'A free, non-commercial peer tutoring program of the USPF Basic Education Department.',
      'Only for current USPF JHS and SHS students and faculty.',
    ],
  },
  {
    title: 'Rules for everyone',
    points: [
      'Be respectful, honest and kind. Bullying and harassment are not allowed.',
      'Sessions are held only in supervised school spaces, before the 6:00 PM curfew.',
      'Never ask for or give money, gifts or favors for tutoring.',
      'Keep other students’ personal information private. Do not post sessions, worksheets or photos online.',
    ],
  },
  {
    title: 'Rules for tutors',
    points: [
      'Explain; never do graded work (homework, essays or exams) for a tutee.',
      'Follow the Tutor Code of Conduct. Break it and the coordinator may suspend or remove you.',
    ],
  },
  {
    title: 'Your account',
    points: [
      'Keep your password private. You are responsible for what happens on your account.',
      'Tell the coordinator if you think someone else used your account.',
      'The coordinator may suspend an account that breaks these terms.',
    ],
  },
];

export default function LegalPage({ type }) {
  const isPrivacy = type === 'privacy';
  const sections = isPrivacy ? privacySections : termsSections;

  return (
    <PageShell>
      <main className="max-w-3xl mx-auto w-full px-gutter-mobile md:px-gutter pt-space-md md:pt-space-lg pb-12 flex flex-col gap-space-lg">
        <div>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">
            {isPrivacy ? 'Privacy Notice (RA 10173)' : 'Terms of Service'}
          </h1>
          <p className="mt-space-xs font-body-md text-body-md text-on-surface-variant">
            {isPrivacy
              ? 'How PeerLink handles your personal information, in plain words.'
              : 'The simple rules for using PeerLink.'}
          </p>
        </div>

        <p className="p-space-md rounded-xl bg-secondary-fixed text-on-secondary-fixed font-body-sm text-body-sm" role="note">
          This is a draft. It must be reviewed and approved by the USPF Data Protection Officer and the Basic Education Department before it is final.
        </p>

        {sections.map((section) => (
          <section key={section.title} className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-sm">
            <h2 className="font-title-md text-title-md font-bold text-on-surface">{section.title}</h2>
            <ul className="list-disc pl-space-lg flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant">
              {section.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </section>
        ))}

        <section className="bg-surface-container-low rounded-2xl p-space-md md:p-space-lg flex flex-col gap-space-sm">
          <h2 className="font-title-md text-title-md font-bold text-on-surface">Questions or concerns?</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Please contact the {guidanceOffice.name} ({guidanceOffice.location}, {guidanceOffice.hours}) or email {guidanceOffice.email}.
          </p>
          <div className="flex flex-wrap gap-space-sm">
            <Link className="min-h-[44px] flex items-center text-primary hover:underline font-label-lg text-label-lg" to={isPrivacy ? '/terms' : '/privacy'}>
              {isPrivacy ? 'Read the Terms of Service' : 'Read the Privacy Notice'}
            </Link>
            <Link className="min-h-[44px] flex items-center text-primary hover:underline font-label-lg text-label-lg" to="/safety">Safety &amp; Reporting</Link>
          </div>
        </section>
      </main>
    </PageShell>
  );
}