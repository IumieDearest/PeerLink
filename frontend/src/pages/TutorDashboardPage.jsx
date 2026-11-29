// TutorDashboardPage - the tutor's home page.
// From top to bottom: requests to answer (with 3 small cards beside them),
// weekly availability, then past sessions.
// Route: /tutor-dashboard
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import BottomNav from '../components/BottomNav.jsx';
import Toast from '../components/Toast.jsx';
import logoIcon from '../assets/peerlink-icon.png';
import { incomingRequests, sampleUsers, tutorStats, upcomingSessions, weekDays, weeklySchedule } from '../data/sampleData.js';

// How full the service hours bar is, from 0 to 100 percent.
// Math.min stops it at 100, because a tutor can have more hours than needed.
const hoursPercent = Math.min(100, (tutorStats.hoursDone / tutorStats.hoursNeeded) * 100);

export default function TutorDashboardPage() {
  // The tutor's first name for the greeting, e.g. 'Carlo Reyes' -> 'Carlo'
  const tutorFirstName = sampleUsers.tutor.fullName.split(' ')[0];

  // What happened to each request, e.g. { 'request-1': { type: 'accepted' } }
  const [requestResults, setRequestResults] = useState({});
  // Which little box is open under a card, e.g. 'request-1-reschedule' or 'request-2-decline'
  const [openBox, setOpenBox] = useState(null);
  // Text typed in the decline note box
  const [declineNote, setDeclineNote] = useState('');

  // The weekly availability grid (starts with the sample schedule)
  const [schedule, setSchedule] = useState(weeklySchedule);
  // Shows "Applied!" on the Quick Set button for a moment
  const [quickSetDone, setQuickSetDone] = useState(false);

  // The message in the Toast pop-up ('' = nothing is showing)
  const [toastMessage, setToastMessage] = useState('');
  // The id of the request that "Undo" puts back (null = the Toast has no Undo button)
  const [undoRequestId, setUndoRequestId] = useState(null);

  // How many requests still need an answer
  const pendingCount = incomingRequests.filter((request) => !requestResults[request.id]).length;

  // Opens a little box under a card, or closes it if it is already open.
  // Only one box can be open at a time. boxName looks like 'request-1-decline'.
  function toggleBox(boxName) {
    setOpenBox(openBox === boxName ? null : boxName);
    setDeclineNote(''); // the decline note always starts empty
  }

  // Shows a message in the Toast, or hides the Toast if the message is ''.
  // Only send undoId if the action can be undone. If it is left out, it is null (no Undo button).
  function showToast(message, undoId = null) {
    setToastMessage(message);
    setUndoRequestId(undoId);
  }

  // Save the result of one request and close any open box
  function saveResult(requestId, result) {
    setRequestResults({ ...requestResults, [requestId]: result });
    setOpenBox(null);
  }

  // BACKEND TODO for the 3 functions below: tell the server, e.g.
  //   await fetch(`http://localhost:5000/api/session-requests/${requestId}`, {
  //     method: 'PATCH',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ status: 'accepted' }),
  //   });
  // firstName is the student's first name, for the Toast message.
  function acceptRequest(requestId, firstName) {
    saveResult(requestId, { type: 'accepted' });
    showToast(`Request accepted. ${firstName} has been notified.`, requestId);
  }
  function rescheduleRequest(requestId, newTime, firstName) {
    saveResult(requestId, { type: 'rescheduled', newTime: newTime });
    showToast(`New time sent to ${firstName}.`);
  }
  function declineRequest(requestId, firstName) {
    saveResult(requestId, { type: 'declined', note: declineNote });
    showToast(`Request declined. ${firstName} will be shown other tutors.`);
  }

  // "Undo" button in the Toast: puts the accepted request back to pending.
  // A request with no saved result is pending, so we copy the results and delete this one.
  // BACKEND TODO: undo it on the server too, with PATCH /api/session-requests/:id
  // and { status: 'pending' }
  function undoAccept() {
    const newResults = { ...requestResults };
    delete newResults[undoRequestId];
    setRequestResults(newResults);
    showToast(''); // hide the Toast
  }

  // Switch one cell between "Available" and "busy"
  // BACKEND TODO: save the new grid with PUT /api/tutors/:id/availability
  function toggleCell(rowIndex, dayIndex) {
    const newSchedule = schedule.map((row, r) => ({
      ...row,
      cells: row.cells.map((cell, d) => (r === rowIndex && d === dayIndex ? { ...cell, available: !cell.available } : cell)),
    }));
    setSchedule(newSchedule);
  }

  // Quick Set: make 3 PM - 6 PM free from Monday to Thursday
  function quickSetSchedule() {
    const newSchedule = schedule.map((row, r) => ({
      ...row,
      cells: row.cells.map((cell, d) => (r >= 3 && d <= 3 ? { ...cell, available: true } : cell)),
    }));
    setSchedule(newSchedule);
    setQuickSetDone(true);
    setTimeout(() => setQuickSetDone(false), 1200);
    showToast('Availability updated.');
  }

  return (
    // pb-16 leaves room for the phone tab bar (BottomNav). It is not needed on bigger screens.
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      {/* Shared top bar (see components/Navbar.jsx) */}
      <Navbar role="tutor" />

      <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="max-w-[1200px] mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-lg">

          {/* ===== 1. Greeting ===== */}
          <div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-primary">
              Good afternoon, {tutorFirstName}
            </h1>
            <p className="mt-space-xs font-body-md text-body-md text-on-surface-variant">
              You have <strong className="font-bold text-secondary">{pendingCount}</strong> {pendingCount === 1 ? 'request' : 'requests'} waiting for an answer.
            </p>
          </div>

          {/* ===== 2. Requests (left) and 3 small cards (right) =====
              On computers there are 3 columns: the requests use 2 and the small cards use 1.
              On phones and tablets, the small cards go below the requests. */}
          <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-space-lg">

            {/* ----- LEFT: the requests ----- */}
            <section className="lg:col-span-2 flex flex-col gap-space-md">
              <div>
                <div className="flex items-center gap-space-sm">
                  <h2 className="font-headline-md text-headline-md font-bold text-primary">Needs your answer</h2>
                  <span className="px-space-sm py-0.5 rounded-full bg-secondary-container text-on-surface font-label-md text-label-md font-bold">{pendingCount}</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Please answer within 24 hours. All sessions are held on campus.
                </p>
              </div>

              {/* One card for each request */}
              {incomingRequests.map((request) => {
                const result = requestResults[request.id]; // undefined while still pending

                // --- Card after the tutor ACCEPTED ---
                if (result && result.type === 'accepted') {
                  return (
                    <article key={request.id} className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-lg flex flex-col items-center gap-space-sm text-center">
                      <span aria-hidden="true" className="material-symbols-outlined text-[40px] text-tertiary-container">task_alt</span>
                      <h3 className="font-title-md text-title-md text-primary font-bold">Session Confirmed with {request.studentName}!</h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
                        Notified student via USPF In-App Alert. An LRC study pod reservation has been locked for your scheduled hour.
                      </p>
                      <span className="px-space-md py-space-xs rounded-full bg-surface-container text-on-surface font-label-md text-label-md">
                        Added to Confirmed Upcoming Sessions
                      </span>
                    </article>
                  );
                }

                // --- Card after the tutor suggested a NEW TIME ---
                if (result && result.type === 'rescheduled') {
                  return (
                    <article key={request.id} className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-lg flex flex-col items-center gap-space-sm text-center">
                      <span aria-hidden="true" className="material-symbols-outlined text-[40px] text-secondary">update</span>
                      <h3 className="font-title-md text-title-md text-primary font-bold">Reschedule Proposal Sent!</h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Proposed time <strong>{result.newTime}</strong> was dispatched to the tutee for approval.
                      </p>
                    </article>
                  );
                }

                // --- Card after the tutor DECLINED ---
                if (result && result.type === 'declined') {
                  return (
                    <article key={request.id} className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-lg flex flex-col items-center gap-space-sm text-center">
                      <span aria-hidden="true" className="material-symbols-outlined text-[40px] text-on-surface-variant">handshake</span>
                      <h3 className="font-title-md text-title-md text-on-surface font-bold">Request Politely Re-routed</h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
                        Your encouraging message was passed to {request.firstName}. The peer-matcher will suggest alternative certified tutors.
                      </p>
                    </article>
                  );
                }

                // --- Normal PENDING card ---
                return (
                  <article key={request.id} className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-md">
                    {/* Student's photo, name and grade. Only urgent requests get the red tag. */}
                    <div className="flex items-center gap-space-md">
                      <img className="w-12 h-12 shrink-0 rounded-full object-cover" alt={'Photo of ' + request.studentName} src={request.photo} />
                      <div className="flex-1">
                        <h3 className="font-title-md text-title-md font-bold text-on-surface">{request.studentName}</h3>
                        <p className="font-label-md text-label-md font-medium text-on-surface-variant">{request.gradeLabel}</p>
                      </div>
                      {request.urgent && (
                        <span className="shrink-0 px-space-sm py-1 rounded-full bg-error-container text-on-error-container font-label-md text-label-md font-bold">
                          Quiz this week
                        </span>
                      )}
                    </div>

                    {/* What the student needs help with, then the date and place.
                        "flex-wrap" moves the place to a new line if there is no room for it.
                        "whitespace-nowrap" keeps the time together on one line. */}
                    <div className="flex flex-col gap-space-xs">
                      <p className="font-title-sm text-title-sm text-on-surface">{request.subject}: {request.topic}</p>
                      <div className="flex flex-wrap gap-x-space-md gap-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
                        <p className="flex items-center gap-space-xs">
                          <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-[20px] text-primary">calendar_today</span>
                          <span>{request.dateLabel} · <span className="whitespace-nowrap">{request.timeLabel}</span></span>
                        </p>
                        <p className="flex items-center gap-space-xs">
                          <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-[20px] text-primary">location_on</span>
                          <span>{request.venue}</span>
                        </p>
                      </div>
                    </div>

                    {/* The student's note (hidden if the student did not write one) */}
                    {request.note && (
                      <p className="p-space-md rounded-xl bg-surface-container-low font-body-sm text-body-sm text-on-surface">“{request.note}”</p>
                    )}

                    {/* The 3 answers: one row on bigger screens, stacked on phones.
                        aria-label adds the student's name, so screen readers can tell the cards apart.
                        aria-expanded tells screen readers if the button's box is open. */}
                    <div className="flex flex-col sm:flex-row gap-space-sm">
                      <button
                        aria-label={'Accept request from ' + request.studentName}
                        className="min-h-[44px] px-space-lg rounded-xl bg-tertiary-container text-on-tertiary hover:bg-tertiary font-label-lg text-label-lg font-bold transition-colors"
                        type="button"
                        onClick={() => acceptRequest(request.id, request.firstName)}
                      >
                        Accept
                      </button>
                      <button
                        aria-expanded={openBox === request.id + '-reschedule'}
                        aria-label={'Suggest another time to ' + request.studentName}
                        className="min-h-[44px] px-space-md rounded-xl bg-surface-container text-primary hover:bg-surface-container-high font-label-lg text-label-lg transition-colors"
                        type="button"
                        onClick={() => toggleBox(request.id + '-reschedule')}
                      >
                        Suggest another time
                      </button>
                      <button
                        aria-expanded={openBox === request.id + '-decline'}
                        aria-label={'Decline request from ' + request.studentName}
                        className="min-h-[44px] px-space-md rounded-xl text-on-surface-variant hover:text-error hover:underline font-label-lg text-label-lg transition-colors"
                        type="button"
                        onClick={() => toggleBox(request.id + '-decline')}
                      >
                        Decline
                      </button>
                    </div>

                    {/* Box with other times (only after "Suggest another time" is clicked) */}
                    {openBox === request.id + '-reschedule' && (
                      <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm">
                        <p className="font-label-lg text-label-lg text-on-surface">
                          Choose a time to suggest ({request.rescheduleDayLabel}):
                        </p>
                        <div className="flex flex-wrap gap-space-sm">
                          {request.rescheduleOptions.map((time) => (
                            <button
                              key={time}
                              className="min-h-[44px] px-space-md rounded-xl border border-outline-variant bg-surface-container-lowest text-primary hover:bg-surface-container font-label-lg text-label-lg transition-colors"
                              type="button"
                              onClick={() => rescheduleRequest(request.id, time, request.firstName)}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Box with an optional kind note (only after "Decline" is clicked) */}
                    {openBox === request.id + '-decline' && (
                      <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm">
                        <label className="font-label-lg text-label-lg text-on-surface" htmlFor={request.id + '-note'}>
                          Optional encouraging note for {request.firstName}:
                        </label>
                        <textarea
                          id={request.id + '-note'}
                          rows="2"
                          className="w-full p-space-sm rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                          placeholder="e.g. Currently preparing for Physics exam, please book a Friday slot"
                          value={declineNote}
                          onChange={(event) => setDeclineNote(event.target.value)}
                        />
                        <div className="flex justify-end gap-space-sm">
                          <button
                            className="min-h-[44px] px-space-md rounded-xl text-on-surface-variant hover:bg-surface-container font-label-lg text-label-lg transition-colors"
                            type="button"
                            onClick={() => setOpenBox(null)}
                          >
                            Cancel
                          </button>
                          <button
                            className="min-h-[44px] px-space-md rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg transition-colors"
                            type="button"
                            onClick={() => declineRequest(request.id, request.firstName)}
                          >
                            Send & Decline
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </section>

            {/* ----- RIGHT: 3 small cards (side by side on tablets, stacked on phones and computers) ----- */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-space-md">

              {/* Coming up: slice(0, 2) takes only the first 2 sessions */}
              <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md flex flex-col gap-space-md">
                <h2 className="font-title-sm text-title-sm font-bold text-on-surface">Coming up</h2>
                <ul className="flex flex-col gap-space-md">
                  {upcomingSessions.slice(0, 2).map((session) => (
                    <li key={session.id} className="pl-space-sm border-l-4 border-tertiary-container">
                      <p className="font-label-md text-label-md font-bold text-tertiary-container">{session.dateLabel}, {session.timeLabel}</p>
                      <p className="font-label-lg text-label-lg text-on-surface">{session.subject} with {session.studentName}</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">{session.venue}</p>
                    </li>
                  ))}
                </ul>
                {/* TODO: there is no My Schedule page yet, so this scrolls to the availability grid below */}
                <Link
                  className="mt-auto min-h-[44px] flex items-center gap-space-xs text-primary hover:underline font-label-lg text-label-lg"
                  to="/tutor-dashboard#availability-section"
                >
                  See full schedule
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
              </section>

              {/* Service hours */}
              {/* id="service-hours": the "Service Hours" link scrolls here. scroll-mt-20 leaves room for the Navbar. */}
              <section
                className="scroll-mt-20 bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md flex flex-col gap-space-sm"
                id="service-hours"
              >
                <h2 className="font-title-sm text-title-sm font-bold text-on-surface">Service hours</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  <span className="mr-1 font-headline-md text-headline-md font-bold text-on-surface">{tutorStats.hoursDone}</span> of {tutorStats.hoursNeeded} hrs needed
                </p>
                {/* Progress bar: the teal part gets wider as hoursPercent goes up.
                    role="progressbar" and the aria- values let screen readers read it. */}
                <div
                  aria-label="Service hours"
                  aria-valuemax="100"
                  aria-valuemin="0"
                  aria-valuenow={hoursPercent}
                  className="h-2 rounded-full bg-surface-container overflow-hidden"
                  role="progressbar"
                >
                  <div className="h-full rounded-full bg-tertiary-container" style={{ width: hoursPercent + '%' }}></div>
                </div>
                <p className="font-label-md text-label-md text-tertiary-container">
                  {tutorStats.hoursDone >= tutorStats.hoursNeeded ? 'Eligible for service credits' : 'Not yet eligible for service credits'}
                </p>
              </section>

              {/* Rating */}
              <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md flex items-center gap-space-md">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center">
                  <span aria-hidden="true" className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                </div>
                <div>
                  <h2 className="font-title-sm text-title-sm font-bold text-on-surface">{tutorStats.rating.toFixed(1)} average rating</h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">from {tutorStats.tuteeCount} tutees</p>
                </div>
              </section>
            </div>
          </div>

          {/* ===== 3. My weekly availability ===== */}
          {/* id="availability-section": the "My Schedule" link scrolls here. scroll-mt-20 leaves room for the Navbar. */}
          <div className="scroll-mt-20 bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-lg" id="availability-section">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <div className="flex flex-wrap items-center gap-space-sm">
                  <h2 className="font-headline-md text-headline-md text-primary font-bold tracking-tight">My Weekly Availability</h2>
                  <span className="px-space-sm py-0.5 rounded-full bg-surface-container text-on-surface font-label-md text-label-md font-semibold">Term 1 Cycle</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Click any time cell to toggle between free mentoring hours and class commitments. Changes update immediately for searching tutees.
                </p>
              </div>
              {/* Quick Set Button & Legend */}
              <div className="flex flex-wrap items-center gap-space-md">
                <div className="flex items-center gap-space-md bg-surface-container-low px-space-md py-space-xs rounded-xl">
                  <div className="flex items-center gap-space-xs">
                    <span className="w-3 h-3 rounded-md bg-tertiary-container"></span>
                    <span className="font-label-md text-label-md text-on-surface-variant">Available for Bookings</span>
                  </div>
                  <div className="flex items-center gap-space-xs">
                    <span className="w-3 h-3 rounded-md bg-surface-container-high"></span>
                    <span className="font-label-md text-label-md text-on-surface-variant">In-Class / Committed</span>
                  </div>
                </div>
                <button className="flex items-center gap-space-xs px-space-md py-space-sm rounded-xl bg-secondary-fixed text-on-secondary-fixed hover:bg-secondary-container font-label-md text-label-md transition-colors min-h-[44px]" id="quick-set-btn" onClick={quickSetSchedule} type="button">
                  <span aria-hidden="true" className={`material-symbols-outlined text-[18px] ${quickSetDone ? 'animate-spin' : ''}`}>{quickSetDone ? 'sync' : 'flash_on'}</span>
                  <span>{quickSetDone ? 'Applied!' : 'Quick Set: Free after 3:30 PM Mon-Thu'}</span>
                </button>
              </div>
            </div>
            {/* Weekly Schedule Grid */}
            <div className="overflow-x-auto w-full">
              <div className="min-w-[680px] flex flex-col gap-space-xs">
                {/* Day Headers */}
                <div className="grid grid-cols-6 gap-space-xs text-center font-label-md text-label-md font-bold text-on-surface pb-space-xs">
                  <div className="text-left text-on-surface-variant font-medium pl-space-sm">Time Window</div>
                  {weekDays.map((day) => (
                    <div key={day} className="p-space-xs bg-surface-container-low rounded-lg text-primary">{day}</div>
                  ))}
                </div>
                {/* Time Rows (12:00 PM to 6:00 PM) - click a cell to switch it on/off */}
                {schedule.map((row, rowIndex) => (
                  <div key={row.time} className="grid grid-cols-6 gap-space-xs items-center text-center">
                    <div className="text-left font-label-md text-label-md text-on-surface-variant pl-space-sm font-semibold">{row.time}</div>
                    {row.cells.map((cell, dayIndex) => (
                      <button
                        key={dayIndex}
                        type="button"
                        onClick={() => toggleCell(rowIndex, dayIndex)}
                        className={
                          cell.available
                            ? 'sched-cell h-11 rounded-lg bg-tertiary-container text-on-tertiary font-label-md text-label-md transition-all'
                            : 'sched-cell h-11 rounded-lg bg-surface-container-high text-on-surface-variant font-label-md text-label-md transition-all'
                        }
                      >
                        {cell.available ? 'Available (LRC)' : cell.label}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            {/* Schedule Helper Guidance Strip */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pt-space-xs text-on-surface-variant font-body-sm text-body-sm">
              <div className="flex items-center gap-space-xs">
                <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-tertiary-container">info</span>
                <span>
                  Tutoring hours are strictly held in public USPF spaces before 6:00 PM curfew.
                </span>
              </div>
              <span className="font-label-md text-label-md text-primary font-semibold">Last synced with Registrar Class Load: Today at 8:15 AM</span>
            </div>
          </div>

          {/* ===== 4. Past sessions ===== */}
          <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md md:p-space-lg flex flex-col gap-space-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
              <div className="flex flex-col">
                <div className="flex items-center gap-space-sm">
                  <h2 className="font-headline-md text-headline-md text-primary font-bold tracking-tight">Recent Completed Sessions & Feedback Log</h2>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Data protected under RA 10173 (Data Privacy Act of 2012). Tutee full names are anonymized for institutional peer logs.
                </p>
              </div>
              <div className="self-start sm:self-auto shrink-0 flex items-center gap-space-xs bg-surface-container-low px-space-md py-space-xs rounded-full">
                <span aria-hidden="true" className="material-symbols-outlined text-[16px] text-tertiary-container">verified</span>
                <span className="font-label-md text-label-md text-on-surface font-semibold">Department Head Certified</span>
              </div>
            </div>
            {/* Masked Privacy Feedback Table */}
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left min-w-[1080px]">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant font-label-md text-label-md">
                    <th className="py-space-sm px-space-md rounded-l-lg font-semibold">Session Date</th>
                    <th className="py-space-sm px-space-md font-semibold">Tutee (Protected)</th>
                    <th className="py-space-sm px-space-md font-semibold">Subject & Strand</th>
                    <th className="py-space-sm px-space-md font-semibold">Duration</th>
                    <th className="py-space-sm px-space-md font-semibold">Rating</th>
                    <th className="py-space-sm px-space-md font-semibold">Tutee Peer Feedback</th>
                    <th className="py-space-sm px-space-md rounded-r-lg font-semibold">Faculty Verification</th>
                  </tr>
                </thead>
                <tbody className="font-body-sm text-body-sm">
                  {/* Row 1 */}
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-space-md px-space-md font-medium text-on-surface whitespace-nowrap">Nov 10, 2026</td>
                    <td className="py-space-md px-space-md">
                      <div className="flex items-center gap-space-xs">
                        <span className="w-7 h-7 shrink-0 rounded-full bg-surface-container-high text-primary font-label-md text-label-md flex items-center justify-center font-bold">AL</span>
                        <span className="font-label-md text-label-md text-on-surface">A. L. (Gr. 10 - St. Thomas)</span>
                      </div>
                    </td>
                    <td className="py-space-md px-space-md">
                      <span className="px-space-sm py-0.5 rounded bg-surface-container text-primary font-label-md text-label-md font-semibold">Geometry: Circle Theorems</span>
                    </td>
                    <td className="py-space-md px-space-md font-medium text-on-surface">1.5 hrs</td>
                    <td className="py-space-md px-space-md">
                      <div className="flex items-center text-secondary font-semibold font-label-md text-label-md">
                        <span>5.0</span>
                        <span aria-hidden="true" className="material-symbols-outlined text-[16px] ml-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      </div>
                    </td>
                    <td className="py-space-md px-space-md italic text-on-surface max-w-xs">
                      “Kuya Carlo drew circular chord diagrams step-by-step. Passed my quiz with 94%!”
                    </td>
                    <td className="py-space-md px-space-md">
                      <span className="px-space-sm py-0.5 rounded-full bg-surface-container-high text-tertiary-container font-label-md text-label-md font-bold whitespace-nowrap inline-flex items-center gap-1">
                        <span aria-hidden="true" className="material-symbols-outlined text-[14px]">check</span>
                        {' '}Ms. Fernandez (Math)
                      </span>
                    </td>
                  </tr>
                  {/* Row 2 */}
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-space-md px-space-md font-medium text-on-surface whitespace-nowrap">Nov 07, 2026</td>
                    <td className="py-space-md px-space-md">
                      <div className="flex items-center gap-space-xs">
                        <span className="w-7 h-7 shrink-0 rounded-full bg-surface-container-high text-primary font-label-md text-label-md flex items-center justify-center font-bold">CB</span>
                        <span className="font-label-md text-label-md text-on-surface">C. B. (Gr. 9 - St. Jude)</span>
                      </div>
                    </td>
                    <td className="py-space-md px-space-md">
                      <span className="px-space-sm py-0.5 rounded bg-surface-container text-primary font-label-md text-label-md font-semibold">Algebra: Linear Equations</span>
                    </td>
                    <td className="py-space-md px-space-md font-medium text-on-surface">1.0 hr</td>
                    <td className="py-space-md px-space-md">
                      <div className="flex items-center text-secondary font-semibold font-label-md text-label-md">
                        <span>5.0</span>
                        <span aria-hidden="true" className="material-symbols-outlined text-[16px] ml-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      </div>
                    </td>
                    <td className="py-space-md px-space-md italic text-on-surface max-w-xs">
                      “Very patient tutor, did not make me feel bad when I asked the same question twice.”
                    </td>
                    <td className="py-space-md px-space-md">
                      <span className="px-space-sm py-0.5 rounded-full bg-surface-container-high text-tertiary-container font-label-md text-label-md font-bold whitespace-nowrap inline-flex items-center gap-1">
                        <span aria-hidden="true" className="material-symbols-outlined text-[14px]">check</span>
                        {' '}Ms. Fernandez (Math)
                      </span>
                    </td>
                  </tr>
                  {/* Row 3 */}
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-space-md px-space-md font-medium text-on-surface whitespace-nowrap">Nov 03, 2026</td>
                    <td className="py-space-md px-space-md">
                      <div className="flex items-center gap-space-xs">
                        <span className="w-7 h-7 shrink-0 rounded-full bg-surface-container-high text-primary font-label-md text-label-md flex items-center justify-center font-bold">MR</span>
                        <span className="font-label-md text-label-md text-on-surface">M. R. (Gr. 8 - St. Luke)</span>
                      </div>
                    </td>
                    <td className="py-space-md px-space-md">
                      <span className="px-space-sm py-0.5 rounded bg-surface-container text-primary font-label-md text-label-md font-semibold">General Science: Forces & Motion</span>
                    </td>
                    <td className="py-space-md px-space-md font-medium text-on-surface">1.0 hr</td>
                    <td className="py-space-md px-space-md">
                      <div className="flex items-center text-secondary font-semibold font-label-md text-label-md">
                        <span>4.8</span>
                        <span aria-hidden="true" className="material-symbols-outlined text-[16px] ml-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      </div>
                    </td>
                    <td className="py-space-md px-space-md italic text-on-surface max-w-xs">
                      “Helped clarify Newton's third law using practical basketball examples.”
                    </td>
                    <td className="py-space-md px-space-md">
                      <span className="px-space-sm py-0.5 rounded-full bg-surface-container-high text-tertiary-container font-label-md text-label-md font-bold whitespace-nowrap inline-flex items-center gap-1">
                        <span aria-hidden="true" className="material-symbols-outlined text-[14px]">check</span>
                        {' '}Mr. Ocampo (Sci)
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {/* Service Hours Accreditation Footer */}
            <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
              <div className="flex items-center gap-space-sm">
                <span aria-hidden="true" className="material-symbols-outlined text-secondary text-[24px]">verified_user</span>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-on-surface font-bold">Official DepEd / USPF Service Accreditation</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Logged hours count toward High School Graduation Leadership and Social Action recognition.
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Approved tutor (JHS & SHS) • Tutor ID: USPF-TUT-2026-042
                  </span>
                </div>
              </div>
              <div className="shrink-0 flex flex-col gap-space-xs">
                {/* BACKEND TODO: make and download the certificate (needs a new endpoint).
                    This button does nothing yet. */}
                <button className="min-h-[44px] px-space-md rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg flex items-center justify-center gap-space-xs transition-colors" type="button">
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px]">download</span>
                  Download Service Certificate
                </button>
                <Link className="min-h-[44px] text-primary hover:underline font-label-lg text-label-lg flex items-center justify-center gap-space-xs" to="/coordinator">
                  View Detailed Audit History
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>

          {/* ===== 5. Privacy and "free of charge" notice (RA 10173) ===== */}
          <div className="bg-surface-container-low rounded-2xl p-space-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
            <div className="flex items-center gap-space-sm">
              <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-primary text-[24px]">lock</span>
              <div className="flex flex-col">
                <span className="font-label-md text-label-md text-primary font-bold">Official USPF Basic Education Peer-Tutoring Portal</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Zero-fee academic mutual support program compliant with RA 10173 guidelines.
                </span>
              </div>
            </div>
            <span className="self-start sm:self-auto shrink-0 px-space-md py-space-xs rounded-full bg-surface-container text-on-surface font-label-md text-label-md">Semester 1 • AY 2026-2027</span>
          </div>
        </div>
      </main>

      <footer className="w-full bg-surface-container-low mt-margin">
        <div className="max-w-[1200px] mx-auto px-gutter-mobile md:px-gutter py-space-xl flex flex-col md:flex-row items-center justify-between gap-space-lg text-center md:text-left">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center justify-center md:justify-start gap-space-sm">
              <img alt="" className="h-8 w-auto object-contain" src={logoIcon} />
              <span className="font-title-sm text-title-sm text-primary font-bold">USPF PeerLink</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              University of Southern Philippines Foundation • Basic Education Department (JHS & SHS) • Free Peer Academic Assistance Program
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-space-md font-label-md text-label-md text-on-surface-variant">
            <span className="bg-surface-container px-space-md py-space-xs rounded-full text-on-surface">Republic Act 10173 Verified</span>
            <span>Cebu City Campus</span>
            <span>Peer-to-Peer Academic Assistance</span>
          </div>
        </div>
      </footer>

      {/* Pop-up message after an action. Only "Accept" saves an undoRequestId, so only "Accept" has Undo. */}
      <Toast
        message={toastMessage}
        onUndo={undoRequestId ? undoAccept : undefined}
        onClose={() => showToast('')}
      />

      {/* Shared tab bar, phones only (see components/BottomNav.jsx) */}
      <BottomNav role="tutor" />
    </div>
  );
}
