// CoordinatorPage - faculty coordinator console: tutor approvals + session monitoring.
// Route: /coordinator
import { Link } from 'react-router-dom';
import logoIcon from '../assets/peerlink-icon.png';

export default function CoordinatorPage() {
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
              <img src={logoIcon} alt="PeerLink Logo" className="h-8 w-auto object-contain" />
              <div className="flex flex-col">
                <span className="font-title-sm text-title-sm text-primary font-bold leading-none tracking-tight">PeerLink</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant leading-none">USPF Basic Ed</span>
              </div>
            </Link>
            <nav className="hidden xl:flex items-center gap-space-xs p-space-xs bg-surface-container-low rounded-xl" data-active-classes="bg-primary-container text-on-primary font-label-md text-label-md rounded-lg shadow-sm">
              <Link className="px-space-md py-space-sm font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors rounded-lg" data-path="find-tutors" to="/find-tutors">Find Tutors</Link>
              <Link className="px-space-md py-space-sm font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors rounded-lg" data-path="my-sessions" to="/tutor-dashboard">My Sessions</Link>
              <Link className="px-space-md py-space-sm font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors rounded-lg" data-path="become-a-tutor" to="/become-a-tutor">Become a Tutor</Link>
              <Link aria-current="page" className="px-space-md py-space-sm transition-colors bg-primary-container text-on-primary font-label-md text-label-md rounded-lg shadow-sm" data-path="coordinator-portal" to="/coordinator">Coordinator Portal</Link>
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
          <div className="max-w-7xl mx-auto w-full px-gutter flex flex-col gap-space-xl">
            {/* Top Coordinator Administrative Masthead */}
            <div className="relative bg-surface-container-low rounded-3xl p-space-xl overflow-hidden shadow-sm flex flex-col gap-space-lg">
              <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-primary-fixed/30 blur-3xl pointer-events-none"></div>
              <div className="absolute right-40 bottom-0 w-64 h-64 rounded-full bg-secondary-fixed/20 blur-2xl pointer-events-none"></div>
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
                <div className="flex flex-col gap-space-xs max-w-3xl">
                  <div className="flex items-center gap-space-sm flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary font-label-sm text-label-sm tracking-wide uppercase">
                      <span className="material-symbols-outlined text-[14px]">shield_person</span>
                      {' '}Official Faculty Console
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px] text-tertiary-container">lock</span>
                      {' '}RA 10173 Audit Active
                    </span>
                    <span className="text-on-surface-variant font-label-sm text-label-sm">AY 2024–2025 • Term 2</span>
                  </div>
                  <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-extrabold mt-1">Coordinator Command Center • USPF Basic Education</h1>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Monitoring JHS & SHS Peer Academic Mentorship, Tutor Approvals, and Student Safety across Cebu Campus.
                  </p>
                </div>
                <div className="flex items-center gap-space-md self-start lg:self-center shrink-0">
                  <div className="flex items-center gap-space-sm bg-surface-container-lowest p-space-xs pr-space-md rounded-2xl shadow-sm">
                    <img className="w-12 h-12 rounded-xl object-cover" data-alt="Portrait of Ms. Fernandez, smiling friendly high school academic teacher wearing academic institutional badge with glasses and neat polo uniform in bright school office" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQ0RJrZpCADeUl6718E2qmNr3fokc3Lof5111uErqJoz717h0yCF4Cw1tP1Rmv5Bhtmr5arkG-R7YkyeK5viqo_BSyhx0VgaIc0Qkk8fYGPxDkeviaKpn7H9jtDvIw2JfOmT-_HXm4EhQCrOJ6385usoFY7EfRYGn8sXQkDIvGvpEUPL1Sq8E1nd8AbPW67HFs21smst-BF1h2R1SJp1930qOTUo_oFPU1OWDNwbE" />
                    <div className="flex flex-col">
                      <span className="font-title-sm text-title-sm text-on-surface leading-tight font-bold">Ms. Elena Fernandez</span>
                      <span className="font-label-sm text-label-sm text-primary leading-tight">Master Teacher II • Coordinator</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Quick Filter Nav Tabs */}
              <div className="flex items-center gap-space-xs overflow-x-auto pb-1 pt-2">
                <button className="px-space-lg py-space-sm rounded-xl font-label-md text-label-md bg-primary text-on-primary shadow-sm flex items-center gap-2 whitespace-nowrap min-h-[44px]" type="button">
                  <span className="material-symbols-outlined text-[18px]">dashboard</span>
                  <span className="">Overview Dashboard</span>
                </button>
                <button className="px-space-lg py-space-sm rounded-xl font-label-md text-label-md bg-surface-container text-on-surface-variant hover:bg-surface-container-high transition-colors flex items-center gap-2 whitespace-nowrap min-h-[44px]" type="button">
                  <span className="material-symbols-outlined text-[18px] text-secondary">pending_actions</span>
                  <span className="">Pending Tutor Applications</span>
                  <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold">3</span>
                </button>
                <button className="px-space-lg py-space-sm rounded-xl font-label-md text-label-md bg-surface-container text-on-surface-variant hover:bg-surface-container-high transition-colors flex items-center gap-2 whitespace-nowrap min-h-[44px]" type="button">
                  <span className="material-symbols-outlined text-[18px] text-primary">groups</span>
                  <span className="">Active Tutors</span>
                  <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm font-bold">48</span>
                </button>
                <button className="px-space-lg py-space-sm rounded-xl font-label-md text-label-md bg-surface-container text-on-surface-variant hover:bg-surface-container-high transition-colors flex items-center gap-2 whitespace-nowrap min-h-[44px]" type="button">
                  <span className="material-symbols-outlined text-[18px] text-tertiary-container">policy</span>
                  <span className="">Sessions & RA 10173 Audit</span>
                </button>
              </div>
            </div>
            {/* Program Metrics Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-space-md">
              {/* Metric 1 */}
              <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm flex flex-col justify-between gap-space-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Active Tutors</span>
                  <span className="material-symbols-outlined p-2 rounded-xl bg-primary-fixed text-primary text-[20px]">school</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-lg text-headline-lg font-bold text-primary">48</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">28 SHS • 20 JHS Mentors</span>
                </div>
                <div className="w-full bg-surface-container-high rounded-full h-1.5 overflow-hidden">
                  <div className="bg-primary h-full rounded-full" style={{ width: "78%" }}></div>
                </div>
              </div>
              {/* Metric 2 */}
              <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm flex flex-col justify-between gap-space-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Q2 Sessions</span>
                  <span className="material-symbols-outlined p-2 rounded-xl bg-surface-container-high text-tertiary-container text-[20px]">event_available</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-lg text-headline-lg font-bold text-on-surface">312</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">+28% vs previous month</span>
                </div>
                <div className="w-full bg-surface-container-high rounded-full h-1.5 overflow-hidden">
                  <div className="bg-tertiary-container h-full rounded-full" style={{ width: "86%" }}></div>
                </div>
              </div>
              {/* Metric 3 */}
              <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm flex flex-col justify-between gap-space-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Peer Rating</span>
                  <span className="material-symbols-outlined p-2 rounded-xl bg-secondary-fixed text-secondary text-[20px]">grade</span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1">
                    <span className="font-headline-lg text-headline-lg font-bold text-secondary">4.88</span>
                    <span className="font-title-sm text-title-sm text-secondary font-bold">★</span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Across 294 student reviews</span>
                </div>
                <div className="w-full bg-surface-container-high rounded-full h-1.5 overflow-hidden">
                  <div className="bg-secondary-container h-full rounded-full" style={{ width: "96%" }}></div>
                </div>
              </div>
              {/* Metric 4 */}
              <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm flex flex-col justify-between gap-space-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Pending Vetting</span>
                  <span className="material-symbols-outlined p-2 rounded-xl bg-error-container text-on-error-container text-[20px]">mark_email_unread</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-lg text-headline-lg font-bold text-error">3</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Awaiting teacher sign-off</span>
                </div>
                <div className="w-full bg-surface-container-high rounded-full h-1.5 overflow-hidden">
                  <div className="bg-error h-full rounded-full" style={{ width: "30%" }}></div>
                </div>
              </div>
              {/* Metric 5 */}
              <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm flex flex-col justify-between gap-space-sm hover:shadow-md transition-shadow sm:col-span-2 lg:col-span-1">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Peak Demand</span>
                  <span className="material-symbols-outlined p-2 rounded-xl bg-primary-fixed-dim text-on-primary-fixed text-[20px]">trending_up</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm font-bold text-primary truncate">G9 & G10 Math</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">42% of all student bookings</span>
                </div>
                <div className="w-full bg-surface-container-high rounded-full h-1.5 overflow-hidden">
                  <div className="bg-primary-container h-full rounded-full" style={{ width: "42%" }}></div>
                </div>
              </div>
            </div>
            {/* Primary Section: Pending Tutor Applications Queue */}
            <div className="flex flex-col gap-space-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
                <div className="flex items-center gap-space-sm">
                  <span className="w-2.5 h-6 rounded-full bg-secondary"></span>
                  <h2 className="font-headline-md text-headline-md text-on-surface font-bold">Pending Tutor Applications Queue</h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-md text-label-md font-semibold">3 Applications Requiring Faculty Vetting</span>
                </div>
                <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[16px] text-tertiary-container">verified</span>
                  {' '}Department Faculty Clearance Workflow
                </div>
              </div>
              {/* Spotlight Applicant Detail Card */}
              <div className="bg-surface-container-lowest rounded-3xl p-space-xl shadow-md flex flex-col lg:flex-row gap-space-xl relative overflow-hidden">
                {/* Visual Badge Corner Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed/20 rounded-bl-full pointer-events-none"></div>
                {/* Left Applicant Profile Column */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-start gap-space-lg lg:w-72 shrink-0">
                  <div className="relative">
                    <img className="w-28 h-28 rounded-2xl object-cover shadow-sm" data-alt="High school senior male student Mark Anthony Tan wearing blue school polo uniform with USPF lanyard, confident gentle smile, indoor academic library background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-BhAyBwxyClUM6A1VmIRRQ6ecHrFNJmwuqB5BniJWmsFSHblro72vCGq55N6XirEux5PdvLAL5KlBfnLpXkiaCLFfDlgbDYMIhNlSJxEuS9xwJKufiNbOIWGlW6WHZlGL5AUlF9XHQKvjdP_lhn0Bjj4YQMIoNJt7-mGYb7ZBedxFekrzmnmjGLVc9W4GxhEH8hTSbRKuZvq11YaNAsVLGAJw79gNL2-F0J3iOrg" />
                    <span className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-primary text-on-primary font-label-sm text-label-sm font-bold shadow-sm">SHS STEM</span>
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm font-bold">Tutor Candidate</span>
                      <span className="text-on-surface-variant font-label-sm text-label-sm">Submitted 2d ago</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Mark Anthony Tan</h3>
                    <p className="font-label-md text-label-md text-on-surface-variant">Grade 11 - STEM Block Alpha</p>
                    <div className="mt-2 p-space-sm bg-surface-container-low rounded-xl flex flex-col gap-1">
                      <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] text-primary">badge</span>
                        {' '}DepEd Learner Reference No.
                      </span>
                      <span className="font-label-md text-label-md font-mono text-primary font-bold">109283749102</span>
                      <span className="text-[10px] text-outline leading-tight">Protected • Restricted Coordinator View</span>
                    </div>
                  </div>
                </div>
                {/* Middle Content & Vetting Dossier */}
                <div className="flex flex-col justify-between flex-1 gap-space-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
                    {/* Academic Standing Card */}
                    <div className="bg-surface-container-low p-space-md rounded-2xl flex flex-col gap-1">
                      <div className="flex items-center justify-between">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Academic Standing</span>
                        <span className="material-symbols-outlined text-[18px] text-tertiary-container">verified</span>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="font-headline-md text-headline-md font-extrabold text-on-surface">94.5%</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">GWA</span>
                      </div>
                      <span className="font-label-sm text-label-sm text-tertiary-container font-semibold">✓ Verified via USPF Registrar</span>
                    </div>
                    {/* Subject Expertise */}
                    <div className="bg-surface-container-low p-space-md rounded-2xl flex flex-col gap-1 md:col-span-2">
                      <span className="font-label-sm text-label-sm text-on-surface-variant">Endorsed Subject Proficiencies</span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        <span className="px-2.5 py-1 rounded-lg bg-surface-container-lowest text-primary font-label-md text-label-md font-semibold shadow-xs">General Mathematics (96%)</span>
                        <span className="px-2.5 py-1 rounded-lg bg-surface-container-lowest text-primary font-label-md text-label-md font-semibold shadow-xs">Pre-Calculus (95%)</span>
                        <span className="px-2.5 py-1 rounded-lg bg-surface-container-lowest text-primary font-label-md text-label-md font-semibold shadow-xs">General Physics 1 (93%)</span>
                      </div>
                    </div>
                  </div>
                  {/* Recommendation & Motivation Quote Section */}
                  <div className="flex flex-col gap-space-sm bg-surface-container-low p-space-md rounded-2xl">
                    <div className="flex items-start gap-space-sm">
                      <span className="material-symbols-outlined text-secondary text-[24px] shrink-0">format_quote</span>
                      <div className="flex flex-col gap-1">
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase">Applicant Statement of Intent</span>
                        <p className="font-body-md text-body-md text-on-surface italic leading-relaxed">
                          “I want to help junior high school students build confidence in problem-solving and fulfill my community service hours. Many Grade 9 students find factoring polynomials intimidating, and I know how to break it down gently without rushing them.”
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 pt-space-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm bg-surface-container-lowest p-space-sm rounded-xl">
                      <div className="flex items-center gap-space-sm">
                        <span className="material-symbols-outlined text-primary text-[20px]">recommend</span>
                        <div className="flex flex-col">
                          <span className="font-label-md text-label-md text-on-surface font-bold">Faculty Endorsement Received</span>
                          <span className="font-label-sm text-label-sm text-on-surface-variant">Mr. David Aranas — Mathematics Department Chair</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-surface-container-highest text-primary font-label-sm text-label-sm font-semibold">“Highly responsible, patient peer demeanor”</span>
                    </div>
                  </div>
                  {/* Availability & Logistics */}
                  <div className="flex flex-wrap items-center justify-between gap-space-md bg-surface-container-low px-space-md py-space-sm rounded-xl">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-outline text-[20px]">calendar_today</span>
                      <span className="font-label-md text-label-md text-on-surface font-semibold">Offered Availability:</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">Mon / Wed / Fri • 3:30 PM – 5:00 PM (USPF Learning Commons)</span>
                    </div>
                    <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[16px] text-tertiary-container">done_all</span>
                      <span className="">Parental Consent Slip Attached</span>
                    </div>
                  </div>
                  {/* Admin Action CTAs */}
                  <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
                    <button className="px-space-lg py-space-md rounded-xl font-label-md text-label-md bg-tertiary-container text-on-tertiary hover:opacity-95 transition-all shadow-sm flex items-center gap-2 min-h-[44px]" type="button">
                      <span className="material-symbols-outlined text-[20px]">verified_user</span>
                      <span className="">Approve as Certified Tutor</span>
                    </button>
                    <button className="px-space-lg py-space-md rounded-xl font-label-md text-label-md bg-secondary text-on-secondary hover:opacity-95 transition-all shadow-sm flex items-center gap-2 min-h-[44px]" type="button">
                      <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                      <span className="">Request Interview / Additional Documents</span>
                    </button>
                    <button className="px-space-lg py-space-md rounded-xl font-label-md text-label-md bg-surface-container text-error hover:bg-error-container hover:text-on-error-container transition-all flex items-center gap-2 min-h-[44px]" type="button">
                      <span className="material-symbols-outlined text-[20px]">block</span>
                      <span className="">Decline with Constructive Feedback</span>
                    </button>
                  </div>
                </div>
              </div>
              {/* Other 2 Quick Queue Applicant Cards in Accordion Style */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                {/* Applicant 2 */}
                <div className="bg-surface-container-lowest p-space-md rounded-2xl shadow-sm flex items-center justify-between gap-space-md hover:bg-surface-container-low transition-colors">
                  <div className="flex items-center gap-space-md min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary font-bold flex items-center justify-center font-title-sm text-title-sm shrink-0">CA</div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-title-sm text-title-sm text-on-surface font-bold truncate">Chloe Alcantara</span>
                        <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm">G10 JHS</span>
                      </div>
                      <span className="font-body-sm text-body-sm text-on-surface-variant truncate">English & World Literature • GWA: 93.8%</span>
                    </div>
                  </div>
                  <button className="px-space-md py-space-xs rounded-xl bg-surface-container-high text-primary hover:bg-primary hover:text-on-primary font-label-sm text-label-sm font-semibold shrink-0 min-h-[44px] transition-colors" type="button">Review File</button>
                </div>
                {/* Applicant 3 */}
                <div className="bg-surface-container-lowest p-space-md rounded-2xl shadow-sm flex items-center justify-between gap-space-md hover:bg-surface-container-low transition-colors">
                  <div className="flex items-center gap-space-md min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-secondary font-bold flex items-center justify-center font-title-sm text-title-sm shrink-0">JR</div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-title-sm text-title-sm text-on-surface font-bold truncate">Joshua Rivera</span>
                        <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm">G12 ABM</span>
                      </div>
                      <span className="font-body-sm text-body-sm text-on-surface-variant truncate">Fundamentals of ABM & Economics • GWA: 92.4%</span>
                    </div>
                  </div>
                  <button className="px-space-md py-space-xs rounded-xl bg-surface-container-high text-primary hover:bg-primary hover:text-on-primary font-label-sm text-label-sm font-semibold shrink-0 min-h-[44px] transition-colors" type="button">Review File</button>
                </div>
              </div>
            </div>
            {/* Secondary Section: Program Activity & Quality Monitoring Table & Charts */}
            <div className="flex flex-col gap-space-lg">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-2.5 h-6 rounded-full bg-primary"></span>
                    <h2 className="font-headline-md text-headline-md text-on-surface font-bold">Program Activity & Quality Monitoring</h2>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Live log of campus peer mentoring sessions, attendance confirmations, student feedback, and RA 10173 data sanitation.
                  </p>
                </div>
                {/* Search & Filters Strip */}
                <div className="flex flex-wrap items-center gap-space-xs">
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span>
                    <input className="pl-9 pr-3 py-2 bg-surface-container-lowest rounded-xl font-body-sm text-body-sm text-on-surface placeholder:text-outline shadow-xs focus:outline-none min-h-[44px] w-64" placeholder="Search tutee, tutor, or topic..." type="text" />
                  </div>
                  <select className="px-3 py-2 bg-surface-container-lowest rounded-xl font-label-sm text-label-sm text-on-surface shadow-xs focus:outline-none min-h-[44px]">
                    <option>All Grade Levels</option>
                    <option>Junior High (Grades 7–10)</option>
                    <option>Senior High (Grades 11–12)</option>
                  </select>
                  <select className="px-3 py-2 bg-surface-container-lowest rounded-xl font-label-sm text-label-sm text-on-surface shadow-xs focus:outline-none min-h-[44px]">
                    <option>All Subjects</option>
                    <option>Mathematics</option>
                    <option>Science</option>
                    <option>English</option>
                    <option>Filipino</option>
                    <option>ICT / CS</option>
                  </select>
                  <select className="px-3 py-2 bg-surface-container-lowest rounded-xl font-label-sm text-label-sm text-on-surface shadow-xs focus:outline-none min-h-[44px]">
                    <option>All Statuses</option>
                    <option>Completed</option>
                    <option>Pending Matching</option>
                    <option>Rescheduled</option>
                    <option>Cancelled</option>
                  </select>
                </div>
              </div>
              {/* Grid Layout: Table & Data Visualizations Side-by-Side */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-space-lg">
                {/* Table Column (2 cols wide on desktop) */}
                <div className="xl:col-span-2 bg-surface-container-lowest rounded-3xl p-space-lg shadow-sm flex flex-col justify-between overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider rounded-xl">
                          <th className="py-3 px-4 rounded-l-xl">Date & Time</th>
                          <th className="py-3 px-4">Tutee (Grade)</th>
                          <th className="py-3 px-4">Tutor (Grade)</th>
                          <th className="py-3 px-4">Subject & Focus</th>
                          <th className="py-3 px-4">Venue</th>
                          <th className="py-3 px-4">Status & Rating</th>
                          <th className="py-3 px-4 rounded-r-xl">Safety</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-transparent">
                        {/* Row 1 */}
                        <tr className="hover:bg-surface-container-low/50 transition-colors">
                          <td className="py-3.5 px-4 font-label-sm text-label-sm text-on-surface whitespace-nowrap">
                            <span className="font-bold block">Oct 24 • 3:45 PM</span>
                            <span className="text-outline">60 mins</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-label-sm text-label-sm font-bold">MS</div>
                              <div className="flex flex-col">
                                <span className="font-label-md text-label-md text-on-surface font-semibold">Mika Santos</span>
                                <span className="font-label-sm text-label-sm text-on-surface-variant">Grade 9</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center font-label-sm text-label-sm font-bold">CR</div>
                              <div className="flex flex-col">
                                <span className="font-label-md text-label-md text-on-surface font-semibold">Carlo Reyes</span>
                                <span className="font-label-sm text-label-sm text-on-surface-variant">Grade 12 STEM</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-label-md text-label-md text-primary font-semibold block">Math 9</span>
                            <span className="font-body-sm text-body-sm text-on-surface-variant">Quadratic Equations</span>
                          </td>
                          <td className="py-3.5 px-4 font-label-sm text-label-sm text-on-surface-variant whitespace-nowrap">Library Hub 3</td>
                          <td className="py-3.5 px-4">
                            <div className="flex flex-col gap-0.5">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-bold w-max">
                                <span className="material-symbols-outlined text-[12px]">check_circle</span>
                                {' '}Completed
                              </span>
                              <span className="font-label-sm text-label-sm text-secondary font-bold">5.0 ★ “Super clear!”</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="material-symbols-outlined text-tertiary-container text-[18px]" title="RA 10173 Log Compliant">verified_user</span>
                          </td>
                        </tr>
                        {/* Row 2 */}
                        <tr className="hover:bg-surface-container-low/50 transition-colors">
                          <td className="py-3.5 px-4 font-label-sm text-label-sm text-on-surface whitespace-nowrap">
                            <span className="font-bold block">Oct 24 • 4:00 PM</span>
                            <span className="text-outline">45 mins</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-label-sm text-label-sm font-bold">BL</div>
                              <div className="flex flex-col">
                                <span className="font-label-md text-label-md text-on-surface font-semibold">Bea Lim</span>
                                <span className="font-label-sm text-label-sm text-on-surface-variant">Grade 8</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center font-label-sm text-label-sm font-bold">SM</div>
                              <div className="flex flex-col">
                                <span className="font-label-md text-label-md text-on-surface font-semibold">Sophia Mendoza</span>
                                <span className="font-label-sm text-label-sm text-on-surface-variant">Grade 11 HUMSS</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-label-md text-label-md text-primary font-semibold block">Science 8</span>
                            <span className="font-body-sm text-body-sm text-on-surface-variant">Cellular Mitosis</span>
                          </td>
                          <td className="py-3.5 px-4 font-label-sm text-label-sm text-on-surface-variant whitespace-nowrap">SciLab Alcove B</td>
                          <td className="py-3.5 px-4">
                            <div className="flex flex-col gap-0.5">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-bold w-max">
                                <span className="material-symbols-outlined text-[12px]">check_circle</span>
                                {' '}Completed
                              </span>
                              <span className="font-label-sm text-label-sm text-secondary font-bold">4.8 ★ “Very kind”</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="material-symbols-outlined text-tertiary-container text-[18px]" title="RA 10173 Log Compliant">verified_user</span>
                          </td>
                        </tr>
                        {/* Row 3 */}
                        <tr className="hover:bg-surface-container-low/50 transition-colors">
                          <td className="py-3.5 px-4 font-label-sm text-label-sm text-on-surface whitespace-nowrap">
                            <span className="font-bold block">Oct 25 • 3:30 PM</span>
                            <span className="text-outline">Scheduled</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-label-sm text-label-sm font-bold">KO</div>
                              <div className="flex flex-col">
                                <span className="font-label-md text-label-md text-on-surface font-semibold">Kurt Oporto</span>
                                <span className="font-label-sm text-label-sm text-on-surface-variant">Grade 10</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center font-label-sm text-label-sm font-bold">DR</div>
                              <div className="flex flex-col">
                                <span className="font-label-md text-label-md text-on-surface font-semibold">Danielle Ramos</span>
                                <span className="font-label-sm text-label-sm text-on-surface-variant">Grade 12 STEM</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-label-md text-label-md text-primary font-semibold block">Physics</span>
                            <span className="font-body-sm text-body-sm text-on-surface-variant">Kinematics Review</span>
                          </td>
                          <td className="py-3.5 px-4 font-label-sm text-label-sm text-on-surface-variant whitespace-nowrap">Commons Desk 4</td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold w-max">
                              <span className="material-symbols-outlined text-[12px]">schedule</span>
                              {' '}Rescheduled
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="material-symbols-outlined text-tertiary-container text-[18px]">verified_user</span>
                          </td>
                        </tr>
                        {/* Row 4 */}
                        <tr className="hover:bg-surface-container-low/50 transition-colors">
                          <td className="py-3.5 px-4 font-label-sm text-label-sm text-on-surface whitespace-nowrap">
                            <span className="font-bold block">Oct 23 • 4:15 PM</span>
                            <span className="text-outline">Cancelled</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-label-sm text-label-sm font-bold">EN</div>
                              <div className="flex flex-col">
                                <span className="font-label-md text-label-md text-on-surface font-semibold">Ethan Navarro</span>
                                <span className="font-label-sm text-label-sm text-on-surface-variant">Grade 7</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center font-label-sm text-label-sm font-bold">PG</div>
                              <div className="flex flex-col">
                                <span className="font-label-md text-label-md text-on-surface font-semibold">Paolo Gomez</span>
                                <span className="font-label-sm text-label-sm text-on-surface-variant">Grade 11 TVL-ICT</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-label-md text-label-md text-primary font-semibold block">ICT 7</span>
                            <span className="font-body-sm text-body-sm text-on-surface-variant">Basic Flowcharting</span>
                          </td>
                          <td className="py-3.5 px-4 font-label-sm text-label-sm text-on-surface-variant whitespace-nowrap">Computer Lab 2</td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm font-bold w-max">
                              <span className="material-symbols-outlined text-[12px]">cancel</span>
                              {' '}Excused (Band)
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="material-symbols-outlined text-outline text-[18px]">info</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  {/* Pagination Footer */}
                  <div className="pt-space-md flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
                    <span className="">Showing 4 of 312 logged sessions this quarter</span>
                    <div className="flex items-center gap-1">
                      <button className="p-2 rounded-lg bg-surface-container-high hover:bg-surface-container text-on-surface min-h-[44px] min-w-[44px] flex items-center justify-center" type="button">
                        <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                      </button>
                      <button className="px-3 py-1.5 rounded-lg bg-primary text-on-primary font-bold min-h-[44px]" type="button">1</button>
                      <button className="px-3 py-1.5 rounded-lg hover:bg-surface-container-high text-on-surface min-h-[44px]" type="button">2</button>
                      <button className="px-3 py-1.5 rounded-lg hover:bg-surface-container-high text-on-surface min-h-[44px]" type="button">3</button>
                      <button className="p-2 rounded-lg bg-surface-container-high hover:bg-surface-container text-on-surface min-h-[44px] min-w-[44px] flex items-center justify-center" type="button">
                        <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                      </button>
                    </div>
                  </div>
                </div>
                {/* Summary Charts & Insights Widget (1 col) */}
                <div className="flex flex-col gap-space-lg">
                  {/* Subject Volume Distribution Bar Chart */}
                  <div className="bg-surface-container-lowest p-space-lg rounded-3xl shadow-sm flex flex-col gap-space-md">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="font-title-sm text-title-sm text-on-surface font-bold">Subject Volume Demand</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Total completed & queued requests</span>
                      </div>
                      <span className="material-symbols-outlined text-primary text-[20px]">bar_chart</span>
                    </div>
                    {/* Inline Bar Chart SVG */}
                    <div className="w-full flex flex-col gap-space-sm pt-2">
                      {/* Item 1: Math */}
                      <div className="flex flex-col gap-1">
                        <div className="flex justify-between font-label-sm text-label-sm">
                          <span className="font-bold text-on-surface">Mathematics (JHS & SHS)</span>
                          <span className="text-primary font-bold">131 (42%)</span>
                        </div>
                        <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: "42%" }}></div>
                        </div>
                      </div>
                      {/* Item 2: Science */}
                      <div className="flex flex-col gap-1">
                        <div className="flex justify-between font-label-sm text-label-sm">
                          <span className="font-bold text-on-surface">Science (Bio, Chem, Phys)</span>
                          <span className="text-primary-container font-bold">87 (28%)</span>
                        </div>
                        <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
                          <div className="h-full bg-primary-container rounded-full transition-all duration-500" style={{ width: "28%" }}></div>
                        </div>
                      </div>
                      {/* Item 3: English */}
                      <div className="flex justify-between font-label-sm text-label-sm flex-col gap-1">
                        <div className="flex justify-between font-label-sm text-label-sm">
                          <span className="font-bold text-on-surface">English & Oral Comms</span>
                          <span className="text-secondary font-bold">47 (15%)</span>
                        </div>
                        <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
                          <div className="h-full bg-secondary rounded-full transition-all duration-500" style={{ width: "15%" }}></div>
                        </div>
                      </div>
                      {/* Item 4: Filipino */}
                      <div className="flex justify-between font-label-sm text-label-sm flex-col gap-1">
                        <div className="flex justify-between font-label-sm text-label-sm">
                          <span className="font-bold text-on-surface">Filipino & Panitikan</span>
                          <span className="text-tertiary-container font-bold">28 (9%)</span>
                        </div>
                        <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
                          <div className="h-full bg-tertiary-container rounded-full transition-all duration-500" style={{ width: "9%" }}></div>
                        </div>
                      </div>
                      {/* Item 5: ICT */}
                      <div className="flex justify-between font-label-sm text-label-sm flex-col gap-1">
                        <div className="flex justify-between font-label-sm text-label-sm">
                          <span className="font-bold text-on-surface">ICT & Computer Studies</span>
                          <span className="text-on-surface-variant font-bold">19 (6%)</span>
                        </div>
                        <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
                          <div className="h-full bg-surface-tint rounded-full transition-all duration-500" style={{ width: "6%" }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Peer Rating Trend SVG Card */}
                  <div className="bg-surface-container-lowest p-space-lg rounded-3xl shadow-sm flex flex-col gap-space-sm justify-between">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="font-title-sm text-title-sm text-on-surface font-bold">Peer Satisfaction Trend</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Last 8 academic weeks (4.6 ➔ 4.88)</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-secondary font-label-sm text-label-sm font-bold">+0.28 ★</span>
                    </div>
                    {/* Inline Sparkline Curve Chart */}
                    <div className="pt-2">
                      <svg className="w-full h-24 text-secondary overflow-visible" fill="none" viewBox="0 0 240 80">
                        <defs>
                          <lineargradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="currentColor" stopOpacity="0.3"></stop>
                            <stop offset="100%" stopColor="currentColor" stopOpacity="0.0"></stop>
                          </lineargradient>
                        </defs>
                        <path d="M 0 60 Q 40 55, 80 45 T 160 30 T 240 12 L 240 80 L 0 80 Z" fill="url(#chartGradient)"></path>
                        <path d="M 0 60 Q 40 55, 80 45 T 160 30 T 240 12" stroke="currentColor" strokeLinecap="round" strokeWidth="3"></path>
                        {/* Dots */}
                        <circle className="fill-surface stroke-secondary" cx="0" cy="60" r="4" strokeWidth="2"></circle>
                        <circle className="fill-surface stroke-secondary" cx="80" cy="45" r="4" strokeWidth="2"></circle>
                        <circle className="fill-surface stroke-secondary" cx="160" cy="30" r="4" strokeWidth="2"></circle>
                        <circle className="fill-secondary" cx="240" cy="12" r="5"></circle>
                      </svg>
                      <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant pt-2">
                        <span className="">Wk 1 (Aug)</span>
                        <span className="">Wk 4 (Sep)</span>
                        <span className="">Wk 6 (Oct)</span>
                        <span className="font-bold text-secondary">Wk 8 (Current)</span>
                      </div>
                    </div>
                    <div className="p-space-sm bg-surface-container-low rounded-xl flex items-center gap-space-sm">
                      <span className="material-symbols-outlined text-secondary text-[20px]">thumb_up</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant leading-tight">
                        98.2% of tutees report improved quiz preparedness after just 2 sessions.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Bottom Data Privacy Act (RA 10173) Compliance & Impact Export Section */}
            <div className="bg-surface-container-low rounded-3xl p-space-xl flex flex-col md:flex-row items-center justify-between gap-space-lg shadow-sm">
              <div className="flex items-start gap-space-md max-w-2xl">
                <div className="p-3 bg-surface-container-highest rounded-2xl text-tertiary-container shrink-0">
                  <span className="material-symbols-outlined text-[28px]">gavel</span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-title-md text-title-md text-on-surface font-bold">Republic Act 10173 & DepEd Child Protection Safeguard</h4>
                    <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-semibold">Certified</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Learner Reference Numbers (LRN), academic grades, and peer feedback entries are stored under encrypted institutional protocols. Access is strictly limited to authorized USPF Basic Education Coordinators and Department Chairs. This program operates purely as non-commercial peer tutoring.
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-space-sm shrink-0 w-full md:w-auto">
                <button className="w-full sm:w-auto px-space-lg py-space-md rounded-xl font-label-md text-label-md bg-primary text-on-primary hover:opacity-95 transition-all shadow-md flex items-center justify-center gap-2 min-h-[48px]" type="button">
                  <span className="material-symbols-outlined text-[20px]">download</span>
                  <span className="">Download DepEd / USPF Impact Report</span>
                </button>
                <button className="w-full sm:w-auto px-space-md py-space-md rounded-xl font-label-md text-label-md bg-surface-container-highest text-on-surface hover:bg-surface-container text-center flex items-center justify-center gap-1.5 min-h-[48px]" type="button">
                  <span className="material-symbols-outlined text-[18px]">table_chart</span>
                  <span className="">Export Excel</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="w-full bg-surface-container-low mt-margin">
        <div className="max-w-7xl mx-auto px-gutter py-space-xl flex flex-col md:flex-row items-center justify-between gap-space-lg text-center md:text-left">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center justify-center md:justify-start gap-space-sm">
              <img src={logoIcon} alt="PeerLink Logo" className="h-8 w-auto object-contain" />
              <span className="font-title-sm text-title-sm text-primary font-bold leading-none tracking-tight">PeerLink</span>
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
