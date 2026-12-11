// CoordinatorPage - the faculty coordinator's Overview page.
// From top to bottom: 4 numbers, applications to review, recent sessions, then reports.
// Route: /coordinator
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import BottomNav from '../components/BottomNav.jsx';
import Footer from '../components/Footer.jsx';
import daysAgoText from '../components/daysAgoText.js';
import { useAuth } from '../auth/AuthContext.jsx';
import { apiRequest } from '../lib/api.js';

// How many sessions the table shows before "View full session log" is clicked
const SHORT_LOG_LENGTH = 4;

// The text and colors of each session status
const statusTags = {
  completed: { label: 'Completed', colors: 'bg-tertiary-fixed text-tertiary-container' },
  scheduled: { label: 'Scheduled', colors: 'bg-surface-container text-primary' },
  cancelled: { label: 'Cancelled', colors: 'bg-error-container text-on-error-container' },
  // The sample data doesn't use these two, but the API can send them
  pending: { label: 'Waiting', colors: 'bg-secondary-fixed text-on-secondary-fixed' },
  declined: { label: 'Declined', colors: 'bg-surface-container-low text-on-surface-variant' },
};

// Look of the white cards
const cardClass = 'bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-md';

export default function CoordinatorPage() {
  const { user } = useAuth();
  const [pendingApplications, setPendingApplications] = useState([]);
  const [recentSessions, setRecentSessions] = useState([]);
  const [programStats, setProgramStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  // true = the table shows all the sessions, not only the first few
  const [showAllSessions, setShowAllSessions] = useState(false);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setLoadError('');
    Promise.all([
      apiRequest('/api/coordinator/applications?status=pending'),
      apiRequest('/api/coordinator/sessions'),
      apiRequest('/api/coordinator/stats'),
    ])
      .then(([applications, sessions, stats]) => {
        if (!active) return;
        setPendingApplications(applications);
        setRecentSessions(sessions);
        setProgramStats(stats);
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
  }, []);

  const nameWords = user.fullName.split(' ');
  const greetingName = nameWords[0] + ' ' + nameWords[nameWords.length - 1];

  const pendingCount = programStats?.pendingApplications ?? pendingApplications.length;

  // The sessions in the table. slice(0, 4) takes only the first 4.
  const visibleSessions = showAllSessions ? recentSessions : recentSessions.slice(0, SHORT_LOG_LENGTH);

  // What to show in the "Needs attention" card:
  // the newest cancelled session (undefined if there is none) ...
  const cancelledSession = recentSessions.find((session) => session.displayStatus === 'cancelled');
  // ... and the applications that are missing the teacher's sign-off
  const missingSignOffs = pendingApplications.filter((application) => !application.recommendationReceived);

  // The 4 cards at the top. The "+" is only added when there are more sessions than last month
  // (a smaller number already has its own "-").
  const plusSign = (programStats?.sessionChange || 0) > 0 ? '+' : '';
  const statCards = programStats ? [
    {
      label: 'Active tutors',
      value: programStats.activeTutors,
      detail: `${programStats.shsTutors} SHS · ${programStats.jhsTutors} JHS`,
    },
    {
      label: 'Sessions this quarter',
      value: programStats.sessionsThisQuarter,
      detail: `${plusSign}${programStats.sessionChange}% vs last month`,
    },
    {
      label: 'Average rating',
      value: programStats.averageRating + ' ★',
      detail: `from ${programStats.reviewCount} student reviews`,
    },
    {
      label: 'Most requested',
      value: programStats.topSubject,
      detail: `${programStats.topSubjectPercent}% of all bookings`,
    },
  ] : [];
  const subjectDemand = programStats?.subjectDemand || [];

  return (
    // pb-16 leaves room for the phone tab bar (BottomNav). It is not needed on bigger screens.
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      <Navbar role="coordinator" />

      <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="max-w-[1200px] mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-lg">
          {loadError && <p className="rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">{loadError}</p>}

          {/* ===== 1. Greeting and "Download report" ===== */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
            <div>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">
                Good afternoon, {greetingName}
              </h1>
              <p className="mt-space-xs font-body-md text-body-md text-on-surface-variant">
                <strong className="font-bold text-secondary">{pendingCount}</strong>{' '}
                {pendingCount === 1 ? 'tutor application is' : 'tutor applications are'} waiting for your review.
              </p>
            </div>
            {/* BACKEND TODO: make and download the report (needs a new endpoint).
                This button does nothing yet. */}
            <button
              className="min-h-[48px] shrink-0 px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center justify-center gap-space-sm transition-colors"
              type="button"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">download</span>
              Download report
            </button>
          </div>

          {/* ===== 2. Number cards: 1, 2 or 4 in a row, depending on the screen size ===== */}
          {isLoading ? (
            <p className="font-body-sm text-on-surface-variant" role="status">Loading coordinator dashboard…</p>
          ) : (
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-space-sm md:gap-space-md">
            {statCards.map((card) => (
              <div key={card.label} className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md">
                <p className="font-label-md text-label-md text-on-surface-variant">{card.label}</p>
                <p className="my-space-xs font-headline-sm text-headline-sm md:text-headline-md font-bold text-primary">{card.value}</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{card.detail}</p>
              </div>
            ))}
          </div>
          )}

          {/* ===== 3. Two columns: the left one is wider. On phones and tablets they are stacked. ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-space-lg">

            {/* ----- LEFT ----- */}
            <div className="lg:col-span-2 flex flex-col gap-space-lg">

              {/* Applications to review */}
              <section className={cardClass} id="applications">
                <div className="flex items-center gap-space-sm">
                  <h2 className="font-title-md text-title-md font-bold text-on-surface">Applications to review</h2>
                  <span className="px-space-sm py-0.5 rounded-full bg-secondary-container text-on-surface font-label-md text-label-md font-bold">{pendingCount}</span>
                </div>

                {/* One row for each application, with a thin line between the rows */}
                <ul className="divide-y divide-outline-variant">
                  {pendingApplications.map((application) => (
                    <li key={application.id} className="py-space-md first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center gap-space-md">
                      <div className="flex-1 flex items-start gap-space-md">
                        <span aria-hidden="true" className="w-12 h-12 shrink-0 rounded-full bg-surface-container text-primary font-label-lg text-label-lg font-bold flex items-center justify-center">
                          {application.initials}
                        </span>
                        <div>
                          <h3 className="font-title-sm text-title-sm font-bold text-on-surface">
                            {application.name} <span className="font-label-md text-label-md font-medium text-on-surface-variant">{application.gradeLabel}</span>
                          </h3>
                          {/* map() gets only the subject names, and join() puts commas between them */}
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            {application.subjects.map((subject) => subject.name).join(', ')} · Average: {application.gwa}
                          </p>
                          {application.recommendationReceived ? (
                            <p className="flex items-center gap-space-xs font-label-md text-label-md text-tertiary-container">
                              <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-[18px]">check_circle</span>
                              Teacher recommendation received
                            </p>
                          ) : (
                            <p className="flex items-center gap-space-xs font-label-md text-label-md text-secondary">
                              <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-[18px]">schedule</span>
                              Waiting for teacher sign-off
                            </p>
                          )}
                          <p className="font-label-md text-label-md font-medium text-on-surface-variant">Submitted {daysAgoText(application.daysAgo)}</p>
                        </div>
                      </div>
                      {/* aria-label adds the name, so screen readers can tell the buttons apart */}
                      <Link
                        aria-label={"Review " + application.name + "'s application"}
                        className="min-h-[44px] shrink-0 px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center justify-center transition-colors"
                        to={`/coordinator/applications/${application.id}`}
                      >
                        Review
                      </Link>
                    </li>
                  ))}
                </ul>

                {!isLoading && pendingCount === 0 && (
                  <p className="font-body-md text-body-md text-on-surface-variant">All done! There are no applications to review right now.</p>
                )}
              </section>

              {/* Recent sessions */}
              {/* id="session-log": the "Session Log" link scrolls here. scroll-mt-20 leaves room for the Navbar. */}
              <section className={cardClass + ' scroll-mt-20'} id="session-log">
                <h2 className="font-title-md text-title-md font-bold text-on-surface">Recent sessions</h2>

                {/* overflow-x-auto: on phones, the table scrolls sideways inside its own box */}
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[620px] text-left font-body-sm text-body-sm">
                    <thead>
                      <tr className="bg-surface-container-low font-label-md text-label-md text-on-surface-variant">
                        <th className="p-space-sm font-semibold" scope="col">Date</th>
                        <th className="p-space-sm font-semibold" scope="col">Tutee → Tutor</th>
                        <th className="p-space-sm font-semibold" scope="col">Subject</th>
                        <th className="p-space-sm font-semibold" scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant">
                      {visibleSessions.map((session) => (
                        <tr key={session.id}>
                          <td className="p-space-sm py-space-md whitespace-nowrap text-on-surface-variant">{session.dateLabel}</td>
                          <td className="p-space-sm py-space-md text-on-surface">{session.tuteeName} → {session.tutorName}</td>
                          <td className="p-space-sm py-space-md text-on-surface">{session.subject}</td>
                          <td className="p-space-sm py-space-md">
                            <span className={'px-space-sm py-1 rounded-full font-label-md text-label-md font-bold ' + statusTags[session.displayStatus].colors}>
                              {statusTags[session.displayStatus].label}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* TODO: there is no Session Log page yet, so this shows all the sessions here instead.
                    It is a button (not a link) because it doesn't open another page. */}
                {recentSessions.length > SHORT_LOG_LENGTH && (
                  <button
                    aria-expanded={showAllSessions}
                    className="min-h-[44px] self-start text-primary hover:underline font-label-lg text-label-lg"
                    type="button"
                    onClick={() => setShowAllSessions(!showAllSessions)}
                  >
                    {showAllSessions ? 'Show fewer sessions' : 'View full session log'}
                  </button>
                )}
              </section>
            </div>

            {/* ----- RIGHT (the two cards are side by side on tablets) ----- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 items-start gap-space-lg">

              {/* Needs attention */}
              <section className={cardClass}>
                <h2 className="font-title-md text-title-md font-bold text-on-surface">Needs attention</h2>

                {/* Light red box: a cancelled session */}
                {cancelledSession && (
                  <div className="p-space-md rounded-xl bg-error-container text-on-error-container">
                    <p className="font-label-lg text-label-lg font-bold">Session cancelled</p>
                    <p className="font-body-sm text-body-sm">
                      {cancelledSession.tuteeName} and {cancelledSession.tutorName}, {cancelledSession.subject} ({cancelledSession.dateLabel})
                    </p>
                  </div>
                )}

                {/* Light amber box: one for each missing sign-off */}
                {missingSignOffs.map((application) => (
                  <div key={application.id} className="p-space-md rounded-xl bg-secondary-fixed text-on-secondary-fixed">
                    <p className="font-label-lg text-label-lg font-bold">Teacher sign-off missing</p>
                    <p className="font-body-sm text-body-sm">
                      {application.name} is waiting for {application.teacherName}.
                    </p>
                  </div>
                ))}

                {!cancelledSession && missingSignOffs.length === 0 && (
                  <p className="font-body-md text-body-md text-on-surface-variant">Nothing needs your attention right now.</p>
                )}
              </section>

              {/* Most requested subjects: each bar is a div, and its width is the percentage */}
              <section className={cardClass}>
                <h2 className="font-title-md text-title-md font-bold text-on-surface">Most requested subjects</h2>
                <ul className="flex flex-col gap-space-md">
                  {subjectDemand.map((item) => (
                    <li key={item.subject} className="flex flex-col gap-space-xs">
                      <div className="flex justify-between gap-space-sm font-label-lg text-label-lg text-on-surface">
                        <span>{item.subject}</span>
                        <span>{item.percent}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-surface-container overflow-hidden">
                        <div className="h-full rounded-full bg-primary-container" style={{ width: item.percent + '%' }}></div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          {/* ===== 4. Reports and privacy notice (RA 10173) ===== */}
          {/* id="reports": the "Reports" link scrolls here */}
          <section
            className="scroll-mt-20 bg-surface-container-low rounded-2xl p-space-md md:p-space-lg flex flex-col md:flex-row md:items-center justify-between gap-space-md"
            id="reports"
          >
            <div className="max-w-2xl">
              <h2 className="font-title-md text-title-md font-bold text-on-surface">Reports and student privacy (RA 10173)</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Reports can include student grades and feedback. Only share them with authorized USPF Basic Education coordinators and department chairs.
              </p>
            </div>
            {/* BACKEND TODO: make and download the Excel file (needs a new endpoint).
                This button does nothing yet. */}
            <button
              className="min-h-[48px] shrink-0 px-space-lg rounded-xl bg-surface-container-highest text-primary hover:bg-surface-container-high font-label-lg text-label-lg flex items-center justify-center gap-space-sm transition-colors"
              type="button"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">table_chart</span>
              Export Excel
            </button>
          </section>
        </div>
      </main>

      <Footer />
      <BottomNav role="coordinator" />
    </div>
  );
}
