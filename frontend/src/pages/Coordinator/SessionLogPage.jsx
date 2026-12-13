// SessionLogPage - the full list of tutoring sessions, with search, filters and paging.
// The Overview page only shows the newest few. This page shows up to the latest 100.
// Route: /coordinator/session-log
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import Footer from '../../components/Footer.jsx';
import downloadCsv from '../../components/js/csv.js';
import { apiRequest } from '../../lib/api.js';

// How many sessions are on one page of the table
const PAGE_SIZE = 10;

// The text and colors of each session status (same as the Overview page)
const statusTags = {
  completed: { label: 'Completed', colors: 'bg-tertiary-fixed text-tertiary-container' },
  scheduled: { label: 'Scheduled', colors: 'bg-surface-container text-primary' },
  cancelled: { label: 'Cancelled', colors: 'bg-error-container text-on-error-container' },
  pending: { label: 'Waiting', colors: 'bg-secondary-fixed text-on-secondary-fixed' },
  declined: { label: 'Declined', colors: 'bg-surface-container-low text-on-surface-variant' },
};

const selectClass =
  'w-full min-h-[44px] px-space-md rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary';

export default function SessionLogPage() {
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [pageNumber, setPageNumber] = useState(1);

  useEffect(() => {
    let active = true;
    apiRequest('/api/coordinator/sessions')
      .then((result) => {
        if (active) setSessions(result);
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

  // The subjects for the menu (each one only once, in A-Z order)
  const subjects = [...new Set(sessions.map((session) => session.subject))].sort();

  const search = searchText.trim().toLowerCase();
  const filteredSessions = sessions.filter((session) => {
    if (statusFilter !== 'all' && session.displayStatus !== statusFilter) return false;
    if (subjectFilter !== 'all' && session.subject !== subjectFilter) return false;
    if (search === '') return true;
    return [session.tuteeName, session.tutorName, session.subject, session.topic, session.venue].join(' ').toLowerCase().includes(search);
  });

  const pageCount = Math.max(1, Math.ceil(filteredSessions.length / PAGE_SIZE));
  // If a filter makes the list shorter, never stay on a page that no longer exists
  const currentPage = Math.min(pageNumber, pageCount);
  const firstIndex = (currentPage - 1) * PAGE_SIZE;
  const visibleSessions = filteredSessions.slice(firstIndex, firstIndex + PAGE_SIZE);

  // Changing a filter always goes back to page 1
  function changeFilter(setter, value) {
    setter(value);
    setPageNumber(1);
  }

  function exportCsv() {
    downloadCsv(
      'peerlink-session-log.csv',
      ['Date', 'Time', 'Tutee', 'Tutee grade', 'Tutor', 'Subject', 'Topic', 'Venue', 'Status', 'Rating'],
      filteredSessions.map((session) => [
        session.date,
        session.timeLabel,
        session.tuteeName,
        session.tuteeGrade,
        session.tutorName,
        session.subject,
        session.topic,
        session.venue,
        statusTags[session.displayStatus].label,
        session.rating ?? '',
      ]),
    );
  }

  return (
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      <Navbar role="coordinator" />

      <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="max-w-[1200px] mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-lg">
          <nav aria-label="Breadcrumb" className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
            <Link className="hover:text-primary hover:underline" to="/coordinator">Overview</Link>
            <span aria-hidden="true" className="material-symbols-outlined text-[16px]">chevron_right</span>
            <span aria-current="page" className="text-primary font-bold">Session Log</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
            <div>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">Session log</h1>
              <p className="mt-space-xs font-body-md text-body-md text-on-surface-variant">
                Every peer tutoring session on campus: who met, what they studied, and how it went.
              </p>
            </div>
            <button
              className="min-h-[48px] shrink-0 px-space-lg rounded-xl bg-surface-container-highest text-primary hover:bg-surface-container-high font-label-lg text-label-lg flex items-center justify-center gap-space-sm transition-colors disabled:opacity-60"
              disabled={filteredSessions.length === 0}
              type="button"
              onClick={exportCsv}
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">table_chart</span>
              Export Excel
            </button>
          </div>

          {loadError && <p className="rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">{loadError}</p>}

          <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-md">
            {/* Search and filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-space-sm">
              <div className="relative">
                <label className="sr-only" htmlFor="session-search">Search sessions</label>
                <span aria-hidden="true" className="material-symbols-outlined absolute left-space-sm top-1/2 -translate-y-1/2 text-[20px] text-on-surface-variant">search</span>
                <input
                  className={selectClass + ' pl-10'}
                  id="session-search"
                  placeholder="Search tutee, tutor or topic"
                  type="search"
                  value={searchText}
                  onChange={(event) => changeFilter(setSearchText, event.target.value)}
                />
              </div>
              <div>
                <label className="sr-only" htmlFor="session-subject">Subject</label>
                <select className={selectClass} id="session-subject" value={subjectFilter} onChange={(event) => changeFilter(setSubjectFilter, event.target.value)}>
                  <option value="all">All subjects</option>
                  {subjects.map((subject) => <option key={subject} value={subject}>{subject}</option>)}
                </select>
              </div>
              <div>
                <label className="sr-only" htmlFor="session-status">Status</label>
                <select className={selectClass} id="session-status" value={statusFilter} onChange={(event) => changeFilter(setStatusFilter, event.target.value)}>
                  <option value="all">All statuses</option>
                  {Object.keys(statusTags).map((key) => <option key={key} value={key}>{statusTags[key].label}</option>)}
                </select>
              </div>
            </div>

            {isLoading ? (
              <p className="font-body-sm text-on-surface-variant" role="status">Loading sessions…</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[820px] text-left font-body-sm text-body-sm">
                  <thead>
                    <tr className="bg-surface-container-low font-label-md text-label-md text-on-surface-variant">
                      <th className="p-space-sm font-semibold" scope="col">Date and time</th>
                      <th className="p-space-sm font-semibold" scope="col">Tutee → Tutor</th>
                      <th className="p-space-sm font-semibold" scope="col">Subject and topic</th>
                      <th className="p-space-sm font-semibold" scope="col">Venue</th>
                      <th className="p-space-sm font-semibold" scope="col">Status</th>
                      <th className="p-space-sm font-semibold" scope="col">Rating</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {visibleSessions.map((session) => (
                      <tr key={session.id}>
                        <td className="p-space-sm py-space-md text-on-surface-variant">
                          <span className="whitespace-nowrap">{session.dateLabel}</span>
                          <br />
                          <span className="whitespace-nowrap">{session.timeLabel}</span>
                        </td>
                        <td className="p-space-sm py-space-md text-on-surface">
                          {session.tuteeName} <span className="text-on-surface-variant">({session.tuteeGrade})</span>
                          <br />
                          <span className="text-on-surface-variant">→ {session.tutorName}</span>
                        </td>
                        <td className="p-space-sm py-space-md text-on-surface">
                          {session.subject}
                          {session.topic && <><br /><span className="text-on-surface-variant">{session.topic}</span></>}
                        </td>
                        <td className="p-space-sm py-space-md text-on-surface-variant">{session.venue}</td>
                        <td className="p-space-sm py-space-md">
                          <span className={'px-space-sm py-1 rounded-full font-label-md text-label-md font-bold ' + statusTags[session.displayStatus].colors}>
                            {statusTags[session.displayStatus].label}
                          </span>
                        </td>
                        <td className="p-space-sm py-space-md text-on-surface whitespace-nowrap">{session.rating === null ? '—' : session.rating + ' ★'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {!isLoading && filteredSessions.length === 0 && (
              <p className="font-body-md text-body-md text-on-surface-variant">
                {sessions.length === 0 ? 'No sessions have been booked yet.' : 'No sessions match these filters.'}
              </p>
            )}

            {/* Paging */}
            {filteredSessions.length > 0 && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
                <p role="status">
                  Showing {firstIndex + 1}–{firstIndex + visibleSessions.length} of {filteredSessions.length} sessions
                </p>
                <div className="flex items-center gap-space-sm">
                  <button
                    className="min-h-[44px] px-space-md rounded-xl bg-surface-container text-primary font-label-lg text-label-lg disabled:opacity-40"
                    disabled={currentPage === 1}
                    type="button"
                    onClick={() => setPageNumber(currentPage - 1)}
                  >
                    Previous
                  </button>
                  <span className="font-label-lg text-label-lg text-on-surface">Page {currentPage} of {pageCount}</span>
                  <button
                    className="min-h-[44px] px-space-md rounded-xl bg-surface-container text-primary font-label-lg text-label-lg disabled:opacity-40"
                    disabled={currentPage === pageCount}
                    type="button"
                    onClick={() => setPageNumber(currentPage + 1)}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
      <BottomNav role="coordinator" />
    </div>
  );
}