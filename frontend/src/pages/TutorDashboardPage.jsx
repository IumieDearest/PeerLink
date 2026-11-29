// TutorDashboardPage - the tutor's workspace: incoming requests, weekly availability, past sessions.
// Route: /tutor-dashboard
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import BottomNav from '../components/BottomNav.jsx';
import logoIcon from '../assets/peerlink-icon.png';
import { incomingRequests, weekDays, weeklySchedule } from '../data/sampleData.js';

export default function TutorDashboardPage() {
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

  // How many requests still need an answer
  const pendingCount = incomingRequests.filter((request) => !requestResults[request.id]).length;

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
  function acceptRequest(requestId) {
    saveResult(requestId, { type: 'accepted' });
  }
  function rescheduleRequest(requestId, newTime) {
    saveResult(requestId, { type: 'rescheduled', newTime: newTime });
  }
  function declineRequest(requestId) {
    saveResult(requestId, { type: 'declined', note: declineNote });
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
  }

  return (
    // pb-16 leaves room for the phone tab bar (BottomNav). It is not needed on bigger screens.
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      {/* Shared top bar (see components/Navbar.jsx) */}
      <Navbar role="tutor" />
      <main className="w-full pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="flex flex-col w-full">
          <div className="max-w-7xl mx-auto w-full px-gutter flex flex-col gap-space-xl">
            {/* Top Alert / RA 10173 Institutional Banner */}
            <div className="bg-surface-container-low rounded-xl p-space-md shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-[22px]">format_image_left</span>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-primary font-bold">Official USPF Basic Education Peer-Tutoring Portal</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Zero-fee academic mutual support program compliant with RA 10173 guidelines.
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-space-xs self-end sm:self-auto bg-surface-container-highest px-space-md py-space-xs rounded-full">
                <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
                <span className="font-label-sm text-label-sm text-on-surface font-semibold">Semester 1 • AY 2026-2027</span>
              </div>
            </div>
            {/* Page Header & Identity Strip */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
              <div className="flex flex-col gap-space-xs">
                <div className="flex flex-wrap items-center gap-space-sm">
                  <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    {' '}Active Approved Tutor (JHS & SHS)
                  </span>
                  <span className="px-space-md py-space-xs rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">Tutor ID: USPF-TUT-2026-042</span>
                  <span className="px-space-md py-space-xs rounded-full bg-surface-container text-primary font-label-sm text-label-sm font-semibold">Grade 11 - STEM strand</span>
                </div>
                <h1 className="font-display-lg text-display-lg text-primary tracking-tight font-extrabold mt-space-xs">Tutor Workspace: Carlo Reyes</h1>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                  Review incoming peer-tutoring sessions, keep your campus LRC availability up-to-date, and monitor certified volunteer service credits.
                </p>
              </div>
              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-space-sm">
                <button className="flex items-center justify-center gap-space-xs px-space-md py-space-sm rounded-xl bg-surface-container text-primary hover:bg-surface-container-high font-label-md text-label-md transition-colors min-h-[44px]" id="btn-edit-grid" type="button"
                  // Scroll down to the availability grid
                  onClick={() => document.getElementById('availability-section').scrollIntoView({ behavior: 'smooth' })}>
                  <span className="material-symbols-outlined text-[18px]">calendar_view_week</span>
                  <span className="">Edit Weekly Availability Grid</span>
                </button>
                <button className="flex items-center justify-center gap-space-xs px-space-lg py-space-sm rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md transition-colors shadow-sm min-h-[44px]" type="button">
                  <span className="material-symbols-outlined text-[18px]">download_for_offline</span>
                  <span className="">Download Volunteer Service Certificate</span>
                </button>
              </div>
            </div>
            {/* Top Metric Bento Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
              {/* Card 1: Pending */}
              <div className="relative bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between overflow-hidden">
                <div className="flex items-start justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface-variant">Pending Requests</span>
                    <span className="font-display-lg text-display-lg text-secondary font-black tracking-tight mt-space-xs">{String(pendingCount).padStart(2, '0')}</span>
                  </div>
                  <span className="p-space-sm rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]">pending_actions</span>
                  </span>
                </div>
                <div className="mt-space-md flex items-center gap-space-xs">
                  <span className="px-space-xs py-0.5 rounded bg-secondary-container text-on-secondary font-label-sm text-label-sm font-bold">Action Needed</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Response expected &lt; 24h</span>
                </div>
              </div>
              {/* Card 2: Confirmed Upcoming */}
              <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface-variant">Confirmed Upcoming</span>
                    <span className="font-display-lg text-display-lg text-primary font-black tracking-tight mt-space-xs">03</span>
                  </div>
                  <span className="p-space-sm rounded-full bg-surface-container-high text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]">event_available</span>
                  </span>
                </div>
                <div className="mt-space-md flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
                  <span className="">Scheduled this week</span>
                  <span className="font-semibold text-primary">All in USPF LRC</span>
                </div>
              </div>
              {/* Card 3: Volunteer Tutoring Hours */}
              {/* id="service-hours": the "Service Hours" link scrolls here. scroll-mt-20 leaves room for the Navbar. */}
              <div id="service-hours" className="scroll-mt-20 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface-variant">Tutoring Hours Logged</span>
                    <div className="flex items-baseline gap-space-xs mt-space-xs">
                      <span className="font-display-lg text-display-lg text-on-surface font-black tracking-tight">34.5</span>
                      <span className="font-title-sm text-title-sm text-on-surface-variant">hrs</span>
                    </div>
                  </div>
                  <span className="p-space-sm rounded-full bg-surface-container-high text-tertiary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]">workspace_premium</span>
                  </span>
                </div>
                <div className="mt-space-md flex items-center gap-space-xs">
                  <span className="w-2 h-2 rounded-full bg-tertiary-container"></span>
                  <span className="font-label-sm text-label-sm text-tertiary-container font-semibold">Eligible for USPF Service Credits (30+ hrs)</span>
                </div>
              </div>
              {/* Card 4: Rating & Trust */}
              <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface-variant">Peer Satisfaction</span>
                    <div className="flex items-baseline gap-space-xs mt-space-xs">
                      <span className="font-display-lg text-display-lg text-primary font-black tracking-tight">4.9</span>
                      <span className="font-title-sm text-title-sm text-secondary font-bold">★ / 5.0</span>
                    </div>
                  </div>
                  <span className="p-space-sm rounded-full bg-surface-container-high text-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>recommend</span>
                  </span>
                </div>
                <div className="mt-space-md flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
                  <span className="">19 verified evaluations</span>
                  <span className="font-semibold text-primary">Top 5% Peer Mentor</span>
                </div>
              </div>
            </div>
            {/* MAIN SECTION 1: Incoming Tutee Requests */}
            <div className="flex flex-col gap-space-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
                <div className="flex items-center gap-space-sm">
                  <h2 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">Incoming Tutee Requests</h2>
                  <span className="px-space-sm py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold">{pendingCount} Actionable</span>
                </div>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Sessions are conducted strictly on campus grounds (LRC / Library pods).
                </span>
              </div>
              {/* Request Cards Container */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
                {incomingRequests.map((request) => {
                  const result = requestResults[request.id]; // undefined while still pending

                  // --- Card after the tutor ACCEPTED ---
                  if (result && result.type === 'accepted') {
                    return (
                      <div key={request.id} className="bg-surface-container-lowest rounded-xl shadow-md">
                        <div className="p-space-lg flex flex-col items-center justify-center text-center gap-space-sm py-space-xl">
                          <span className="material-symbols-outlined text-[48px] text-tertiary-container animate-bounce">task_alt</span>
                          <h3 className="font-headline-sm text-headline-sm text-primary font-bold">Session Confirmed with {request.studentName}!</h3>
                          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
                            Notified student via USPF In-App Alert. An LRC study pod reservation has been locked for your scheduled hour.
                          </p>
                          <span className="px-space-md py-space-xs rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm mt-space-xs">
                            Added to Confirmed Upcoming Sessions
                          </span>
                        </div>
                      </div>
                    );
                  }

                  // --- Card after the tutor suggested a NEW TIME ---
                  if (result && result.type === 'rescheduled') {
                    return (
                      <div key={request.id} className="bg-surface-container-lowest rounded-xl shadow-md">
                        <div className="p-space-lg flex flex-col items-center justify-center text-center gap-space-sm py-space-xl">
                          <span className="material-symbols-outlined text-[42px] text-secondary">update</span>
                          <h3 className="font-headline-sm text-headline-sm text-primary font-bold">Reschedule Proposal Sent!</h3>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            Proposed time <strong>{result.newTime}</strong> was dispatched to the tutee for approval.
                          </p>
                        </div>
                      </div>
                    );
                  }

                  // --- Card after the tutor DECLINED ---
                  if (result && result.type === 'declined') {
                    return (
                      <div key={request.id} className="bg-surface-container-lowest rounded-xl shadow-md">
                        <div className="p-space-lg flex flex-col items-center justify-center text-center gap-space-sm py-space-xl">
                          <span className="material-symbols-outlined text-[40px] text-on-surface-variant">handshake</span>
                          <h3 className="font-title-md text-title-md text-on-surface font-bold">Request Politely Re-routed</h3>
                          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
                            Your encouraging message was passed to {request.firstName}. The peer-matcher will suggest alternative certified tutors.
                          </p>
                        </div>
                      </div>
                    );
                  }

                  // --- Normal PENDING card ---
                  return (
                    <div key={request.id} className="bg-surface-container-lowest rounded-xl p-space-lg shadow-md flex flex-col justify-between gap-space-lg transition-all duration-200">
                      <div className="flex flex-col gap-space-md">
                        {/* Header Row with Tag and Grade */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-space-sm">
                            <span className={`px-space-md py-space-xs rounded-full ${request.tag.colors} font-label-sm text-label-sm flex items-center gap-space-xs`}>
                              <span className="material-symbols-outlined text-[14px]">{request.tag.icon}</span>
                              {' '}{request.tag.label}
                            </span>
                            <span className="px-space-md py-space-xs rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm font-semibold">{request.gradeLabel}</span>
                          </div>
                          <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">schedule</span>
                            {' '}Received {request.receivedAgo}
                          </span>
                        </div>
                        {/* Student Bio & Focus Topic */}
                        <div className="flex items-start gap-space-md">
                          <img className="w-14 h-14 rounded-full object-cover shadow-sm flex-shrink-0" alt={request.studentName} src={request.photo} />
                          <div className="flex flex-col min-w-0">
                            <div className="flex items-center gap-space-xs">
                              <span className="font-title-md text-title-md text-on-surface font-bold truncate">{request.studentName}</span>
                              <span className="material-symbols-outlined text-tertiary-container text-[18px]" title="Student Enrolled & Verified">verified</span>
                            </div>
                            <span className="font-body-sm text-body-sm text-on-surface-variant">{request.school}</span>
                            <div className="mt-space-xs flex flex-wrap items-center gap-space-xs">
                              <span className="px-space-sm py-0.5 rounded-lg bg-surface-container-high text-primary font-label-sm text-label-sm font-bold">{request.subject}</span>
                              <span className="font-body-sm text-body-sm text-on-surface font-medium">Topic: {request.topic}</span>
                            </div>
                          </div>
                        </div>
                        {/* Timing & Location Details */}
                        <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
                          <div className="flex items-center gap-space-sm">
                            <span className="material-symbols-outlined text-primary text-[20px]">calendar_today</span>
                            <div className="flex flex-col">
                              <span className="font-label-md text-label-md text-on-surface font-semibold">{request.dateLabel}</span>
                              <span className="font-body-sm text-body-sm text-on-surface-variant">{request.timeLabel}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-space-sm">
                            <span className="material-symbols-outlined text-secondary text-[20px]">room</span>
                            <div className="flex flex-col">
                              <span className="font-label-md text-label-md text-on-surface font-semibold">{request.venue}</span>
                              <span className="font-body-sm text-body-sm text-on-surface-variant">{request.venueDetail}</span>
                            </div>
                          </div>
                        </div>
                        {/* Student Note */}
                        <div className="bg-surface-container rounded-xl p-space-md flex items-start gap-space-sm">
                          <span className="material-symbols-outlined text-secondary text-[18px] flex-shrink-0 mt-0.5">format_quote</span>
                          <p className="font-body-sm text-body-sm text-on-surface italic">“{request.note}”</p>
                        </div>
                      </div>
                      {/* Action Buttons Group */}
                      <div className="flex flex-col gap-space-sm pt-space-xs">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                          <button className="flex items-center justify-center gap-space-xs px-space-md py-space-sm rounded-xl bg-tertiary-container text-on-tertiary hover:opacity-95 font-label-md text-label-md transition-all shadow-sm min-h-[44px]" onClick={() => acceptRequest(request.id)} type="button">
                            <span className="material-symbols-outlined text-[18px]">check_circle</span>
                            <span>Accept Request</span>
                          </button>
                          <button className="flex items-center justify-center gap-space-xs px-space-md py-space-sm rounded-xl bg-surface-container-high text-primary hover:bg-surface-container-highest font-label-md text-label-md transition-colors min-h-[44px]" onClick={() => setOpenBox(openBox === request.id + '-reschedule' ? null : request.id + '-reschedule')} type="button">
                            <span className="material-symbols-outlined text-[18px]">edit_calendar</span>
                            <span>Suggest Reschedule</span>
                          </button>
                        </div>
                        {/* Inline Reschedule Selector (only when "Suggest Reschedule" is open) */}
                        {openBox === request.id + '-reschedule' && (
                          <div className="flex flex-col gap-space-xs bg-surface-container-low p-space-sm rounded-xl">
                            <span className="font-label-sm text-label-sm text-on-surface-variant">Propose Alternative Time ({request.rescheduleDayLabel}):</span>
                            <div className="flex items-center gap-space-xs flex-wrap">
                              {request.rescheduleOptions.map((time) => (
                                <button key={time} className="px-space-sm py-space-xs rounded-lg bg-surface-container-lowest text-primary hover:bg-surface-container font-label-sm text-label-sm" onClick={() => rescheduleRequest(request.id, time)} type="button">{time}</button>
                              ))}
                            </div>
                          </div>
                        )}
                        {/* Inline Decline box with an optional kind note */}
                        {openBox === request.id + '-decline' ? (
                          <div className="flex flex-col gap-space-xs bg-surface-container-low p-space-sm rounded-xl">
                            <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor={request.id + '-note'}>
                              Optional encouraging note for {request.firstName}:
                            </label>
                            <textarea
                              id={request.id + '-note'}
                              rows="2"
                              className="w-full bg-surface-container-lowest rounded-lg p-space-sm font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                              placeholder="e.g. Currently preparing for Physics exam, please book a Friday slot"
                              value={declineNote}
                              onChange={(event) => setDeclineNote(event.target.value)}
                            />
                            <div className="flex gap-space-xs justify-end">
                              <button className="px-space-md py-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container font-label-sm text-label-sm min-h-[36px]" onClick={() => setOpenBox(null)} type="button">Cancel</button>
                              <button className="px-space-md py-space-xs rounded-lg bg-primary text-on-primary font-label-sm text-label-sm min-h-[36px]" onClick={() => declineRequest(request.id)} type="button">Send & Decline</button>
                            </div>
                          </div>
                        ) : (
                          <button className="text-center font-label-sm text-label-sm text-outline hover:text-error transition-colors py-1 min-h-[44px] flex items-center justify-center" onClick={() => { setOpenBox(request.id + '-decline'); setDeclineNote(''); }} type="button">Decline with Encouraging Reason</button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            {/* MAIN SECTION 2: My Weekly Availability Schedule */}
            {/* id="availability-section": the "My Schedule" link scrolls here. scroll-mt-20 leaves room for the Navbar. */}
            <div className="scroll-mt-20 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-lg" id="availability-section">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center gap-space-sm">
                    <h2 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">My Weekly Availability Schedule</h2>
                    <span className="px-space-sm py-0.5 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm font-semibold">Term 1 Cycle</span>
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
                      <span className="font-label-sm text-label-sm text-on-surface-variant">Available for Bookings</span>
                    </div>
                    <div className="flex items-center gap-space-xs">
                      <span className="w-3 h-3 rounded-md bg-surface-container-high"></span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">In-Class / Committed</span>
                    </div>
                  </div>
                  <button className="flex items-center gap-space-xs px-space-md py-space-sm rounded-xl bg-secondary-fixed text-on-secondary-fixed hover:bg-secondary-container font-label-md text-label-md transition-colors min-h-[44px]" id="quick-set-btn" onClick={quickSetSchedule} type="button">
                    <span className={`material-symbols-outlined text-[18px] ${quickSetDone ? 'animate-spin' : ''}`}>{quickSetDone ? 'sync' : 'flash_on'}</span>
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
                      <div className="text-left font-label-sm text-label-sm text-on-surface-variant pl-space-sm font-semibold">{row.time}</div>
                      {row.cells.map((cell, dayIndex) => (
                        <button
                          key={dayIndex}
                          type="button"
                          onClick={() => toggleCell(rowIndex, dayIndex)}
                          className={
                            cell.available
                              ? 'sched-cell h-11 rounded-lg bg-tertiary-container text-on-tertiary font-label-sm text-label-sm transition-all'
                              : 'sched-cell h-11 rounded-lg bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm transition-all'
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
                  <span className="material-symbols-outlined text-[18px] text-tertiary-container">info</span>
                  <span className="">
                    Tutoring hours are strictly held in public USPF spaces before 6:00 PM curfew.
                  </span>
                </div>
                <span className="font-label-sm text-label-sm text-primary font-semibold">Last synced with Registrar Class Load: Today at 8:15 AM</span>
              </div>
            </div>
            {/* SECTION 3: Recent Completed Sessions & Feedback Log */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
                <div className="flex flex-col">
                  <div className="flex items-center gap-space-sm">
                    <h2 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">Recent Completed Sessions & Feedback Log</h2>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Data protected under RA 10173 (Data Privacy Act of 2012). Tutee full names are anonymized for institutional peer logs.
                  </p>
                </div>
                <div className="flex items-center gap-space-xs bg-surface-container-low px-space-md py-space-xs rounded-full">
                  <span className="material-symbols-outlined text-[16px] text-tertiary-container">verified</span>
                  <span className="font-label-sm text-label-sm text-on-surface font-semibold">Department Head Certified</span>
                </div>
              </div>
              {/* Masked Privacy Feedback Table */}
              <div className="overflow-x-auto w-full">
                <table className="w-full text-left min-w-[760px]">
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
                          <span className="w-7 h-7 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm flex items-center justify-center font-bold">AL</span>
                          <span className="font-label-md text-label-md text-on-surface">A. L. (Gr. 10 - St. Thomas)</span>
                        </div>
                      </td>
                      <td className="py-space-md px-space-md">
                        <span className="px-space-sm py-0.5 rounded bg-surface-container text-primary font-label-sm text-label-sm font-semibold">Geometry: Circle Theorems</span>
                      </td>
                      <td className="py-space-md px-space-md font-medium text-on-surface">1.5 hrs</td>
                      <td className="py-space-md px-space-md">
                        <div className="flex items-center text-secondary font-semibold font-label-md text-label-md">
                          <span className="">5.0</span>
                          <span className="material-symbols-outlined text-[16px] ml-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        </div>
                      </td>
                      <td className="py-space-md px-space-md italic text-on-surface max-w-xs">
                        “Kuya Carlo drew circular chord diagrams step-by-step. Passed my quiz with 94%!”
                      </td>
                      <td className="py-space-md px-space-md">
                        <span className="px-space-sm py-0.5 rounded-full bg-surface-container-high text-tertiary-container font-label-sm text-label-sm font-bold inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">check</span>
                          {' '}Ms. Fernandez (Math)
                        </span>
                      </td>
                    </tr>
                    {/* Row 2 */}
                    <tr className="hover:bg-surface-container-low/50 transition-colors">
                      <td className="py-space-md px-space-md font-medium text-on-surface whitespace-nowrap">Nov 07, 2026</td>
                      <td className="py-space-md px-space-md">
                        <div className="flex items-center gap-space-xs">
                          <span className="w-7 h-7 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm flex items-center justify-center font-bold">CB</span>
                          <span className="font-label-md text-label-md text-on-surface">C. B. (Gr. 9 - St. Jude)</span>
                        </div>
                      </td>
                      <td className="py-space-md px-space-md">
                        <span className="px-space-sm py-0.5 rounded bg-surface-container text-primary font-label-sm text-label-sm font-semibold">Algebra: Linear Equations</span>
                      </td>
                      <td className="py-space-md px-space-md font-medium text-on-surface">1.0 hr</td>
                      <td className="py-space-md px-space-md">
                        <div className="flex items-center text-secondary font-semibold font-label-md text-label-md">
                          <span className="">5.0</span>
                          <span className="material-symbols-outlined text-[16px] ml-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        </div>
                      </td>
                      <td className="py-space-md px-space-md italic text-on-surface max-w-xs">
                        “Very patient tutor, did not make me feel bad when I asked the same question twice.”
                      </td>
                      <td className="py-space-md px-space-md">
                        <span className="px-space-sm py-0.5 rounded-full bg-surface-container-high text-tertiary-container font-label-sm text-label-sm font-bold inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">check</span>
                          {' '}Ms. Fernandez (Math)
                        </span>
                      </td>
                    </tr>
                    {/* Row 3 */}
                    <tr className="hover:bg-surface-container-low/50 transition-colors">
                      <td className="py-space-md px-space-md font-medium text-on-surface whitespace-nowrap">Nov 03, 2026</td>
                      <td className="py-space-md px-space-md">
                        <div className="flex items-center gap-space-xs">
                          <span className="w-7 h-7 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm flex items-center justify-center font-bold">MR</span>
                          <span className="font-label-md text-label-md text-on-surface">M. R. (Gr. 8 - St. Luke)</span>
                        </div>
                      </td>
                      <td className="py-space-md px-space-md">
                        <span className="px-space-sm py-0.5 rounded bg-surface-container text-primary font-label-sm text-label-sm font-semibold">General Science: Forces & Motion</span>
                      </td>
                      <td className="py-space-md px-space-md font-medium text-on-surface">1.0 hr</td>
                      <td className="py-space-md px-space-md">
                        <div className="flex items-center text-secondary font-semibold font-label-md text-label-md">
                          <span className="">4.8</span>
                          <span className="material-symbols-outlined text-[16px] ml-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        </div>
                      </td>
                      <td className="py-space-md px-space-md italic text-on-surface max-w-xs">
                        “Helped clarify Newton's third law using practical basketball examples.”
                      </td>
                      <td className="py-space-md px-space-md">
                        <span className="px-space-sm py-0.5 rounded-full bg-surface-container-high text-tertiary-container font-label-sm text-label-sm font-bold inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">check</span>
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
                  <span className="material-symbols-outlined text-secondary text-[24px]">verified_user</span>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface font-bold">Official DepEd / USPF Service Accreditation</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Logged hours count toward High School Graduation Leadership and Social Action recognition.
                    </span>
                  </div>
                </div>
                <Link className="font-label-md text-label-md text-primary font-semibold hover:underline flex items-center gap-1 min-h-[44px]" to="/coordinator">
                  <span className="">View Detailed Audit History</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="w-full bg-surface-container-low mt-margin">
        <div className="max-w-7xl mx-auto px-gutter py-space-xl flex flex-col md:flex-row items-center justify-between gap-space-lg text-center md:text-left">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center justify-center md:justify-start gap-space-sm">
              <img alt="PeerLink Logo" className="w-auto object-contain h-8" src={logoIcon} />
              <span className="font-title-sm text-title-sm text-primary font-bold">USPF PeerLink</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              University of Southern Philippines Foundation • Basic Education Department (JHS & SHS) • Free Peer Academic Assistance Program
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-space-md font-label-sm text-label-sm text-on-surface-variant">
            <span className="bg-surface-container px-space-md py-space-xs rounded-full text-on-surface">Republic Act 10173 Verified</span>
            <span className="">Cebu City Campus</span>
            <span className="">Peer-to-Peer Academic Assistance</span>
          </div>
        </div>
      </footer>
      {/* Shared tab bar, phones only (see components/BottomNav.jsx) */}
      <BottomNav role="tutor" />
    </div>
  );
}
