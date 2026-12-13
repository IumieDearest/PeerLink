// TutorApplicationStatusPage - "My Application Status": where the student's tutor application is.
// Route: /become-a-tutor/status
// Data: GET /api/tutor-applications/mine -> { status, reviewNote, submittedAt, reviewedAt }
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import BottomNav from '../components/BottomNav.jsx';
import Footer from '../components/Footer.jsx';
import { useAuth } from '../auth/AuthContext.jsx';
import { apiRequest } from '../lib/api.js';

// What to show for each status
const statusInfo = {
  none: {
    icon: 'edit_document', colors: 'bg-surface-container text-primary',
    title: 'You have not applied yet',
    text: 'Good at a subject? Send an application and the coordinator will review it within 3 school days.',
  },
  pending: {
    icon: 'hourglass_top', colors: 'bg-secondary-fixed text-on-secondary-fixed',
    title: 'Your application is under review',
    text: 'The coordinator will review it within 3 school days. You will see the result here.',
  },
  waiting: {
    icon: 'help', colors: 'bg-secondary-fixed text-on-secondary-fixed',
    title: 'The coordinator needs more information',
    text: 'Please read the message below, then update your application and send it again.',
  },
  approved: {
    icon: 'verified', colors: 'bg-tertiary-fixed text-tertiary-container',
    title: 'You are an approved peer tutor!',
    text: 'Tutees can now send you session requests. Open your Tutor Dashboard to set your schedule.',
  },
  declined: {
    icon: 'info', colors: 'bg-error-container text-on-error-container',
    title: 'Your application was not approved this time',
    text: 'You can read the reason below. You are welcome to improve your application and apply again.',
  },
};

// '2026-12-01T03:20:00Z' -> 'December 1, 2026' (in Philippine time)
function formatDate(timestamp) {
  if (!timestamp) return '';
  return new Date(timestamp).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'Asia/Manila' });
}

export default function TutorApplicationStatusPage() {
  const { user, refreshUser } = useAuth();
  const [application, setApplication] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setLoadError('');
    apiRequest('/api/tutor-applications/mine')
      .then((result) => {
        if (!active) return;
        setApplication(result);
        // Just approved? Ask the server for the user again, so the new role and menus show up.
        if (result.status === 'approved' && user.tutorStatus !== 'approved') {
          refreshUser().catch(() => {});
        }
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
    // user.tutorStatus is left out on purpose, so refreshing the user doesn't load this page again
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadCount]);

  const status = application ? application.status : 'none';
  const info = statusInfo[status];

  // The 3 steps of the timeline. `state` is 'done', 'current' or 'later'.
  const decided = ['approved', 'declined', 'waiting'].includes(status);
  const steps = [
    { title: 'Application sent', detail: application && application.submittedAt ? formatDate(application.submittedAt) : 'Not sent yet', state: status === 'none' ? 'later' : 'done' },
    { title: 'Coordinator review', detail: status === 'pending' ? 'In progress' : decided ? 'Finished' : 'Waiting', state: status === 'pending' ? 'current' : decided ? 'done' : 'later' },
    {
      title: status === 'waiting' ? 'More information needed' : status === 'declined' ? 'Not approved' : 'Approved',
      detail: decided && application.reviewedAt ? formatDate(application.reviewedAt) : 'Not decided yet',
      state: decided ? 'current' : 'later',
    },
  ];

  const tabClass = (isActive) =>
    'min-h-[44px] px-space-md rounded-full flex items-center gap-space-xs font-label-lg text-label-lg transition-colors ' +
    (isActive ? 'bg-primary text-on-primary font-bold' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container');

  return (
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      <Navbar role="tutee" />

      <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="max-w-3xl mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-lg">
          <div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">Tutor application</h1>
            <p className="mt-space-xs font-body-md text-body-md text-on-surface-variant">Follow your application to become a USPF peer tutor.</p>
          </div>

          {/* The two tabs: the form, and the status (this page) */}
          <nav aria-label="Tutor application" className="flex flex-wrap gap-space-xs">
            <Link className={tabClass(false)} to="/become-a-tutor/apply">
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">edit_document</span>
              New application
            </Link>
            <Link aria-current="page" className={tabClass(true)} to="/become-a-tutor/status">
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">timeline</span>
              My application status
            </Link>
          </nav>

          {isLoading ? (
            <p className="font-body-md text-body-md text-on-surface-variant" role="status">Loading your application…</p>
          ) : loadError ? (
            <div className="rounded-xl bg-error-container p-space-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm" role="alert">
              <p className="font-body-md text-body-md text-on-error-container">{loadError}</p>
              <button className="min-h-[44px] shrink-0 px-space-md rounded-xl bg-primary text-on-primary font-label-lg text-label-lg font-bold" type="button" onClick={() => setReloadCount(reloadCount + 1)}>
                Try again
              </button>
            </div>
          ) : (
            <>
              <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col sm:flex-row items-start gap-space-md">
                <span aria-hidden="true" className={'w-14 h-14 shrink-0 rounded-full flex items-center justify-center material-symbols-outlined text-[32px] ' + info.colors}>{info.icon}</span>
                <div className="flex flex-col gap-space-xs">
                  <h2 className="font-title-lg text-title-lg font-bold text-on-surface">{info.title}</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">{info.text}</p>
                </div>
              </section>

              {/* The coordinator's message */}
              {application.reviewNote && (
                <section className="p-space-md rounded-2xl bg-surface-container-low flex flex-col gap-space-xs">
                  <h2 className="font-label-lg text-label-lg font-bold text-on-surface">Message from the coordinator</h2>
                  <p className="font-body-md text-body-md text-on-surface whitespace-pre-wrap">{application.reviewNote}</p>
                </section>
              )}

              {/* Timeline */}
              <ol className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-md">
                {steps.map((step, index) => (
                  <li key={step.title} aria-current={step.state === 'current' ? 'step' : undefined} className="flex items-start gap-space-md">
                    <span
                      aria-hidden="true"
                      className={
                        'w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-label-lg text-label-lg font-bold ' +
                        (step.state === 'done' ? 'bg-tertiary-container text-on-tertiary' : step.state === 'current' ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant')
                      }
                    >
                      {step.state === 'done' ? <span className="material-symbols-outlined text-[18px]">check</span> : index + 1}
                    </span>
                    <div>
                      <p className={'font-label-lg text-label-lg ' + (step.state === 'later' ? 'text-on-surface-variant' : 'text-on-surface font-bold')}>{step.title}</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="flex flex-col sm:flex-row gap-space-sm">
                {status === 'approved' && (
                  <Link className="min-h-[48px] px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center justify-center" to="/tutor-dashboard">
                    Open Tutor Dashboard
                  </Link>
                )}
                {(status === 'none' || status === 'waiting' || status === 'declined') && (
                  <Link className="min-h-[48px] px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center justify-center" to="/become-a-tutor/apply">
                    {status === 'none' ? 'Start my application' : status === 'waiting' ? 'Update my application' : 'Apply again'}
                  </Link>
                )}
                <Link className="min-h-[48px] px-space-lg rounded-xl bg-surface-container text-primary font-label-lg text-label-lg flex items-center justify-center" to="/guidelines">
                  Read the tutor guidelines
                </Link>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
      <BottomNav role="tutee" />
    </div>
  );
}