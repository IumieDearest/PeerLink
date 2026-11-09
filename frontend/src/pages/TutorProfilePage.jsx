// TutorProfilePage - one tutor's profile + the 'Request a Session' form.
// Route: /tutors/:tutorId
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import logoIcon from '../assets/peerlink-icon.png';

// Choices for the request form. `value` is what gets saved, `label` is what the student sees.
const subjectOptions = [
  { value: 'math9', label: 'General Mathematics (Grade 9)' },
  { value: 'precalc', label: 'Pre-Calculus (Foundation Review)' },
  { value: 'bio', label: 'General Biology (Science 9 Modules)' },
];
const venueOptions = [
  { value: 'lib', label: 'JHS Learning Resource Center / Library Table 4 (Quiet Zone)', short: 'JHS Library Table 4' },
  { value: 'atrium', label: 'USPF Main Atrium Study Kiosks (Kiosk B)', short: 'Main Atrium Kiosk B' },
  { value: 'scilab', label: 'Science Lab Lobby Study Area (Open Space)', short: 'Science Lab Lobby' },
];
const timeSlots = [
  { value: '3:30 PM - 4:30 PM', note: 'Recommended Slot' },
  { value: '4:30 PM - 5:30 PM', note: 'Available' },
  { value: '5:00 PM - 6:00 PM', note: 'Library closing prep' },
];

// Two weeks of November 2026 for the mini calendar (Mon Nov 9 to Sun Nov 22).
// Carlo is at the LRC on Wednesdays and Fridays, so those days are highlighted.
// BACKEND TODO: get the tutor's real available dates from GET /api/tutors/:id/availability
const calendarDays = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22].map((day) => {
  const date = new Date(2026, 10, day); // month 10 = November (months start at 0)
  const weekday = date.getDay(); // 0 = Sunday, 6 = Saturday
  return {
    day: day,
    weekdayName: date.toLocaleDateString('en-US', { weekday: 'long' }),
    shortName: date.toLocaleDateString('en-US', { weekday: 'short' }),
    isWeekend: weekday === 0 || weekday === 6,
    isPast: day <= 9, // today is Nov 9, so requests start tomorrow
    tutorAvailable: weekday === 3 || weekday === 5, // Wednesday or Friday
  };
});

export default function TutorProfilePage() {
  // The tutor id from the URL, e.g. /tutors/carlo-reyes -> 'carlo-reyes'
  // BACKEND TODO: load this tutor's details with fetch(`/api/tutors/${tutorId}`).
  // For now the page always shows Carlo Reyes from the Stitch design.
  const { tutorId } = useParams();

  // Request form values
  const [subject, setSubject] = useState('math9');
  const [topic, setTopic] = useState('');
  const [venue, setVenue] = useState('lib');
  const [selectedDay, setSelectedDay] = useState(11); // Wednesday, Nov 11
  const [timeSlot, setTimeSlot] = useState(timeSlots[0].value);
  const [notes, setNotes] = useState('');

  const [isFavorite, setIsFavorite] = useState(false); // "Save to Favorites" button
  const [showConfirmation, setShowConfirmation] = useState(false); // success pop-up

  // Find the full details of what is selected (for labels and the pop-up)
  const chosenSubject = subjectOptions.find((option) => option.value === subject);
  const chosenVenue = venueOptions.find((option) => option.value === venue);
  const chosenDay = calendarDays.find((item) => item.day === selectedDay);

  // Runs when "Send Tutoring Request" is pressed
  function handleSubmit(event) {
    event.preventDefault();
    // BACKEND TODO: save the request, e.g.
    //   await fetch('http://localhost:5000/api/session-requests', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ tutorId, subject, topic, venue, date: `2026-11-${selectedDay}`, timeSlot, notes }),
    //   });
    setShowConfirmation(true);
  }

  // Look of one day button in the calendar
  function dayClass(item) {
    if (item.day === selectedDay) return 'py-2 rounded-lg bg-primary-container text-on-primary font-bold shadow-sm relative';
    if (item.tutorAvailable) return 'py-2 rounded-lg bg-surface-container-high font-medium text-primary hover:bg-primary-fixed transition-colors';
    return 'py-2 rounded-lg bg-surface-container font-medium hover:bg-primary-fixed transition-colors';
  }

  return (
    <div className="bg-surface font-body-md text-on-surface antialiased">
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="bg-surface-container-low px-gutter border-b-0 py-space-xs">
          <div className="max-w-7xl mx-auto flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
            <div className="flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-[16px] text-tertiary-container">verified_user</span>
              <span className="">Safe Student Environment • Protected by RA 10173 (Data Privacy Act)</span>
            </div>
            <div className="hidden md:flex items-center gap-space-md font-label-sm text-label-sm">
              <span className="text-primary font-label-md text-label-md">USPF Basic Education</span>
              <span className="">JHS & SHS Cebu Campus</span>
              <span className="text-secondary font-label-md text-label-md">Strictly Non-Commercial</span>
            </div>
          </div>
        </div>
        <div className="h-20 max-w-7xl mx-auto px-gutter flex items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-lg">
            <Link className="flex items-center gap-space-sm" to="/find-tutors">
              <img alt="PeerLink Logo" className="h-8 w-auto object-contain" src={logoIcon} />
              <div className="flex flex-col">
                <span className="font-title-md text-title-md text-primary tracking-tight font-bold leading-tight">PeerLink</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant leading-none">USPF Cebu</span>
              </div>
            </Link>
            <nav className="hidden xl:flex items-center gap-space-xs p-space-xs bg-surface-container-low rounded-xl" data-active-classes="bg-primary-container text-on-primary font-label-md text-label-md rounded-lg shadow-sm">
              <Link className="px-space-md py-space-sm font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors rounded-lg" data-path="find-tutors" to="/find-tutors">Find Tutors</Link>
              <Link className="px-space-md py-space-sm font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors rounded-lg" data-path="my-sessions" to="/tutor-dashboard">My Sessions</Link>
              <Link className="px-space-md py-space-sm font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors rounded-lg" data-path="become-a-tutor" to="/become-a-tutor">Become a Tutor</Link>
              <Link className="px-space-md py-space-sm font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors rounded-lg" data-path="coordinator-portal" to="/coordinator">Coordinator Portal</Link>
            </nav>
          </div>
          <div className="flex items-center gap-space-md">
            <button aria-label="Notifications" className="relative p-space-sm rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors flex items-center justify-center min-w-[44px] min-h-[44px]" type="button">
              <span className="material-symbols-outlined text-[24px]">notifications</span>
              <span className="absolute top-2 right-2 w-5 h-5 bg-error text-on-error font-label-sm text-label-sm rounded-full flex items-center justify-center ring-2 ring-surface">2</span>
            </button>
            <div className="flex items-center gap-space-sm pl-space-sm">
              <div className="hidden sm:flex flex-col text-right">
                <span className="font-label-md text-label-md text-on-surface leading-tight">Mika Santos</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant leading-tight">Grade 9 - St. Jude</span>
              </div>
              <div className="relative flex items-center gap-space-xs">
                <img alt="Profile" className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-container" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYOjL24CnBRaOurx6TOh04PNkqeuxy-GFIUy9Hx5q9zNbzjDWIzRoirV36VeGQQTg13QHq5rrD6zNkuVXreKx3sKfB7vCFfEtx3xqZFDCyQy5W0sgQ7FJakW1VUABp6gB9efk0fhuRzQKFor8N_p_JCOZTSSktJVPP2n2MvVwcgqPcAom2RDZNRm_tb-J7MEd5ULurlbxmA-rc9ps-WNoXmET9IT43fEf4HDa5dpA" />
                <div className="relative group">
                  <button className="flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm min-h-[44px] hover:bg-primary-container hover:text-on-primary transition-colors" type="button">
                    <span className="material-symbols-outlined text-[16px]">school</span>
                    <span className="font-semibold">Tutee</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_drop_down</span>
                  </button>
                  <div className="absolute right-0 top-full mt-space-xs hidden group-hover:block group-focus-within:block w-64 bg-surface-container-lowest rounded-xl shadow-[0_12px_28px_-4px_rgba(15,23,42,0.12)] p-space-xs z-50">
                    <div className="px-space-md py-space-xs font-label-sm text-label-sm text-on-surface-variant">Switch Role Perspective</div>
                    <Link className="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg hover:bg-surface-container-high hover:text-on-surface text-on-surface-variant font-label-md text-label-md transition-colors" to="/tutor-dashboard">
                      <span className="material-symbols-outlined text-[18px] text-secondary">star</span>
                      <div className="flex flex-col">
                        <span className="font-semibold text-on-surface">Tutor Mode</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Carlo Reyes (Peer Mentor)</span>
                      </div>
                    </Link>
                    <Link className="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg hover:bg-surface-container-high hover:text-on-surface text-on-surface-variant font-label-md text-label-md transition-colors" to="/coordinator">
                      <span className="material-symbols-outlined text-[18px] text-tertiary-container">account_balance</span>
                      <div className="flex flex-col">
                        <span className="font-semibold text-on-surface">Coordinator View</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Ms. Fernandez (Faculty)</span>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="w-full pt-20 pb-24 md:pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="flex flex-col w-full">
          <section className="max-w-7xl mx-auto px-gutter w-full py-space-md">
            <nav className="flex items-center gap-space-xs font-label-sm text-label-sm text-on-surface-variant overflow-x-auto whitespace-nowrap py-space-xs">
              <Link className="hover:text-primary transition-colors flex items-center gap-1" data-path="find-tutors" to="/find-tutors">
                <span className="material-symbols-outlined text-[16px]">school</span>
                {' '}Find Tutors
              </Link>
              <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
              <span className="text-on-surface-variant">Senior High School</span>
              <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
              <span className="text-primary font-semibold">Carlo Reyes (Grade 11 STEM)</span>
              <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
              <span className="bg-primary-fixed text-on-primary-fixed-variant px-space-xs py-0.5 rounded-full font-label-sm text-label-sm">Request Session</span>
            </nav>
          </section>
          <section className="max-w-7xl mx-auto px-gutter w-full pb-space-lg">
            <div className="bg-surface-container-lowest rounded-xl shadow-md p-space-lg relative overflow-hidden">
              <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-primary-fixed/30 pointer-events-none blur-3xl"></div>
              <div className="flex flex-col lg:flex-row gap-space-lg items-start relative z-10">
                <div className="relative shrink-0">
                  <div className="w-28 h-28 lg:w-36 lg:h-36 rounded-xl overflow-hidden bg-surface-container shadow-sm relative">
                    <img className="w-full h-full object-cover" data-alt="A warm, approachable portrait of a male Filipino high school student in a crisp white USPF senior high school uniform collar, smiling authentically, holding a clean STEM notebook. Soft natural lighting in an academic collegiate library background with deep navy accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE3m36iaBD8Vs5q48pRBoRTyUm-e-IP-5LiJshukrGlVih4e3UpHXeYmuzWLd3i-1JrU24oCLrsJ4TqCbK-4GfAQWXxwvxUijt1OuKH0SER4pxjCj-HBZ4x0d91sG_nTvgkVQ2z3cPD_9YmtC4seASCtRSoXVHbwK2Q7qqGUgEKI9mrlWTD1cF7xQzNHxdrgNWSDKBr8BY5LAXR5y08wEGhtbyMDWIgm3sY1MxKO8" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-secondary-container text-on-secondary-fixed px-space-xs py-0.5 rounded-full shadow-sm flex items-center gap-0.5 font-label-sm text-label-sm font-bold">
                    <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="">4.9</span>
                  </div>
                </div>
                <div className="flex-1 flex flex-col gap-space-xs min-w-0">
                  <div className="flex flex-wrap items-center gap-space-xs">
                    <div className="inline-flex items-center gap-space-xs bg-tertiary-fixed text-on-tertiary-fixed px-space-sm py-1 rounded-full font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                      <span className="">USPF Verified Peer Tutor • Approved by Ms. Fernandez</span>
                    </div>
                    <span className="bg-secondary-fixed text-on-secondary-fixed-variant px-space-sm py-1 rounded-full font-label-sm text-label-sm font-semibold">Senior High Tutor</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-space-xs sm:gap-space-md">
                    <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">Carlo Reyes</h1>
                    <span className="font-title-sm text-title-sm text-on-surface-variant font-medium">Grade 11 STEM • Section A</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface leading-relaxed max-w-3xl">
                    "Hey! I know Grade 9 and 10 Math can get intimidating, especially quadratic equations and factoring. I break topics down into visual shortcuts and practice questions. Non-judgmental, safe, and friendly peer study!"
                  </p>
                  <div className="flex flex-wrap items-center gap-space-xs pt-space-xs">
                    <span className="font-label-sm text-label-sm text-outline font-semibold uppercase tracking-wider">Strengths:</span>
                    <span className="bg-surface-container text-primary font-label-sm text-label-sm px-space-sm py-1 rounded-lg flex items-center gap-1">
                      <span className="material-symbols-outlined text-[15px]">psychology</span>
                      {' '}Patient Explainer
                    </span>
                    <span className="bg-surface-container text-primary font-label-sm text-label-sm px-space-sm py-1 rounded-lg flex items-center gap-1">
                      <span className="material-symbols-outlined text-[15px]">auto_stories</span>
                      {' '}Visual Notes Provided
                    </span>
                    <span className="bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm px-space-sm py-1 rounded-lg flex items-center gap-1 font-semibold">
                      <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                      {' '}Honor Student
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-space-sm pt-space-xs text-on-surface-variant font-label-sm text-label-sm">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px] text-tertiary-container">library_books</span>
                      {' '}General Mathematics, Pre-Calculus, General Biology
                    </span>
                  </div>
                </div>
                <div className="w-full lg:w-auto shrink-0 bg-surface-container-low rounded-xl p-space-md flex flex-row lg:flex-col justify-between items-center gap-space-md shadow-sm">
                  <div className="flex flex-col items-center text-center">
                    <span className="font-headline-md text-headline-md text-primary font-bold">34</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Completed Sessions</span>
                  </div>
                  <div className="w-px h-8 lg:w-full lg:h-px bg-surface-variant"></div>
                  <div className="flex flex-col items-center text-center">
                    <span className="font-headline-md text-headline-md text-tertiary-container font-bold">100%</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">On-Time Attendance</span>
                  </div>
                  <div className="w-px h-8 lg:w-full lg:h-px bg-surface-variant"></div>
                  <div className="flex flex-col items-center text-center">
                    <span className="font-headline-md text-headline-md text-secondary font-bold">4.9 ★</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">28 Peer Reviews</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="max-w-7xl mx-auto px-gutter w-full pb-space-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
              <div className="lg:col-span-5 flex flex-col gap-space-lg">
                <div className="bg-surface-container-lowest rounded-xl shadow-md p-space-lg flex flex-col gap-space-md">
                  <div className="flex items-center justify-between">
                    <h2 className="font-title-md text-title-md text-primary">Tutee Feedback & Ratings</h2>
                    <span className="bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm px-space-sm py-0.5 rounded-full font-bold">28 Reviews</span>
                  </div>
                  <div className="flex items-center gap-space-md p-space-md bg-surface-container-low rounded-xl">
                    <div className="flex flex-col items-center">
                      <span className="font-display-lg text-display-lg text-primary leading-none">4.9</span>
                      <div className="flex text-secondary-container mt-1">
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant mt-0.5">Overall Rating</span>
                    </div>
                    <div className="flex-1 flex flex-col gap-1.5 min-w-0">
                      <div className="flex items-center gap-space-xs font-label-sm text-label-sm">
                        <span className="w-12 text-on-surface-variant">5 stars</span>
                        <div className="flex-1 h-2 rounded-full bg-surface-container overflow-hidden">
                          <div className="bg-primary-container h-full rounded-full" style={{ width: "92%" }}></div>
                        </div>
                        <span className="w-8 text-right font-medium text-on-surface">92%</span>
                      </div>
                      <div className="flex items-center gap-space-xs font-label-sm text-label-sm">
                        <span className="w-12 text-on-surface-variant">4 stars</span>
                        <div className="flex-1 h-2 rounded-full bg-surface-container overflow-hidden">
                          <div className="bg-primary-fixed-dim h-full rounded-full" style={{ width: "8%" }}></div>
                        </div>
                        <span className="w-8 text-right font-medium text-on-surface">8%</span>
                      </div>
                      <div className="flex items-center gap-space-xs font-label-sm text-label-sm opacity-40">
                        <span className="w-12 text-on-surface-variant">3 stars</span>
                        <div className="flex-1 h-2 rounded-full bg-surface-container"></div>
                        <span className="w-8 text-right font-medium text-on-surface">0%</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-space-md">
                    <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-xs shadow-sm">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-space-xs">
                          <span className="w-8 h-8 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md flex items-center justify-center font-bold">MS</span>
                          <div className="flex flex-col">
                            <span className="font-title-sm text-title-sm text-on-surface">Grade 9 Tutee</span>
                            <span className="font-label-sm text-label-sm text-on-surface-variant">Mathematics 9 • Nov 2026</span>
                          </div>
                        </div>
                        <div className="flex text-secondary-container">
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        </div>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface mt-1 italic">
                        "Kuya Carlo helped me pass our 2nd Periodical Exam in Math! Very patient and didn't make me feel shy."
                      </p>
                      <div className="flex items-center gap-1 font-label-sm text-label-sm text-tertiary-container mt-1">
                        <span className="material-symbols-outlined text-[14px]">task_alt</span>
                        {' '}Verified completed library session
                      </div>
                    </div>
                    <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-xs shadow-sm">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-space-xs">
                          <span className="w-8 h-8 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-md text-label-md flex items-center justify-center font-bold">JR</span>
                          <div className="flex flex-col">
                            <span className="font-title-sm text-title-sm text-on-surface">Grade 10 Tutee</span>
                            <span className="font-label-sm text-label-sm text-on-surface-variant">Pre-Calculus Foundations • Oct 2026</span>
                          </div>
                        </div>
                        <div className="flex text-secondary-container">
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        </div>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface mt-1 italic">
                        "Clear diagrams and step-by-step guidance. Makes tricky factoring formulas super straightforward to memorize."
                      </p>
                      <div className="flex items-center gap-1 font-label-sm text-label-sm text-tertiary-container mt-1">
                        <span className="material-symbols-outlined text-[14px]">task_alt</span>
                        {' '}Verified completed atrium kiosk session
                      </div>
                    </div>
                  </div>
                  <div className="p-space-md rounded-xl bg-surface-container flex items-center gap-space-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-[20px] shrink-0">workspace_premium</span>
                    <div className="flex flex-col font-label-sm text-label-sm">
                      <span className="font-semibold text-primary">Coordinator Supervised</span>
                      <span className="">
                        All student tutors are monitored by USPF Basic Education faculty to maintain instructional quality and child protection.
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-surface-container-lowest rounded-xl shadow-md p-space-lg flex flex-col gap-space-sm">
                  <div className="flex items-center gap-space-sm text-primary">
                    <span className="material-symbols-outlined text-[20px]">local_library</span>
                    <h3 className="font-title-sm text-title-sm font-semibold">Tutor Campus Availability</h3>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Carlo is physically stationed at the JHS Learning Resource Center on Wednesdays and Fridays after class dismissals (3:30 PM - 6:00 PM).
                  </p>
                  <div className="mt-space-xs rounded-xl overflow-hidden shadow-sm relative h-36">
                    <img className="w-full h-full object-cover" data-alt="Interior architectural view of the modern, well-lit USPF high school library study tables and quiet collaborative commons with book shelves, large glass windows, and students reviewing notes in school uniform." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDie6dXgNJyQ1dqlXHPdT0FEwr1aOLlNkU5kg1CnqNns7QYKI2BuqoRdI7ob7fSQotR27axkXfMstSNpJnBnlKa0sljb8Jq-n1uJYxTq5LbJygFuy_35YeKrAdkFdFB-kNv7pTWPIIO-MtXFlCRvnHvTKyvh4vdNyvVJgakWpADjZLDK5JTsaoarcLnq5nQovYEhHCsiNAFuV-m_kxtoZvgroIKh7GYYr63hN88SDE" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex items-end p-space-sm">
                      <span className="text-on-primary font-label-sm text-label-sm font-medium flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">place</span>
                        {' '}Designated Safe Peer Zone: JHS Resource Center
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-space-lg">
                <div className="bg-surface-container-lowest rounded-xl shadow-md p-space-lg lg:p-space-xl flex flex-col gap-space-lg">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs pb-space-xs">
                    <div>
                      <div className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-primary text-[24px]">event_available</span>
                        <h2 className="font-headline-sm text-headline-sm text-primary">Request a Peer Tutoring Session</h2>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">Connecting Mika Santos (Grade 9) with Carlo Reyes (Grade 11 STEM)</p>
                    </div>
                    <div className="flex items-center gap-1.5 bg-primary-fixed/50 text-on-primary-fixed-variant px-space-sm py-1 rounded-full font-label-sm text-label-sm self-start sm:self-auto">
                      <span className="material-symbols-outlined text-[14px]">schedule</span>
                      <span className="">1 Hour Session</span>
                    </div>
                  </div>
                  <form className="flex flex-col gap-space-md" id="tutoring-request-form" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between" htmlFor="subject-select">
                        <span className="">Select Subject</span>
                        <span className="text-primary font-label-sm text-label-sm">Matches Carlo's STEM Expertise</span>
                      </label>
                      <div className="relative">
                        <select className="w-full h-12 bg-surface-container-lowest text-on-surface font-body-md text-body-md rounded-xl px-space-md pr-10 shadow-sm appearance-none cursor-pointer focus:outline-none focus:bg-surface-container-low transition-colors" id="subject-select" value={subject} onChange={(event) => setSubject(event.target.value)}>
                          {subjectOptions.map((option) => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                        <span className="material-symbols-outlined text-[20px] text-outline absolute right-3 top-3.5 pointer-events-none">expand_more</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-label-md text-label-md text-on-surface font-semibold" htmlFor="topic-input">Specific Topic or Struggle Area</label>
                      <input className="w-full h-12 bg-surface-container-lowest text-on-surface font-body-md text-body-md rounded-xl px-space-md shadow-sm focus:outline-none focus:bg-surface-container-low transition-colors" id="topic-input" placeholder="e.g., Factoring quadratic trinomials and word problems" type="text" value={topic} onChange={(event) => setTopic(event.target.value)} />
                      <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant bg-surface-container-low p-space-xs rounded-lg mt-0.5">
                        <span className="material-symbols-outlined text-[16px] text-tertiary-container shrink-0">tips_and_updates</span>
                        <span className="">
                          Tell Carlo what you want to focus on so he can prepare practice sheets and visual materials.
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between" htmlFor="venue-select">
                        <span className="">Campus Safe Study Venue</span>
                        <span className="text-tertiary-container font-label-sm text-label-sm flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">security</span>
                          {' '}USPF Monitored
                        </span>
                      </label>
                      <div className="relative">
                        <select className="w-full h-12 bg-surface-container-lowest text-on-surface font-body-md text-body-md rounded-xl px-space-md pr-10 shadow-sm appearance-none cursor-pointer focus:outline-none focus:bg-surface-container-low transition-colors" id="venue-select" value={venue} onChange={(event) => setVenue(event.target.value)}>
                          {venueOptions.map((option) => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                        <span className="material-symbols-outlined text-[20px] text-outline absolute right-3 top-3.5 pointer-events-none">pin_drop</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <span className="font-label-md text-label-md text-on-surface font-semibold">Select Session Date</span>
                      <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col gap-space-sm shadow-sm">
                        <div className="flex items-center justify-between font-label-md text-label-md text-primary font-semibold">
                          <span className="">November 2026</span>
                          <div className="flex items-center gap-1">
                            <button aria-label="Previous month" className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-surface-container transition-colors text-on-surface-variant min-w-[32px] min-h-[32px]" type="button">
                              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                            </button>
                            <button aria-label="Next month" className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-surface-container transition-colors text-on-surface-variant min-w-[32px] min-h-[32px]" type="button">
                              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-7 gap-1 text-center font-label-sm text-label-sm text-on-surface-variant">
                          {/* Weekday letters */}
                          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((letter, index) => (
                            <span key={index} className={index === 2 || index === 4 ? 'py-1 font-semibold text-primary' : 'py-1 text-outline'}>{letter}</span>
                          ))}
                          {/* Day buttons (weekends and past days can't be picked) */}
                          {calendarDays.map((item) =>
                            item.isWeekend || item.isPast ? (
                              <span key={item.day} className="py-2 opacity-30">{item.day}</span>
                            ) : (
                              <button key={item.day} className={dayClass(item)} type="button" onClick={() => setSelectedDay(item.day)}>
                                {item.day}
                                {item.day === selectedDay && <span className="w-1.5 h-1.5 rounded-full bg-secondary-container absolute bottom-1 left-1/2 -translate-x-1/2"></span>}
                              </button>
                            )
                          )}
                        </div>
                        <div className="flex items-center justify-between font-label-sm text-label-sm pt-space-xs text-on-surface-variant">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span>
                            <span className="font-semibold text-primary">{chosenDay.weekdayName}, Nov {selectedDay} (Selected)</span>
                          </div>
                          <span className="text-tertiary-container font-medium flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-tertiary-container"></span>
                            {' '}Tutor Available
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <span className="font-label-md text-label-md text-on-surface font-semibold">Available Time Slots ({chosenDay.weekdayName}, Nov {selectedDay})</span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm" role="radiogroup">
                        {timeSlots.map((slot) => {
                          const isChosen = slot.value === timeSlot;
                          return (
                            <label
                              key={slot.value}
                              className={
                                isChosen
                                  ? 'cursor-pointer relative flex flex-col items-center justify-center p-space-md rounded-xl bg-primary-fixed text-on-primary-fixed-variant shadow-sm transition-all hover:shadow-md'
                                  : 'cursor-pointer relative flex flex-col items-center justify-center p-space-md rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface transition-all'
                              }
                            >
                              {/* The real radio button is hidden; the whole box is clickable */}
                              <input className="sr-only" name="time_slot" type="radio" value={slot.value} checked={isChosen} onChange={() => setTimeSlot(slot.value)} />
                              <div className={`flex items-center gap-1 font-title-sm text-title-sm ${isChosen ? 'font-bold' : 'font-semibold'}`}>
                                <span className={`material-symbols-outlined text-[18px] ${isChosen ? '' : 'text-outline'}`}>alarm</span>
                                {' '}{slot.value}
                              </div>
                              <span className={`font-label-sm text-label-sm mt-0.5 ${isChosen ? 'font-medium text-primary' : 'text-on-surface-variant'}`}>{slot.note}</span>
                              {isChosen && <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2 right-2"></span>}
                            </label>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between" htmlFor="learning-goal">
                        <span className="">Notes & Target Goal for Carlo</span>
                        <span className="font-label-sm text-label-sm text-outline">Optional but recommended</span>
                      </label>
                      <textarea className="w-full bg-surface-container-lowest text-on-surface font-body-md text-body-md rounded-xl p-space-md shadow-sm focus:outline-none focus:bg-surface-container-low transition-colors resize-none" id="learning-goal" rows="3" placeholder="e.g. I have a quiz this Friday on quadratic formulas and I get confused with the signs (+ and -)." value={notes} onChange={(event) => setNotes(event.target.value)} />
                    </div>
                    <div className="p-space-md rounded-xl bg-surface-container flex items-start gap-space-sm text-on-surface">
                      <span className="material-symbols-outlined text-secondary text-[22px] shrink-0 mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title-sm text-title-sm text-secondary font-bold">Zero Monetary Fees • Non-Commercial USPF Peer Service</span>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          This peer mentoring session is 100% free under the University of Southern Philippines Foundation Basic Education peer assistance program. Peer tutors receive accredited school service hours, never monetary compensation.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm pt-space-xs">
                      <button className="flex-1 min-h-[48px] bg-primary-container text-on-primary hover:bg-primary rounded-xl px-space-lg py-space-sm font-title-sm text-title-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-space-xs active:scale-[0.99]" type="submit">
                        <span className="material-symbols-outlined text-[20px]">send</span>
                        <span className="">Send Tutoring Request</span>
                      </button>
                      <button
                        className={`min-h-[48px] rounded-xl px-space-lg py-space-sm font-title-sm text-title-sm font-semibold transition-colors flex items-center justify-center gap-space-xs ${isFavorite ? 'bg-secondary-fixed text-on-secondary-fixed-variant' : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'}`}
                        id="fav-btn"
                        // BACKEND TODO: save favorites with POST /api/favorites
                        onClick={() => setIsFavorite(!isFavorite)}
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>{isFavorite ? 'bookmark_added' : 'bookmark_add'}</span>
                        <span>{isFavorite ? 'Saved to Favorites' : 'Save to Favorites'}</span>
                      </button>
                    </div>
                    <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-on-surface-variant justify-center text-center pt-space-xs">
                      <span className="material-symbols-outlined text-[16px] text-tertiary-container">schedule</span>
                      <span className="">
                        Tutor usually responds within 2-4 hours. You'll be notified via your USPF student portal.
                      </span>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </section>
          {/* Success pop-up after sending the request */}
          {showConfirmation && (
          <div className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-gutter" id="confirmation-modal">
            <div className="bg-surface-container-lowest max-w-lg w-full rounded-xl shadow-xl p-space-xl flex flex-col gap-space-md relative overflow-hidden">
              <div className="w-16 h-16 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center mx-auto shadow-sm">
                <span className="material-symbols-outlined text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              </div>
              <div className="text-center flex flex-col gap-space-xs">
                <h3 className="font-headline-sm text-headline-sm text-primary">Session Request Sent!</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Your request for{' '}
                  <strong className="text-on-surface">{chosenSubject.label}</strong>
                  {' '}has been submitted to{' '}
                  <strong className="text-on-surface">Carlo Reyes</strong>
                  .
                </p>
              </div>
              <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-xs font-body-sm text-body-sm">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Scheduled Time:</span>
                  <span className="font-semibold text-on-surface">{chosenDay.shortName}, Nov {selectedDay} • {timeSlot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Location:</span>
                  <span className="font-semibold text-on-surface">{chosenVenue.short}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Tutor Status:</span>
                  <span className="text-secondary font-semibold">Pending Peer Confirmation</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-space-sm pt-space-xs">
                <Link className="flex-1 min-h-[44px] bg-primary-container text-on-primary hover:bg-primary rounded-xl px-space-md py-space-sm font-label-md text-label-md font-semibold text-center flex items-center justify-center transition-colors" to="/find-tutors">View in My Sessions</Link>
                <button className="min-h-[44px] bg-surface-container hover:bg-surface-container-high text-on-surface rounded-xl px-space-md py-space-sm font-label-md text-label-md font-semibold transition-colors" onClick={() => setShowConfirmation(false)} type="button">Close</button>
              </div>
            </div>
          </div>
          )}
        </div>
      </main>
      <footer className="w-full bg-surface-container-low mt-margin">
        <div className="max-w-7xl mx-auto px-gutter py-space-xl flex flex-col md:flex-row items-center justify-between gap-space-lg text-center md:text-left">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center justify-center md:justify-start gap-space-sm">
              <img alt="PeerLink Logo" className="h-8 w-auto object-contain" src={logoIcon} />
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
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-xl shadow-[0_-2px_10px_rgba(0,0,0,0.06)] xl:hidden">
        <nav className="grid grid-cols-4 h-16 max-w-md mx-auto items-center px-gutter-mobile" data-active-classes="text-primary font-semibold">
          <Link className="flex flex-col items-center justify-center gap-1 text-on-surface-variant hover:text-on-surface min-h-[44px]" to="/find-tutors">
            <span className="material-symbols-outlined text-[22px]">home</span>
            <span className="font-label-sm text-label-sm">Home</span>
          </Link>
          <Link className="flex flex-col items-center justify-center gap-1 text-on-surface-variant hover:text-on-surface min-h-[44px]" to="/find-tutors">
            <span className="material-symbols-outlined text-[22px]">search</span>
            <span className="font-label-sm text-label-sm">Find</span>
          </Link>
          <Link className="flex flex-col items-center justify-center gap-1 text-on-surface-variant hover:text-on-surface min-h-[44px]" to="/tutor-dashboard">
            <span className="material-symbols-outlined text-[22px]">calendar_month</span>
            <span className="font-label-sm text-label-sm">Sessions</span>
          </Link>
          <a className="flex flex-col items-center justify-center gap-1 text-on-surface-variant hover:text-on-surface min-h-[44px]" data-path="student-profile" href="#">
            <span className="material-symbols-outlined text-[22px]">person</span>
            <span className="font-label-sm text-label-sm">Profile</span>
          </a>
        </nav>
      </div>
    </div>
  );
}
