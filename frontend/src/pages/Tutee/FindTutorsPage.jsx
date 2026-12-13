// FindTutorsPage - the tutee's home page.
// From top to bottom: search box, next session, then the list of tutors.
// Route: /find-tutors
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import logoIcon from '../../assets/peerlink-icon.png';
import { gradeFilters, popularTopics } from '../../data/sampleData.js';
import { useAuth } from '../../auth/AuthContext.jsx';
import { apiRequest } from '../../lib/api.js';
import { gradeFilters, popularTopics } from '../data/constants.js';

export default function FindTutorsPage() {
  const { user } = useAuth();
  const firstName = user.firstName || user.fullName.split(' ')[0];
  const myGrade = user.grade || 'All Grades';
  const [tutors, setTutors] = useState([]);
  const [mySessions, setMySessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [sessionsError, setSessionsError] = useState('');

  // What the student typed in the search bar
  const [searchText, setSearchText] = useState('');
  // Which grade is chosen in the grade menu
  const [selectedGrade, setSelectedGrade] = useState(myGrade);
  // How the tutors are sorted: 'soonest' or 'rating'
  const [sortBy, setSortBy] = useState('soonest');

  useEffect(() => {
    let active = true;
    const query = new URLSearchParams({
      search: searchText.trim(),
      grade: selectedGrade === 'All Grades' ? '' : selectedGrade,
      sort: sortBy === 'soonest' ? 'soonest' : '',
    });
    setIsLoading(true);
    setLoadError('');
    apiRequest(`/api/tutors?${query}`)
      .then((result) => {
        if (active) setTutors(result);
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
  }, [searchText, selectedGrade, sortBy]);

  useEffect(() => {
    let active = true;
    apiRequest('/api/session-requests/mine')
      .then((result) => {
        if (active) setMySessions(result);
      })
      .catch((error) => {
        if (active) setSessionsError(error.message);
      });
    return () => {
      active = false;
    };
  }, []);

  const nextSession = mySessions.find((session) => session.status === 'accepted' && !session.isPast);
  const visibleTutors = tutors;

  // Runs when the Search button (or the Enter key) is pressed.
  // The list already updates while typing, so this only scrolls down to the results.
  function handleSearch(event) {
    event.preventDefault(); // stop the browser from reloading the page
    document.getElementById('tutor-results').scrollIntoView({ behavior: 'smooth' });
  }

  // Shows every tutor again (the button in the "no tutors match" message)
  function clearSearch() {
    setSearchText('');
    setSelectedGrade('All Grades');
  }

  return (
    // pb-16 leaves room for the phone tab bar (BottomNav). It is not needed on bigger screens.
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      {/* Shared top bar (see components/Navbar.jsx) */}
      <Navbar role="tutee" />

      <main className="w-full pt-space-md md:pt-space-lg pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="max-w-[1200px] mx-auto w-full px-gutter-mobile md:px-gutter flex flex-col gap-space-lg">

          {/* ===== 1. Search box ===== */}
          <section className="bg-primary-container rounded-2xl p-space-md md:p-margin">
            <p className="font-body-sm text-body-sm text-surface-container">Good afternoon, {firstName}</p>
            <h1 className="mt-space-xs font-headline-lg-mobile text-headline-lg-mobile md:text-headline-lg text-on-primary">
              What do you need help with today?
            </h1>

            {/* Search bar: one row on computers, two rows on phones and tablets */}
            <form
              className="mt-space-lg p-space-sm bg-surface-container-lowest rounded-2xl flex flex-col lg:flex-row gap-space-sm"
              onSubmit={handleSearch}
            >
              {/* Search text. "sr-only" hides a label on the screen, but screen readers still read it.
                  "text-ellipsis" ends text that does not fit with "..." */}
              <div className="relative flex-1">
                <label className="sr-only" htmlFor="tutor-search">Subject or topic</label>
                <span aria-hidden="true" className="material-symbols-outlined absolute left-3 top-3 pointer-events-none text-on-surface-variant text-[24px]">search</span>
                <input
                  className="w-full h-12 pl-12 pr-space-md text-ellipsis rounded-xl bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                  id="tutor-search"
                  placeholder="Subject or topic, e.g. Quadratic Equations"
                  type="search"
                  value={searchText}
                  // Filters the tutor cards below as you type
                  onChange={(event) => setSearchText(event.target.value)}
                />
              </div>

              {/* Grade menu and Search button (always side by side) */}
              <div className="flex gap-space-sm">
                <div className="relative flex-1 lg:w-56">
                  <label className="sr-only" htmlFor="grade-filter">Grade level</label>
                  <select
                    className="w-full h-12 pl-3 pr-8 text-ellipsis appearance-none rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                    id="grade-filter"
                    value={selectedGrade}
                    onChange={(event) => setSelectedGrade(event.target.value)}
                  >
                    <option value={myGrade}>{myGrade} (my grade)</option>
                    <option value="All Grades">All grades</option>
                    {/* The rest of the grades (the two above are skipped, so they don't show twice) */}
                    {gradeFilters
                      .filter((grade) => grade !== myGrade && grade !== 'All Grades')
                      .map((grade) => (
                        <option key={grade} value={grade}>{grade}</option>
                      ))}
                  </select>
                  <span aria-hidden="true" className="material-symbols-outlined absolute right-2 top-3 pointer-events-none text-on-surface-variant text-[24px]">expand_more</span>
                </div>
                <button
                  className="h-12 px-space-md md:px-space-lg rounded-xl bg-secondary-container text-on-surface hover:bg-secondary-fixed font-label-lg text-label-lg font-bold transition-colors"
                  type="submit"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Popular topics: clicking one puts it in the search bar */}
            <div className="mt-space-md flex flex-wrap items-center gap-space-sm">
              <span className="w-full lg:w-auto font-label-lg text-label-lg text-surface-container">Popular this week:</span>
              {popularTopics.map((topic) => (
                <button
                  key={topic}
                  className="min-h-[44px] px-space-md rounded-full bg-primary text-on-primary hover:bg-surface-container hover:text-primary font-label-lg text-label-lg transition-colors"
                  type="button"
                  onClick={() => setSearchText(topic)}
                >
                  {topic}
                </button>
              ))}
            </div>
          </section>

          {/* ===== 2. Next session ===== */}
          <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
            <div className="flex items-center gap-space-md">
              <div className="w-11 h-11 shrink-0 rounded-xl bg-tertiary-fixed text-tertiary-container flex items-center justify-center">
                <span aria-hidden="true" className="material-symbols-outlined text-[24px]">event_available</span>
              </div>
              {nextSession ? (
                <div>
                  <h2 className="font-label-md text-label-md font-bold uppercase text-tertiary-container">
                    Next session · {nextSession.dateLabel}, {nextSession.timeLabel}
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface">
                    <span className="font-semibold">{nextSession.subject} with {nextSession.tutorName}</span> · {nextSession.venue}
                  </p>
                </div>
              ) : (
                <div>
                  <h2 className="font-title-sm text-title-sm font-bold text-on-surface">No upcoming sessions yet</h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Choose a tutor below to request one.</p>
                </div>
              )}
            </div>
            {/* Opens the My Sessions page, where all the details are */}
            <Link
              className="min-h-[44px] px-space-md shrink-0 rounded-xl bg-surface-container text-primary hover:bg-surface-container-low font-label-lg text-label-lg flex items-center justify-center transition-colors"
              to="/my-sessions"
            >
              {nextSession ? 'View details' : 'My Sessions'}
            </Link>
          </section>

          {/* ===== 3. Results heading and sorting ===== */}
          {/* id="tutor-results": the Search button scrolls here */}
          <section className="scroll-mt-20 flex flex-col gap-space-md" id="tutor-results">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-sm">
              <div>
                <h2 className="font-headline-md text-headline-md font-bold text-primary">
                  Tutors available for {selectedGrade === 'All Grades' ? 'all grades' : selectedGrade}
                </h2>
                {/* role="status": screen readers read the new number when the list changes */}
                <p className="font-body-sm text-body-sm text-on-surface-variant" role="status">
                  {isLoading ? 'Loading tutors…' : `${visibleTutors.length} certified peer ${visibleTutors.length === 1 ? 'tutor' : 'tutors'} · all sessions are held on campus`}
                </p>
              </div>
              <div className="flex items-center gap-space-sm">
                <label className="shrink-0 font-label-lg text-label-lg text-on-surface-variant" htmlFor="sort-by">Sort by</label>
                <div className="relative flex-1">
                  <select
                    className="w-full h-11 pl-space-md pr-10 appearance-none rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    id="sort-by"
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                  >
                    <option value="soonest">Available soonest</option>
                    <option value="rating">Highest rated</option>
                  </select>
                  <span aria-hidden="true" className="material-symbols-outlined absolute right-3 top-2.5 pointer-events-none text-on-surface-variant text-[24px]">expand_more</span>
                </div>
              </div>
            </div>

            {/* ===== 4. Tutor cards: 1, 2 or 3 in a row, depending on the screen size ===== */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
              {loadError && <p className="md:col-span-2 lg:col-span-3 rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">{loadError}</p>}
              {sessionsError && <p className="md:col-span-2 lg:col-span-3 rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">{sessionsError}</p>}
              {!isLoading && !loadError && visibleTutors.length === 0 && (
                <p className="md:col-span-2 lg:col-span-3 rounded-xl bg-surface-container-low p-space-md text-on-surface-variant">
                  No tutors match these filters. <button className="text-primary underline" onClick={clearSearch} type="button">Clear filters</button>
                </p>
              )}
              {visibleTutors.map((tutor) => (
                <article key={tutor.id} className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-lg flex flex-col gap-space-md">
                  {/* Top row: photo, name, grade and star rating */}
                  <div className="flex items-center gap-space-md">
                    {tutor.photo ? (
                      <img className="w-16 h-16 shrink-0 rounded-2xl object-cover" alt={'Photo of ' + tutor.name} src={tutor.photo} />
                    ) : (
                      <span aria-label={tutor.name} className="w-16 h-16 shrink-0 rounded-2xl bg-primary-container text-on-primary font-title-md flex items-center justify-center">{tutor.initials}</span>
                    )}
                    <div>
                      <h3 className="font-title-md text-title-md font-bold text-on-surface">{tutor.name}</h3>
                      <p className="font-label-md text-label-md font-medium text-on-surface-variant">{tutor.gradeInfo}</p>
                      <p className="flex items-center gap-1 font-label-lg text-label-lg text-on-surface">
                        <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-secondary-container" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="sr-only">Rating:</span>
                        {tutor.rating.toFixed(1)}
                        <span className="font-medium text-on-surface-variant">({tutor.reviewCount} reviews)</span>
                      </p>
                    </div>
                  </div>

                  {/* Bio: "line-clamp-3" shows at most 3 lines */}
                  <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-3">{tutor.bio}</p>

                  {/* Subjects */}
                  <div className="flex flex-wrap gap-space-sm">
                    {tutor.topics.map((topic) => (
                      <span key={topic} className="px-space-sm py-1 rounded-lg bg-surface-container text-on-surface font-label-md text-label-md">{topic}</span>
                    ))}
                  </div>

                  {/* "mt-auto" pushes this part down, so the buttons line up across all the cards */}
                  <div className="mt-auto flex flex-col gap-space-sm">
                    <p className="p-space-sm rounded-xl bg-surface-container-low flex items-center gap-space-sm font-body-sm text-body-sm text-on-surface">
                      <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-tertiary-container">schedule</span>
                      <span>Next free: <strong className="font-semibold">{tutor.openSlots[0] || 'no times listed yet'}</strong></span>
                    </p>

                    {/* Main action: opens the tutor's profile at the request form.
                        aria-label adds the tutor's name, so screen readers can tell the cards apart. */}
                    <Link
                      aria-label={'Request session with ' + tutor.name}
                      className="min-h-[48px] rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center justify-center transition-colors"
                      to={`/tutors/${tutor.id}#request-session`}
                    >
                      Request session
                    </Link>
                    {/* Smaller link: opens the top of the tutor's profile */}
                    <Link
                      aria-label={'View profile of ' + tutor.name}
                      className="min-h-[44px] text-primary hover:underline font-label-lg text-label-lg flex items-center justify-center"
                      to={`/tutors/${tutor.id}`}
                    >
                      View profile
                    </Link>
                  </div>
                </article>
              ))}

              {/* Message when no tutor matches (col-span makes it as wide as the whole grid) */}
              {visibleTutors.length === 0 && (
                <div className="md:col-span-2 lg:col-span-3 bg-surface-container-lowest rounded-2xl border border-outline-variant p-space-xl flex flex-col items-center gap-space-sm text-center">
                  <div className="w-16 h-16 rounded-full bg-surface-container text-primary flex items-center justify-center">
                    <span aria-hidden="true" className="material-symbols-outlined text-[32px]">person_search</span>
                  </div>
                  <h3 className="font-title-md text-title-md font-bold text-on-surface">No tutors match your search yet</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Try another subject or topic, or choose a different grade.
                  </p>
                  <button
                    className="min-h-[44px] px-space-lg rounded-xl bg-surface-container text-primary hover:bg-surface-container-low font-label-lg text-label-lg transition-colors"
                    type="button"
                    onClick={clearSearch}
                  >
                    Show all tutors
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* ===== 5. How it works (3 steps) ===== */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            <div className="bg-surface-container-lowest p-space-md rounded-2xl flex items-start gap-space-sm shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                <span aria-hidden="true" className="material-symbols-outlined text-[20px]">handshake</span>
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
                <span aria-hidden="true" className="material-symbols-outlined text-[20px]">verified_user</span>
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
                <span aria-hidden="true" className="material-symbols-outlined text-[20px]">emoji_events</span>
              </div>
              <div className="flex flex-col">
                <span className="font-title-sm text-title-sm text-on-surface">3. Learn Together</span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Meet inside USPF LRC during school hours. Zero fees, 100% peer empowerment.
                </p>
              </div>
            </div>
          </div>

          {/* ===== 6. Privacy and "free of charge" notice (RA 10173) ===== */}
          <div className="bg-surface-container-low rounded-2xl p-space-md md:p-space-lg flex flex-col sm:flex-row items-start sm:items-center gap-space-md shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-tertiary-container text-on-tertiary flex items-center justify-center shrink-0">
              <span aria-hidden="true" className="material-symbols-outlined text-[24px]">lock</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <div className="flex flex-wrap items-center gap-space-xs">
                <span className="font-title-sm text-title-sm text-on-surface font-bold">Safe & Strictly Non-Monetary Peer Learning Guarantee</span>
                <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md">RA 10173 Compliant</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Peer tutoring on USPF PeerLink is 100% free of charge. In compliance with the Philippine Data Privacy Act of 2012 (Republic Act 10173), Learner Reference Numbers (LRN), personal cell numbers, and student grades are encrypted and strictly protected. All sessions are monitored by assigned Basic Education faculty coordinators.
              </p>
            </div>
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

      {/* Shared tab bar, phones only (see components/BottomNav.jsx) */}
      <BottomNav role="tutee" />
    </div>
  );
}
