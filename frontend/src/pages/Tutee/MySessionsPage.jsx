// MySessionsPage - the tutee's sessions, in 3 tabs: Upcoming, Pending and Past.
// Route: /my-sessions
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import Footer from '../../components/Footer.jsx';
import Toast from '../../components/Toast.jsx';
import { apiRequest } from '../../lib/api.js';

// The 3 tabs. The "empty" texts show when a tab has no sessions.
const tabs = [
  {
    id: 'upcoming',
    label: 'Upcoming',
    emptyTitle: 'No upcoming sessions',
    emptyText: 'When a tutor accepts your request, your session will show up here.',
  },
  {
    id: 'pending',
    label: 'Pending',
    emptyTitle: 'No requests waiting',
    emptyText: 'Need help with a lesson? Send a request and you can follow it here.',
  },
  {
    id: 'past',
    label: 'Past',
    emptyTitle: 'No past sessions yet',
    emptyText: 'After your first session, you can come back here to rate your tutor.',
  },
];

// Decides which tab a session belongs to: 'upcoming', 'pending' or 'past'
function getTab(session) {
  const needsAnswer = session.status === 'pending' || session.status === 'rescheduled';
  if (needsAnswer && !session.isPast) return 'pending';
  if (session.status === 'accepted' && !session.isPast) return 'upcoming';
  return 'past'; // finished, cancelled, declined, or never answered
}

// Decides the text and colors of the status tag on a card
function getTag(session) {
  if (session.status === 'canceled') return { label: 'Cancelled', colors: 'bg-error-container text-on-error-container' };
  if (session.status === 'declined') return { label: 'Declined', colors: 'bg-surface-container text-on-surface-variant' };
  if (session.status === 'accepted') {
    return { label: session.isPast ? 'Completed' : 'Confirmed', colors: 'bg-tertiary-fixed text-tertiary-container' };
  }
  if (session.isPast) return { label: 'Not answered', colors: 'bg-surface-container text-on-surface-variant' };
  if (session.status === 'rescheduled') return { label: 'New time suggested', colors: 'bg-surface-container text-primary' };
  return { label: 'Waiting for tutor', colors: 'bg-secondary-fixed text-on-secondary-fixed' };
}

export default function MySessionsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  // Other pages can send us extra information with the link: which tab to open and
  // a message for the Toast. If nothing was sent, location.state is null, so we use {}.
  const sentInfo = location.state || {};

  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  // Which tab is open: 'upcoming', 'pending' or 'past'
  const [activeTab, setActiveTab] = useState(sentInfo.tab || 'upcoming');
  // The id of the session that is asking "Are you sure?" (null = none)
  const [confirmId, setConfirmId] = useState(null);
  // The message in the Toast ('' = nothing is showing)
  const [toastMessage, setToastMessage] = useState(sentInfo.toastMessage || '');

  // Runs once, when the page opens. It removes the information that was sent to us,
  // so the Toast doesn't show again if the page is refreshed.
  useEffect(() => {
    if (location.state) navigate('/my-sessions', { replace: true });
  }, []);

  useEffect(() => {
    let active = true;
    apiRequest('/api/session-requests/mine')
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

  // The sessions in the open tab.
  // filter() makes a new list, so reverse() does not change `sessions`.
  const visibleSessions = sessions.filter((session) => getTab(session) === activeTab);
  if (activeTab === 'past') visibleSessions.reverse(); // show the newest past session first

  // The details of the open tab (for the "empty" texts)
  const currentTab = tabs.find((tab) => tab.id === activeTab);

  // Opens a tab. It also closes the "Are you sure?" box.
  function openTab(tabId) {
    setActiveTab(tabId);
    setConfirmId(null);
  }

  async function changeSession(session, status, message) {
    setActionError('');
    try {
      const result = await apiRequest(`/api/session-requests/${encodeURIComponent(session.id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      const updatedSessions = await apiRequest('/api/session-requests/mine');
      setSessions(updatedSessions);
      setConfirmId(null);
      setToastMessage(result.message || message);
    } catch (error) {
      setActionError(error.message);
    }
  }

  // Runs when the student says "Yes" to cancelling
  // (the database spells it 'canceled', with one L)
  function cancelSession(session) {
    const tutorFirstName = session.tutorName.split(' ')[0];
    const what = getTab(session) === 'upcoming' ? 'Session' : 'Request';
    changeSession(session, 'canceled', `${what} cancelled. ${tutorFirstName} has been notified.`);
  }

  // Runs when the student agrees to the new time that the tutor suggested
  function acceptNewTime(session) {
    const tutorFirstName = session.tutorName.split(' ')[0];
    changeSession(session, 'accepted', `New time accepted. ${tutorFirstName} has been notified.`);
  }

  return (
    // pb-16 leaves room for the phone tab bar (BottomNav). It is not needed on bigger screens.
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      <Navbar role="tutee" />

      <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="max-w-[1200px] mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-lg">
          {(loadError || actionError) && (
            <p className="rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">{actionError || loadError}</p>
          )}
          {isLoading && <p className="font-body-sm text-on-surface-variant" role="status">Loading your sessions…</p>}

          {/* ===== 1. Heading ===== */}
          <div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">My Sessions</h1>
            <p className="mt-space-xs font-body-md text-body-md text-on-surface-variant">
              See your sessions, follow your requests, and rate your tutors.
            </p>
          </div>

          {/* ===== 2. Tabs ===== */}
          {/* aria-pressed tells screen readers which tab is open */}
          <div className="p-space-xs rounded-2xl bg-surface-container grid grid-cols-3 gap-space-xs md:max-w-xl">
            {tabs.map((tab) => {
              const isOpen = tab.id === activeTab;
              const count = sessions.filter((session) => getTab(session) === tab.id).length;
              return (
                <button
                  key={tab.id}
                  aria-pressed={isOpen}
                  className={
                    'min-h-[44px] px-space-xs rounded-xl flex items-center justify-center gap-space-xs font-label-lg text-label-lg transition-colors ' +
                    (isOpen ? 'bg-surface-container-lowest text-primary font-bold shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-low')
                  }
                  type="button"
                  onClick={() => openTab(tab.id)}
                >
                  {tab.label}
                  <span
                    className={
                      'min-w-[24px] px-1.5 py-0.5 rounded-full font-label-md text-label-md font-bold ' +
                      (isOpen ? 'bg-secondary-container text-on-surface' : 'bg-surface-container-high text-on-surface-variant')
                    }
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ===== 3. Session cards ===== */}
          <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-space-md">
            {visibleSessions.map((session) => {
              const tag = getTag(session);
              const tutorFirstName = session.tutorName.split(' ')[0];
              const isFinished = activeTab === 'past' && session.status === 'accepted';

              return (
                <article key={session.id} className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-md">
                  {/* Tutor's photo and name, and the status tag */}
                  <div className="flex flex-wrap items-center gap-space-sm">
                    {session.tutorPhoto ? (
                      <img className="w-12 h-12 shrink-0 rounded-full object-cover" alt={'Photo of ' + session.tutorName} src={session.tutorPhoto} />
                    ) : (
                      // No photo: show the initials instead
                      <span aria-hidden="true" className="w-12 h-12 shrink-0 rounded-full bg-surface-container text-primary font-label-lg text-label-lg font-bold flex items-center justify-center">
                        {session.tutorInitials}
                      </span>
                    )}
                    <h2 className="flex-1 font-title-sm text-title-sm font-bold text-on-surface">{session.tutorName}</h2>
                    <span className={'shrink-0 px-space-sm py-1 rounded-full font-label-md text-label-md font-bold ' + tag.colors}>{tag.label}</span>
                  </div>

                  {/* Subject, topic, date and place */}
                  <div className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
                    <p className="font-title-sm text-title-sm text-on-surface">{session.subject}: {session.topic}</p>
                    <p className="flex items-center gap-space-xs">
                      <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-[20px] text-primary">calendar_today</span>
                      <span>{session.dateLabel} · <span className="whitespace-nowrap">{session.timeLabel}</span></span>
                    </p>
                    <p className="flex items-center gap-space-xs">
                      <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-[20px] text-primary">location_on</span>
                      <span>{session.venue}</span>
                    </p>
                    {/* Only some sessions have this */}
                    {session.whatToBring && (
                      <p className="flex items-center gap-space-xs">
                        <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-[20px] text-primary">backpack</span>
                        <span>Bring: {session.whatToBring}</span>
                      </p>
                    )}
                  </div>

                  {/* The tutor suggested a new time: the student can accept it */}
                  {activeTab === 'pending' && session.status === 'rescheduled' && (
                    <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm">
                      <p className="font-body-sm text-body-sm text-on-surface">
                        {tutorFirstName} can't make that time. How about <strong>{session.proposedTime}</strong> on the same day?
                      </p>
                      <button
                        aria-label={'Accept the new time from ' + session.tutorName}
                        className="min-h-[44px] px-space-md rounded-xl bg-tertiary-container text-on-tertiary hover:bg-tertiary font-label-lg text-label-lg font-bold transition-colors"
                        type="button"
                        onClick={() => acceptNewTime(session)}
                      >
                        Accept new time
                      </button>
                    </div>
                  )}

                  {/* Upcoming and Pending: the cancel button, or the "Are you sure?" box after it is clicked */}
                  {activeTab !== 'past' && confirmId !== session.id && (
                    <button
                      aria-label={(activeTab === 'upcoming' ? 'Cancel session with ' : 'Cancel request to ') + session.tutorName}
                      className="min-h-[44px] px-space-md rounded-xl bg-surface-container text-primary hover:bg-surface-container-high font-label-lg text-label-lg transition-colors"
                      type="button"
                      onClick={() => setConfirmId(session.id)}
                    >
                      {activeTab === 'upcoming' ? 'Cancel' : 'Cancel request'}
                    </button>
                  )}
                  {activeTab !== 'past' && confirmId === session.id && (
                    <div className="p-space-md rounded-xl bg-error-container flex flex-col gap-space-sm">
                      <p className="font-label-lg text-label-lg text-on-error-container">
                        {activeTab === 'upcoming' ? 'Cancel this session' : 'Cancel this request'} with {tutorFirstName}? This can't be undone.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-space-sm">
                        {/* autoFocus moves the keyboard to the safe answer */}
                        <button
                          autoFocus
                          className="min-h-[44px] flex-1 px-space-md rounded-xl bg-surface-container-lowest text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg transition-colors"
                          type="button"
                          onClick={() => setConfirmId(null)}
                        >
                          No, keep it
                        </button>
                        <button
                          className="min-h-[44px] flex-1 px-space-md rounded-xl bg-error text-on-error hover:bg-on-error-container font-label-lg text-label-lg font-bold transition-colors"
                          type="button"
                          onClick={() => cancelSession(session)}
                        >
                          Yes, cancel it
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Past: the stars the student gave, or a button to rate the session */}
                  {isFinished && session.rating !== null && (
                    <p className="flex items-center gap-space-xs font-label-lg text-label-lg text-on-surface">
                      You gave {session.rating} {session.rating === 1 ? 'star' : 'stars'}
                      {/* One icon for each of the 5 stars. The first ones are filled in. */}
                      <span aria-hidden="true" className="flex">
                        {[1, 2, 3, 4, 5].map((number) => (
                          <span
                            key={number}
                            className={'material-symbols-outlined text-[20px] ' + (number <= session.rating ? 'text-secondary-container' : 'text-outline-variant')}
                            style={{ fontVariationSettings: number <= session.rating ? "'FILL' 1" : "'FILL' 0" }}
                          >
                            star
                          </span>
                        ))}
                      </span>
                    </p>
                  )}
                  {isFinished && session.rating === null && (
                    <Link
                      aria-label={'Rate this session with ' + session.tutorName}
                      className="min-h-[44px] px-space-md rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center justify-center transition-colors"
                      to={`/sessions/${session.id}/rate`}
                    >
                      Rate this session
                    </Link>
                  )}
                </article>
              );
            })}

            {/* Message when the open tab is empty */}
            {visibleSessions.length === 0 && (
              <div className="md:col-span-2 bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-xl flex flex-col items-center gap-space-sm text-center">
                <div className="w-16 h-16 rounded-full bg-surface-container text-primary flex items-center justify-center">
                  <span aria-hidden="true" className="material-symbols-outlined text-[32px]">event_note</span>
                </div>
                <h2 className="font-title-md text-title-md font-bold text-on-surface">{currentTab.emptyTitle}</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">{currentTab.emptyText}</p>
                <Link
                  className="min-h-[44px] px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center justify-center transition-colors"
                  to="/find-tutors"
                >
                  Find a tutor
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
      <BottomNav role="tutee" />
    </div>
  );
}
