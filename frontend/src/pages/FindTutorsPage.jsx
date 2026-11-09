// FindTutorsPage - the tutee's home: next session + search/filter tutors.
// Route: /find-tutors
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logoIcon from '../assets/peerlink-icon.png';
import { tutors, gradeFilters } from '../data/sampleData.js';

export default function FindTutorsPage() {
  const navigate = useNavigate();

  // What the student typed in the search bar
  const [searchText, setSearchText] = useState('');
  // Which grade button is selected (Mika is in Grade 9)
  const [selectedGrade, setSelectedGrade] = useState('Grade 9');

  // Show only the tutors whose name or topics contain the search text.
  // BACKEND TODO: send searchText and selectedGrade to the API instead,
  // e.g. fetch(`/api/tutors?search=${searchText}&grade=${selectedGrade}`)
  const search = searchText.trim().toLowerCase();
  const visibleTutors = tutors.filter((tutor) => {
    if (search === '') return true;
    const words = (tutor.name + ' ' + tutor.topics.join(' ')).toLowerCase();
    return words.includes(search);
  });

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
              <Link className="px-space-md py-space-sm font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors rounded-lg" to="/find-tutors">
                <img alt="PeerLink Logo" className="h-8 w-auto object-contain" src={logoIcon} />
                <div className="flex flex-col">
                  <span className="font-title-md text-title-md text-primary tracking-tight font-bold leading-tight">PeerLink</span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant leading-none">USPF Cebu</span>
                </div>
              </Link>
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
          <div className="max-w-7xl mx-auto w-full px-gutter flex flex-col gap-space-xl">
            {/* Top Welcome & Reassurance Header */}
            <div className="relative overflow-hidden bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-3xl p-space-lg md:p-space-xl shadow-md">
              <div className="absolute -right-12 -top-12 w-64 h-64 bg-secondary/15 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute right-1/4 -bottom-10 w-48 h-48 bg-tertiary-container/30 rounded-full blur-2xl pointer-events-none"></div>
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-space-lg">
                <div className="flex flex-col gap-space-xs max-w-2xl">
                  <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-lowest/15 backdrop-blur-md text-on-primary w-fit">
                    <span className="material-symbols-outlined text-[16px] text-secondary-container">sentiment_very_satisfied</span>
                    <span className="font-label-sm text-label-sm">USPF Peer Assistance Network • Cebu Campus</span>
                  </div>
                  <h1 className="font-headline-lg text-headline-lg text-on-primary tracking-tight">Maayong adlaw, Mika! Ready to conquer your subjects today? 🌟</h1>
                  <p className="font-body-md text-body-md text-on-primary-container max-w-xl">
                    Free, friendly peer tutoring by certified USPF JHS & SHS students. Learn at your own pace, ask questions without worry, and build steady confidence.
                  </p>
                </div>
                {/* Student Progress Badge Widget */}
                <div className="flex md:flex-col items-center md:items-end justify-between gap-space-sm bg-surface-container-lowest/10 backdrop-blur-md p-space-md rounded-2xl">
                  <div className="flex items-center gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center font-title-md text-title-md">
                      <span className="material-symbols-outlined text-[24px]">verified</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-sm text-label-sm text-on-primary-container uppercase tracking-wider">Academic Term</span>
                      <span className="font-title-sm text-title-sm text-on-primary">Q2 SY 2026-2027</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-space-xs text-on-primary-container font-label-sm text-label-sm">
                    <span className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse"></span>
                    <span className="">JHS Student Verified • No Fees</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Quick Stats Metric Mosaic */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-space-md">
              {/* Metric 1 */}
              <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-space-sm">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Next Schedule</span>
                  <span className="p-2 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-md text-headline-md text-on-surface">1 Session</span>
                  <span className="font-label-md text-label-md text-secondary font-semibold">Today at 3:30 PM</span>
                </div>
              </div>
              {/* Metric 2 */}
              <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-space-sm">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Peer Completed</span>
                  <span className="p-2 rounded-lg bg-surface-container-high text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">check_circle</span>
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-md text-headline-md text-on-surface">4 Sessions</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">4.0 hrs learning shared</span>
                </div>
              </div>
              {/* Metric 3 */}
              <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-space-sm">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Subjects Explored</span>
                  <span className="p-2 rounded-lg bg-surface-container-high text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">menu_book</span>
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-md text-headline-md text-on-surface truncate">Math & Science</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">General Math, Biology</span>
                </div>
              </div>
              {/* Metric 4 */}
              <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-space-sm">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Program Standing</span>
                  <span className="p-2 rounded-lg bg-tertiary-fixed text-tertiary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">school</span>
                  </span>
                </div>
                <div className="flex flex-col">
                  <div className="inline-flex items-center gap-space-xs text-on-surface font-title-sm text-title-sm">
                    <span className="w-2.5 h-2.5 rounded-full bg-tertiary-container"></span>
                    {' '}Active Tutee
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Good Academic Standing</span>
                </div>
              </div>
            </div>
            {/* Next Session Card (Urgent & Clear Callout) */}
            <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-space-md">
                  <div className="w-16 h-16 rounded-2xl bg-secondary-fixed text-secondary flex flex-col items-center justify-center shrink-0">
                    <span className="font-label-sm text-label-sm font-bold uppercase">Today</span>
                    <span className="font-headline-sm text-headline-sm leading-none">12</span>
                    <span className="font-label-sm text-label-sm">Nov</span>
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <div className="flex flex-wrap items-center gap-space-xs">
                      <span className="px-space-sm py-0.5 rounded-full bg-tertiary-fixed text-tertiary-container font-label-sm text-label-sm flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">done_all</span>
                        {' '}Confirmed Session
                      </span>
                      <span className="font-label-md text-label-md text-secondary font-semibold">3:30 PM – 4:30 PM (1 Hour)</span>
                      <span className="text-outline-variant">•</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">General Mathematics</span>
                    </div>
                    <h2 className="font-title-md text-title-md text-on-surface">
                      Factoring Polynomials with Carlo Reyes{' '}
                      <span className="font-label-md text-label-md text-on-surface-variant">(Grade 11 STEM)</span>
                    </h2>
                    <div className="flex flex-wrap items-center gap-space-md text-on-surface-variant font-body-sm text-body-sm">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px] text-primary">pin_drop</span>
                        {' '}USPF JHS Learning Resource Center — Table 4
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px] text-secondary">assignment</span>
                        {' '}Bring: Module 3 Worksheets
                      </span>
                    </div>
                  </div>
                </div>
                {/* Action CTAs */}
                <div className="flex items-center flex-wrap sm:flex-nowrap gap-space-sm shrink-0">
                  <button className="w-full sm:w-auto min-h-[44px] px-space-md py-space-sm rounded-xl bg-surface-container-high text-primary hover:bg-surface-container-highest transition-colors font-label-md text-label-md flex items-center justify-center gap-space-xs" type="button">
                    <span className="material-symbols-outlined text-[18px]">chat</span>
                    <span className="">Message via Coordinator</span>
                  </button>
                  <button className="w-full sm:w-auto min-h-[44px] px-space-md py-space-sm rounded-xl bg-primary text-on-primary hover:bg-primary-container transition-colors font-label-md text-label-md flex items-center justify-center gap-space-xs shadow-sm" type="button">
                    <span className="material-symbols-outlined text-[18px]">visibility</span>
                    <span className="">View Session Details</span>
                  </button>
                </div>
              </div>
            </div>
            {/* Discovery Hub & Filter Toolbar Section */}
            <div className="flex flex-col gap-space-md">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center gap-space-xs text-primary font-label-md text-label-md">
                    <span className="material-symbols-outlined text-[18px]">travel_explore</span>
                    <span className="">Browse Certified Peers</span>
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-surface">Find Tutors & Learning Buddies</h2>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Showing active peer tutors available for on-campus LRC study sessions</p>
              </div>
              {/* Main Search & Filtering Box */}
              <div className="bg-surface-container-lowest rounded-2xl p-space-md lg:p-space-lg shadow-sm flex flex-col gap-space-md">
                {/* Search bar with input */}
                <div className="relative flex items-center w-full">
                  <span className="material-symbols-outlined text-outline-variant absolute left-space-md text-[22px] pointer-events-none">search</span>
                  <input
                    className="w-full pl-12 pr-space-md py-3.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="Search by subject, topic (e.g. Quadratic Equations, Photosynthesis), or tutor name..."
                    type="text"
                    value={searchText}
                    // Filters the tutor cards below as you type
                    onChange={(event) => setSearchText(event.target.value)}
                  />
                  <button className="absolute right-space-sm px-space-md py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-primary-container transition-colors min-h-[38px] flex items-center gap-1" type="button">Search</button>
                </div>
                {/* Grade Level Selector Pills */}
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">Filter by Target Grade Level</span>
                  <div className="flex items-center gap-space-xs overflow-x-auto pb-1 scrollbar-none">
                    {gradeFilters.map((grade) => {
                      const isSelected = grade === selectedGrade;
                      return (
                        <button
                          key={grade}
                          type="button"
                          onClick={() => setSelectedGrade(grade)}
                          className={
                            isSelected
                              ? 'px-space-md py-2 rounded-xl bg-primary text-on-primary font-label-md text-label-md whitespace-nowrap min-h-[44px] shadow-sm flex items-center gap-1'
                              : 'px-space-md py-2 rounded-xl bg-surface-container-low text-on-surface-variant font-label-md text-label-md whitespace-nowrap hover:bg-surface-container-high transition-colors min-h-[44px]'
                          }
                        >
                          {isSelected && <span className="material-symbols-outlined text-[16px]">check</span>}
                          {/* Grade 9 is Mika's own grade, so it gets a little note */}
                          {grade === 'Grade 9' ? 'Grade 9 (Your Grade)' : grade}
                        </button>
                      );
                    })}
                  </div>
                </div>
                {/* Subject & Timing Refinements */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md pt-space-xs">
                  {/* Subject Select Filter */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface-variant">Subject Area</label>
                    <div className="relative">
                      <select className="w-full appearance-none bg-surface-container-low text-on-surface rounded-xl px-space-md py-3 font-body-md text-body-md pr-10 focus:outline-none focus:ring-2 focus:ring-primary min-h-[44px]" defaultValue="Mathematics (All Sub-topics)">
                        <option>Mathematics (All Sub-topics)</option>
                        <option>Science (Biology, Chemistry, Physics)</option>
                        <option>English Literature & Grammar</option>
                        <option>Filipino (Wika at Panitikan)</option>
                        <option>Araling Panlipunan (Social Studies)</option>
                        <option>ICT / Computer Science Fundamentals</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-3 top-3 pointer-events-none text-on-surface-variant text-[20px]">expand_more</span>
                    </div>
                  </div>
                  {/* Availability Filter */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface-variant">Available When</label>
                    <div className="relative">
                      <select className="w-full appearance-none bg-surface-container-low text-on-surface rounded-xl px-space-md py-3 font-body-md text-body-md pr-10 focus:outline-none focus:ring-2 focus:ring-primary min-h-[44px]" defaultValue="This Week (Mon-Fri)">
                        <option>Today (After Class / Free Periods)</option>
                        <option>Tomorrow</option>
                        <option>This Week (Mon-Fri)</option>
                        <option>LRC Free Study Period Slots</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-3 top-3 pointer-events-none text-on-surface-variant text-[20px]">calendar_month</span>
                    </div>
                  </div>
                  {/* Sort Filter */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface-variant">Sort Mentors By</label>
                    <div className="relative">
                      <select className="w-full appearance-none bg-surface-container-low text-on-surface rounded-xl px-space-md py-3 font-body-md text-body-md pr-10 focus:outline-none focus:ring-2 focus:ring-primary min-h-[44px]" defaultValue="Highest Rated (5.0★)">
                        <option>Highest Rated (5.0★)</option>
                        <option>Most Sessions Completed</option>
                        <option>Earliest Available Slot</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-3 top-3 pointer-events-none text-on-surface-variant text-[20px]">sort</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Tutor Cards Grid (3 Columns Desktop) */}
            {/* Tutor Cards Grid (3 Columns Desktop) - one card per tutor in the list */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
              {visibleTutors.map((tutor) => (
                <div key={tutor.id} className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-space-md">
                  <div className="flex flex-col gap-space-md">
                    {/* Top Row: Photo, Name, Grade & Rating */}
                    <div className="flex items-start justify-between gap-space-xs">
                      <div className="flex items-center gap-space-sm">
                        <img className="w-14 h-14 rounded-2xl object-cover" alt={tutor.name} src={tutor.photo} />
                        <div className="flex flex-col">
                          <h3 className="font-title-md text-title-md text-on-surface font-bold leading-tight">{tutor.name}</h3>
                          <span className="font-label-sm text-label-sm text-on-surface-variant">{tutor.gradeInfo}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-surface-container-high px-space-sm py-1 rounded-xl shrink-0">
                        <span className="material-symbols-outlined text-[16px] text-secondary-container" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="font-label-md text-label-md font-bold text-on-surface">{tutor.rating.toFixed(1)}</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">({tutor.reviewCount})</span>
                      </div>
                    </div>
                    {/* Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm font-semibold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">school</span>
                        {' '}USPF Certified Peer Tutor
                      </span>
                      <span className={`px-2.5 py-1 rounded-full ${tutor.specialty.colors} font-label-sm text-label-sm font-semibold flex items-center gap-1`}>
                        <span className="material-symbols-outlined text-[14px]">{tutor.specialty.icon}</span>
                        {' '}{tutor.specialty.label}
                      </span>
                    </div>
                    {/* Bio */}
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-3">"{tutor.bio}"</p>
                    {/* Subjects Tag List */}
                    <div className="flex flex-col gap-1.5">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Expertise Topics:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {tutor.topics.map((topic) => (
                          <span key={topic} className="px-2 py-0.5 rounded-lg bg-surface-container text-on-surface font-label-sm text-label-sm">{topic}</span>
                        ))}
                      </div>
                    </div>
                    {/* Open Slots (the first slot is highlighted) */}
                    <div className="p-space-sm rounded-xl bg-surface-container-low flex flex-col gap-1">
                      <span className="font-label-sm text-label-sm text-on-surface-variant font-semibold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] text-tertiary-container">schedule</span>
                        {' '}Next Open LRC Slots:
                      </span>
                      <div className="flex flex-wrap items-center gap-space-xs font-label-md text-label-md text-on-surface">
                        {tutor.openSlots.map((slot, index) => (
                          <span key={slot} className={`px-2 py-0.5 rounded bg-surface-container-lowest ${index === 0 ? 'text-primary font-medium' : 'text-on-surface-variant'}`}>{slot}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  {/* Action Buttons - both open this tutor's profile page */}
                  <div className="grid grid-cols-2 gap-space-xs pt-space-xs">
                    <button className="min-h-[44px] px-space-sm py-2 rounded-xl bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-md text-label-md flex items-center justify-center" type="button" onClick={() => navigate(`/tutors/${tutor.id}`)}>View Profile</button>
                    <button className="min-h-[44px] px-space-sm py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container transition-colors font-label-md text-label-md flex items-center justify-center shadow-sm" type="button" onClick={() => navigate(`/tutors/${tutor.id}`)}>Request Session</button>
                  </div>
                </div>
              ))}

              {/* Message when the search finds nobody */}
              {visibleTutors.length === 0 && (
                <p className="font-body-md text-body-md text-on-surface-variant md:col-span-2 lg:col-span-3 text-center py-space-lg">
                  No tutors match "{searchText}" yet. Try another subject or topic.
                </p>
              )}
            </div>
            {/* Student Study Hub Safety & How Matching Works Accordion Banner */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
              <div className="bg-surface-container-lowest p-space-md rounded-2xl flex items-start gap-space-sm shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">handshake</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title-sm text-title-sm text-on-surface">1. Request a Topic</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Pick a mentor, outline your lesson questions, and select an LRC table time slot.
                  </p>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-2xl flex items-start gap-space-sm shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-tertiary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">verified_user</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title-sm text-title-sm text-on-surface">2. Coordinator Review</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Faculty mentors verify safety, verify schedules, and confirm the table reservation.
                  </p>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-2xl flex items-start gap-space-sm shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">emoji_events</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title-sm text-title-sm text-on-surface">3. Learn Together</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Meet inside USPF LRC during school hours. Zero fees, 100% peer empowerment.
                  </p>
                </div>
              </div>
            </div>
            {/* Republic Act 10173 & Non-Monetary Policy Callout Banner */}
            <div className="bg-surface-container-low rounded-2xl p-space-md md:p-space-lg flex flex-col sm:flex-row items-start sm:items-center gap-space-md shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-tertiary-container text-on-tertiary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]">lock</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-space-xs">
                  <span className="font-title-sm text-title-sm text-on-surface font-bold">Safe & Strictly Non-Monetary Peer Learning Guarantee</span>
                  <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">RA 10173 Compliant</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Peer tutoring on USPF PeerLink is 100% free of charge. In compliance with the Philippine Data Privacy Act of 2012 (Republic Act 10173), Learner Reference Numbers (LRN), personal cell numbers, and student grades are encrypted and strictly protected. All sessions are monitored by assigned Basic Education faculty coordinators.
                </p>
              </div>
            </div>
          </div>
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
            <img alt="PeerLink Logo" className="h-8 w-auto object-contain" src={logoIcon} />
            <span className="font-title-sm text-title-sm text-primary font-bold">USPF PeerLink</span>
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
