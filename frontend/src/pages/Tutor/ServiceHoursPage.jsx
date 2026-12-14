// ServiceHoursPage - how many community service hours the tutor has finished.
// Route: /tutor/service-hours
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import Footer from '../../components/Footer.jsx';
import downloadCsv from '../../components/js/csv.js';
import { useAuth } from '../../auth/AuthContext.jsx';
import { apiRequest } from '../../lib/api.js';

const cardClass = 'bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-md';

export default function ServiceHoursPage() {
  const { user } = useAuth();
  // null until the server answers. The server decides how many hours are needed.
  const [stats, setStats] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([
      apiRequest(`/api/tutors/${encodeURIComponent(user.id)}/stats`),
      apiRequest(`/api/tutors/${encodeURIComponent(user.id)}/requests?status=accepted`),
    ])
      .then(([tutorStats, requests]) => {
        if (!active) return;
        const today = new Date();
        const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
        setStats(tutorStats);
        // Only sessions that are over count as service hours
        setSessions(requests.filter((request) => request.date < todayKey).sort((a, b) => b.date.localeCompare(a.date)));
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
  }, [user.id]);

  const hoursDone = stats ? stats.hoursDone : 0;
  const hoursNeeded = stats ? stats.hoursNeeded : 0;
  const percent = hoursNeeded > 0 ? Math.min(100, Math.round((hoursDone / hoursNeeded) * 100)) : 0;
  const hoursLeft = Math.max(0, hoursNeeded - hoursDone);

  function exportLog() {
    downloadCsv(
      'my-service-hours.csv',
      ['Date', 'Subject', 'Topic', 'Venue', 'Hours', 'Rating'],
      sessions.map((session) => [session.date, session.subject, session.topic, session.venue, 1, session.rating ?? '']),
    );
  }

  return (
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      <Navbar role="tutor" />

      <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="max-w-[1200px] mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
            <div>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">Service hours</h1>
              <p className="mt-space-xs font-body-md text-body-md text-on-surface-variant">
                Every finished session counts as 1 hour of community service.
              </p>
            </div>
            <button
              className="min-h-[48px] shrink-0 px-space-lg rounded-xl bg-surface-container-highest text-primary hover:bg-surface-container-high font-label-lg text-label-lg flex items-center justify-center gap-space-sm transition-colors disabled:opacity-60"
              disabled={sessions.length === 0}
              type="button"
              onClick={exportLog}
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">download</span>
              Download my log
            </button>
          </div>

          {loadError && <p className="rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">{loadError}</p>}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-md">
            {/* Progress */}
            <section className={cardClass + ' lg:col-span-2'}>
              <h2 className="font-title-md text-title-md font-bold text-on-surface">Progress</h2>
              <p className="font-headline-md text-headline-md font-bold text-primary">
                {stats ? hoursDone : '—'} <span className="font-body-md text-body-md font-medium text-on-surface-variant">{stats ? `of ${hoursNeeded} hours` : 'hours'}</span>
              </p>
              <div
                aria-label="Service hours completed"
                aria-valuemax={hoursNeeded}
                aria-valuemin="0"
                aria-valuenow={hoursDone}
                className="h-3 rounded-full bg-surface-container overflow-hidden"
                role="progressbar"
              >
                <div className="h-full rounded-full bg-tertiary-container" style={{ width: percent + '%' }}></div>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {!stats
                  ? 'Loading…'
                  : hoursLeft === 0
                  ? 'You reached the hours you need. Ask your coordinator about your certificate.'
                  : `${hoursLeft} more ${hoursLeft === 1 ? 'hour' : 'hours'} to go.`}
              </p>
            </section>

            <div className="grid grid-cols-2 lg:grid-cols-1 gap-space-md">
              <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md">
                <p className="font-label-md text-label-md text-on-surface-variant">Average rating</p>
                <p className="my-space-xs font-headline-sm text-headline-sm font-bold text-primary">{stats && stats.rating > 0 ? stats.rating + ' ★' : '—'}</p>
              </div>
              <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md">
                <p className="font-label-md text-label-md text-on-surface-variant">Students helped</p>
                <p className="my-space-xs font-headline-sm text-headline-sm font-bold text-primary">{stats ? stats.tuteeCount : '—'}</p>
              </div>
            </div>
          </div>

          {/* Log */}
          <section className={cardClass}>
            <h2 className="font-title-md text-title-md font-bold text-on-surface">Completed sessions</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Tutee names are hidden here to protect their privacy (RA 10173).
            </p>
            {isLoading ? (
              <p className="font-body-sm text-on-surface-variant" role="status">Loading your hours…</p>
            ) : sessions.length === 0 ? (
              <p className="font-body-md text-body-md text-on-surface-variant">
                No finished sessions yet. <Link className="text-primary hover:underline" to="/tutor-dashboard">Check your requests</Link> to get started.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left font-body-sm text-body-sm">
                  <thead>
                    <tr className="bg-surface-container-low font-label-md text-label-md text-on-surface-variant">
                      <th className="p-space-sm font-semibold" scope="col">Date</th>
                      <th className="p-space-sm font-semibold" scope="col">Subject and topic</th>
                      <th className="p-space-sm font-semibold" scope="col">Venue</th>
                      <th className="p-space-sm font-semibold" scope="col">Hours</th>
                      <th className="p-space-sm font-semibold" scope="col">Rating</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {sessions.map((session) => (
                      <tr key={session.id}>
                        <td className="p-space-sm py-space-md whitespace-nowrap text-on-surface-variant">{session.dateLabel}</td>
                        <td className="p-space-sm py-space-md text-on-surface">{session.subject}{session.topic ? ': ' + session.topic : ''}</td>
                        <td className="p-space-sm py-space-md text-on-surface-variant">{session.venue}</td>
                        <td className="p-space-sm py-space-md text-on-surface">1</td>
                        <td className="p-space-sm py-space-md text-on-surface">{session.rating === null ? 'Not rated' : Number(session.rating).toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
      <BottomNav role="tutor" />
    </div>
  );
}