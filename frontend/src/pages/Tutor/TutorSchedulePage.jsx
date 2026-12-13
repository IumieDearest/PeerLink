// TutorSchedulePage - the tutor's weekly availability, plus the sessions that are coming up.
// Route: /tutor/schedule
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import Footer from '../../components/Footer.jsx';
import Toast from '../../components/Toast.jsx';
import { useAuth } from '../../auth/AuthContext.jsx';
import { apiRequest } from '../../lib/api.js';

const cardClass = 'bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-md';

export default function TutorSchedulePage() {
  const { user } = useAuth();
  const [weekDays, setWeekDays] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([
      apiRequest(`/api/tutors/${encodeURIComponent(user.id)}/availability`),
      apiRequest(`/api/tutors/${encodeURIComponent(user.id)}/requests?status=accepted&upcoming=true`),
    ])
      .then(([availability, sessions]) => {
        if (!active) return;
        setWeekDays(availability.weekDays);
        setSchedule(availability.schedule);
        setUpcomingSessions(sessions);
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

  // Saves the whole grid. If it fails, the grid goes back to how it was.
  async function saveSchedule(newSchedule, previousSchedule) {
    setSchedule(newSchedule);
    setIsSaving(true);
    setActionError('');
    try {
      const result = await apiRequest(`/api/tutors/${encodeURIComponent(user.id)}/availability`, {
        method: 'PUT',
        body: JSON.stringify({ schedule: newSchedule }),
      });
      setSchedule(result.schedule);
      setToastMessage('Availability saved.');
    } catch (error) {
      setSchedule(previousSchedule);
      setActionError(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  function toggleCell(rowIndex, dayIndex) {
    if (isSaving) return;
    const newSchedule = schedule.map((row, r) => ({
      ...row,
      cells: row.cells.map((cell, d) => (r === rowIndex && d === dayIndex ? { ...cell, available: !cell.available } : cell)),
    }));
    saveSchedule(newSchedule, schedule);
  }

  // Switches a whole column (one day) on or off
  function toggleDay(dayIndex) {
    if (isSaving) return;
    const allOn = schedule.every((row) => row.cells[dayIndex].available);
    const newSchedule = schedule.map((row) => ({
      ...row,
      cells: row.cells.map((cell, d) => (d === dayIndex ? { ...cell, available: !allOn } : cell)),
    }));
    saveSchedule(newSchedule, schedule);
  }

  const openHours = schedule.reduce((total, row) => total + row.cells.filter((cell) => cell.available).length, 0);

  return (
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      <Navbar role="tutor" />

      <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="max-w-[1200px] mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-lg">
          <div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">My schedule</h1>
            <p className="mt-space-xs font-body-md text-body-md text-on-surface-variant">
              Choose when tutees can book you. You have <strong className="text-primary">{openHours}</strong> open {openHours === 1 ? 'hour' : 'hours'} each week.
            </p>
          </div>

          {loadError && <p className="rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">{loadError}</p>}
          {actionError && <p className="rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">{actionError}</p>}

          <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-space-lg">
            {/* Weekly grid */}
            <section className={cardClass + ' lg:col-span-2'}>
              <div className="flex flex-col gap-space-xs">
                <h2 className="font-title-md text-title-md font-bold text-on-surface">Weekly availability</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Tap a time to switch it on or off. Tap a day name to switch the whole day. Changes are saved right away.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-space-md font-label-md text-label-md text-on-surface-variant">
                <span className="flex items-center gap-space-xs"><span className="w-3 h-3 rounded-md bg-tertiary-container"></span>Available for bookings</span>
                <span className="flex items-center gap-space-xs"><span className="w-3 h-3 rounded-md bg-surface-container-high"></span>Not available</span>
              </div>

              {isLoading ? (
                <p className="font-body-sm text-on-surface-variant" role="status">Loading your schedule…</p>
              ) : (
                <div className="overflow-x-auto w-full">
                  <div className="min-w-[620px] flex flex-col gap-space-xs">
                    <div className="grid grid-cols-6 gap-space-xs text-center font-label-md text-label-md font-bold">
                      <div className="text-left text-on-surface-variant font-medium pl-space-sm self-center">Time</div>
                      {weekDays.map((day, dayIndex) => (
                        <button
                          key={day}
                          className="min-h-[44px] rounded-lg bg-surface-container-low text-primary hover:bg-surface-container disabled:opacity-60"
                          disabled={isSaving}
                          type="button"
                          onClick={() => toggleDay(dayIndex)}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                    {schedule.map((row, rowIndex) => (
                      <div key={row.time} className="grid grid-cols-6 gap-space-xs items-center text-center">
                        <div className="text-left font-label-md text-label-md text-on-surface-variant pl-space-sm font-semibold">{row.time}</div>
                        {row.cells.map((cell, dayIndex) => (
                          <button
                            key={dayIndex}
                            aria-label={`${weekDays[dayIndex]} ${row.time}: ${cell.available ? 'available' : 'not available'}`}
                            aria-pressed={cell.available}
                            className={
                              'h-11 rounded-lg font-label-md text-label-md transition-all disabled:opacity-60 ' +
                              (cell.available ? 'bg-tertiary-container text-on-tertiary' : 'bg-surface-container-high text-on-surface-variant')
                            }
                            disabled={isSaving}
                            type="button"
                            onClick={() => toggleCell(rowIndex, dayIndex)}
                          >
                            {cell.available ? 'Available' : cell.label}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <p className="flex items-start gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
                <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-tertiary-container">info</span>
                Sessions are held only in supervised USPF learning spaces, before the 6:00 PM curfew.
              </p>
            </section>

            {/* Coming up */}
            <section className={cardClass}>
              <h2 className="font-title-md text-title-md font-bold text-on-surface">Coming up</h2>
              {isLoading ? (
                <p className="font-body-sm text-on-surface-variant" role="status">Loading sessions…</p>
              ) : upcomingSessions.length === 0 ? (
                <p className="font-body-md text-body-md text-on-surface-variant">You have no accepted sessions coming up.</p>
              ) : (
                <ul className="flex flex-col gap-space-sm">
                  {upcomingSessions.map((session) => (
                    <li key={session.id} className="p-space-md rounded-xl bg-surface-container-low">
                      <p className="font-label-lg text-label-lg font-bold text-on-surface">{session.dateLabel} · {session.timeLabel}</p>
                      <p className="font-body-sm text-body-sm text-on-surface">{session.subject}{session.topic ? ': ' + session.topic : ''}</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">with {session.studentName} · {session.venue}</p>
                    </li>
                  ))}
                </ul>
              )}
              <Link className="min-h-[44px] flex items-center text-primary hover:underline font-label-lg text-label-lg" to="/tutor-dashboard">
                Back to requests
              </Link>
            </section>
          </div>
        </div>
      </main>

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
      <Footer />
      <BottomNav role="tutor" />
    </div>
  );
}