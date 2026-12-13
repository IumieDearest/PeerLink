// TutorProfilePage - one tutor's profile + the 'Request a Session' form.
// Route: /tutors/:tutorId
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../../components/Navbar.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import Toast from '../../components/Toast.jsx';
import logoIcon from '../../assets/peerlink-icon.png';
import { useAuth } from '../../auth/AuthContext.jsx';
import { apiRequest } from '../../lib/api.js';

// Choices for the request form. `value` is what gets saved, `label` is what the student sees.
const venueOptions = [
  { value: 'lib', label: 'JHS Learning Resource Center / Library Table 4 (Quiet Zone)', short: 'JHS Library Table 4' },
  { value: 'atrium', label: 'USPF Main Atrium Study Kiosks (Kiosk B)', short: 'Main Atrium Kiosk B' },
  { value: 'scilab', label: 'Science Lab Lobby Study Area (Open Space)', short: 'Science Lab Lobby' },
];
function toDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export default function TutorProfilePage() {
  const { tutorId } = useParams();
  const { user } = useAuth();
  const [tutor, setTutor] = useState(null);
  const [availability, setAvailability] = useState({ weekDays: [], schedule: [], availableDays: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [requestError, setRequestError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [favoriteIds, setFavoriteIds] = useState([]);

  // Request form values
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [venue, setVenue] = useState('lib');
  const [timeSlot, setTimeSlot] = useState('');
  const [notes, setNotes] = useState('');

  const [showConfirmation, setShowConfirmation] = useState(false); // success pop-up
  const [toastMessage, setToastMessage] = useState(''); // small Toast message ('' = nothing is showing)

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setLoadError('');
    Promise.all([
      apiRequest(`/api/tutors/${encodeURIComponent(tutorId)}`),
      apiRequest(`/api/tutors/${encodeURIComponent(tutorId)}/availability`),
    ])
      .then(([tutorData, availabilityData]) => {
        if (!active) return;
        setTutor(tutorData);
        setAvailability(availabilityData);
        setSubject(tutorData.topics[0] || '');

        const now = new Date();
        for (let offset = 1; offset <= 28; offset += 1) {
          const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
          const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
          const dayIndex = availabilityData.weekDays.indexOf(weekday);
          const hasTimes = dayIndex >= 0 && availabilityData.schedule.some((row) => row.cells[dayIndex].available);
          if (hasTimes) {
            setSelectedDate(toDateKey(date));
            break;
          }
        }
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    apiRequest('/api/favorites')
      .then((ids) => {
        if (active) setFavoriteIds(ids);
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      });

    return () => {
      active = false;
    };
  }, [tutorId]);

  const subjectOptions = (tutor?.topics || []).map((label) => ({ value: label, label }));
  const isFavorite = favoriteIds.includes(tutorId);
  const calendarDays = Array.from({ length: 28 }, (_, index) => {
    const now = new Date();
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + index + 1);
    const weekday = date.getDay();
    const weekdayName = date.toLocaleDateString('en-US', { weekday: 'long' });
    const dayIndex = availability.weekDays.indexOf(weekdayName);
    const availableTimes = dayIndex < 0
      ? []
      : availability.schedule.filter((row) => row.cells[dayIndex].available).map((row) => row.time);
    return {
      date: toDateKey(date),
      day: date.getDate(),
      weekdayName,
      shortName: date.toLocaleDateString('en-US', { weekday: 'short' }),
      monthLabel: date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      isWeekend: weekday === 0 || weekday === 6,
      isPast: false,
      tutorAvailable: availableTimes.length > 0,
      availableTimes,
    };
  });

  // Find the full details of what is selected (for labels and the pop-up)
  const chosenSubject = subjectOptions.find((option) => option.value === subject);
  const chosenVenue = venueOptions.find((option) => option.value === venue);
  const chosenDay = calendarDays.find((item) => item.date === selectedDate);
  const timeSlots = (chosenDay?.availableTimes || []).map((value) => ({ value, note: 'Available' }));

  useEffect(() => {
    if (timeSlots.length > 0 && !timeSlots.some((slot) => slot.value === timeSlot)) {
      setTimeSlot(timeSlots[0].value);
    }
  }, [selectedDate, availability, timeSlot]);

  // Runs when "Send Tutoring Request" is pressed
  async function handleSubmit(event) {
    event.preventDefault();
    if (!tutor || !chosenSubject || !chosenVenue || !chosenDay || !timeSlot) {
      setRequestError('Choose an available subject, date, time and venue before sending your request.');
      return;
    }
    setIsSubmitting(true);
    setRequestError('');
    try {
      await apiRequest('/api/session-requests', {
        method: 'POST',
        body: JSON.stringify({
          tutorId,
          subject: chosenSubject.label,
          topic: topic.trim() || chosenSubject.label,
          venue: chosenVenue.short,
          date: selectedDate,
          timeSlot,
          notes,
        }),
      });
      setShowConfirmation(true);
      setToastMessage(`Request sent to ${tutor.name}.`);
    } catch (error) {
      setRequestError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  // Runs when "Save to Favorites" is pressed. Pressing it again removes the tutor.
  async function toggleFavorite() {
    setRequestError('');
    try {
      if (isFavorite) {
        await apiRequest(`/api/favorites/${encodeURIComponent(tutorId)}`, { method: 'DELETE' });
        setFavoriteIds((ids) => ids.filter((id) => id !== tutorId));
        setToastMessage(`${tutor.name} was removed from your favorites.`);
      } else {
        await apiRequest('/api/favorites', {
          method: 'POST',
          body: JSON.stringify({ tutorId }),
        });
        setFavoriteIds((ids) => [...ids, tutorId]);
        setToastMessage(`${tutor.name} was saved to your favorites.`);
      }
    } catch (error) {
      setRequestError(error.message);
    }
  }

  // Look of one day button in the calendar
  function dayClass(item) {
    if (item.date === selectedDate) return 'min-h-[44px] rounded-lg bg-primary-container text-on-primary font-bold shadow-sm relative';
    if (item.tutorAvailable) return 'min-h-[44px] rounded-lg bg-surface-container-high font-medium text-primary hover:bg-primary-fixed transition-colors';
    return 'min-h-[44px] rounded-lg bg-surface-container font-medium hover:bg-primary-fixed transition-colors';
  }

  if (isLoading || !tutor) {
    return (
      <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased min-h-screen">
        <Navbar role="tutee" />
        <main className="max-w-[1200px] mx-auto p-space-lg">
          {isLoading ? (
            <p role="status">Loading tutor profile…</p>
          ) : (
            <div className="rounded-xl bg-error-container p-space-md text-on-error-container" role="alert">
              <p>{loadError || 'Tutor not found.'}</p>
              <Link className="mt-space-sm inline-block underline" to="/find-tutors">Back to Find Tutors</Link>
            </div>
          )}
        </main>
        <BottomNav role="tutee" />
      </div>
    );
  }

  const formattedGrade = tutor.gradeInfo;
  const monthLabel = (chosenDay || calendarDays[0])?.monthLabel || '';
  const selectedDateLabel = chosenDay
    ? new Date(`${chosenDay.date}T00:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })
    : '';

  return (
    // pb-16 leaves room for the phone tab bar (BottomNav). It is not needed on bigger screens.
    <div className="pb-16 md:pb-0 bg-surface font-body-md text-on-surface antialiased">
      {/* Shared top bar (see components/Navbar.jsx) */}
      <Navbar role="tutee" />
      <main className="w-full pt-space-sm pb-12 bg-surface min-h-[calc(100vh-280px)]">
        <div className="flex flex-col w-full">
          <section className="max-w-[1200px] mx-auto px-gutter-mobile md:px-gutter w-full py-space-md">
            <nav className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant overflow-x-auto whitespace-nowrap py-space-xs">
              <Link className="min-h-[44px] hover:text-primary transition-colors flex items-center gap-1" data-path="find-tutors" to="/find-tutors">
                <span className="material-symbols-outlined text-[16px]">school</span>
                {' '}Find Tutors
              </Link>
              <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
              <span className="text-on-surface-variant">Senior High School</span>
              <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
              <span className="text-primary font-semibold">{tutor.name} ({formattedGrade})</span>
              <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
              <span className="bg-primary-fixed text-on-primary-fixed-variant px-space-xs py-0.5 rounded-full font-label-md text-label-md">Request Session</span>
            </nav>
          </section>
          <section className="max-w-[1200px] mx-auto px-gutter-mobile md:px-gutter w-full pb-space-lg">
            <div className="bg-surface-container-lowest rounded-xl shadow-md p-space-md md:p-space-lg relative overflow-hidden">
              <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-primary-fixed/30 pointer-events-none blur-3xl"></div>
              <div className="flex flex-col lg:flex-row gap-space-lg items-start relative z-10">
                <div className="relative shrink-0">
                  <div className="w-28 h-28 lg:w-36 lg:h-36 rounded-xl overflow-hidden bg-surface-container shadow-sm relative">
                    {tutor.photo ? (
                      <img alt={`Photo of ${tutor.name}`} className="w-full h-full object-cover" src={tutor.photo} />
                    ) : (
                      <span className="w-full h-full flex items-center justify-center bg-primary-container text-on-primary font-headline-md">{tutor.initials}</span>
                    )}
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-secondary-container text-on-secondary-fixed px-space-xs py-0.5 rounded-full shadow-sm flex items-center gap-0.5 font-label-md text-label-md font-bold">
                    <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span>{tutor.rating.toFixed(1)}</span>
                  </div>
                </div>
                <div className="flex-1 flex flex-col gap-space-xs min-w-0">
                  <div className="flex flex-wrap items-center gap-space-xs">
                    <div className="inline-flex items-center gap-space-xs bg-tertiary-fixed text-on-tertiary-fixed px-space-sm py-1 rounded-full font-label-md text-label-md">
                      <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                      <span className="">USPF Verified Peer Tutor • Approved by Ms. Fernandez</span>
                    </div>
                    <span className="bg-secondary-fixed text-on-secondary-fixed-variant px-space-sm py-1 rounded-full font-label-md text-label-md font-semibold">Senior High Tutor</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-space-xs sm:gap-space-md">
                    <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">{tutor.name}</h1>
                    <span className="font-title-sm text-title-sm text-on-surface-variant font-medium">{formattedGrade}</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface leading-relaxed max-w-3xl">
                    {tutor.bio || 'This peer tutor is ready to help you with their listed subjects.'}
                  </p>
                  <div className="flex flex-wrap items-center gap-space-xs pt-space-xs">
                    <span className="font-label-md text-label-md text-on-surface-variant font-semibold uppercase tracking-wider">Strengths:</span>
                    <span className="bg-surface-container text-primary font-label-md text-label-md px-space-sm py-1 rounded-lg flex items-center gap-1">
                      <span className="material-symbols-outlined text-[15px]">psychology</span>
                      {' '}Patient Explainer
                    </span>
                    <span className="bg-surface-container text-primary font-label-md text-label-md px-space-sm py-1 rounded-lg flex items-center gap-1">
                      <span className="material-symbols-outlined text-[15px]">auto_stories</span>
                      {' '}Visual Notes Provided
                    </span>
                    <span className="bg-secondary-fixed text-on-secondary-fixed-variant font-label-md text-label-md px-space-sm py-1 rounded-lg flex items-center gap-1 font-semibold">
                      <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                      {' '}Honor Student
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-space-sm pt-space-xs text-on-surface-variant font-label-md text-label-md">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px] text-tertiary-container">library_books</span>
                      {' '}{tutor.topics.join(', ')}
                    </span>
                  </div>
                </div>
                <div className="w-full lg:w-auto shrink-0 bg-surface-container-low rounded-xl p-space-md flex flex-row lg:flex-col justify-between items-center gap-space-md shadow-sm">
                  <div className="flex flex-col items-center text-center">
                    <span className="font-headline-md text-headline-md text-primary font-bold">34</span>
                    <span className="font-label-md text-label-md text-on-surface-variant">Completed Sessions</span>
                  </div>
                  <div className="w-px h-8 lg:w-full lg:h-px bg-surface-variant"></div>
                  <div className="flex flex-col items-center text-center">
                    <span className="font-headline-md text-headline-md text-tertiary-container font-bold">100%</span>
                    <span className="font-label-md text-label-md text-on-surface-variant">On-Time Attendance</span>
                  </div>
                  <div className="w-px h-8 lg:w-full lg:h-px bg-surface-variant"></div>
                  <div className="flex flex-col items-center text-center">
                    <span className="font-headline-md text-headline-md text-secondary font-bold whitespace-nowrap">{tutor.rating.toFixed(1)} ★</span>
                    <span className="font-label-md text-label-md text-on-surface-variant">{tutor.reviewCount} Peer Reviews</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="max-w-[1200px] mx-auto px-gutter-mobile md:px-gutter w-full pb-space-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
              <div className="lg:col-span-5 flex flex-col gap-space-lg">
                <div className="bg-surface-container-lowest rounded-xl shadow-md p-space-md md:p-space-lg flex flex-col gap-space-md">
                  <div className="flex items-center justify-between">
                    <h2 className="font-title-md text-title-md text-primary">Tutee Feedback & Ratings</h2>
                    <span className="bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md px-space-sm py-0.5 rounded-full font-bold whitespace-nowrap">{tutor.reviewCount} Reviews</span>
                  </div>
                  <div className="flex items-center gap-space-md p-space-md bg-surface-container-low rounded-xl">
                    <div className="flex flex-col items-center">
                      <span className="font-display-lg text-display-lg text-primary leading-none">{tutor.rating.toFixed(1)}</span>
                      <div className="flex text-secondary-container mt-1">
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      </div>
                      <span className="font-label-md text-label-md text-on-surface-variant mt-0.5">Overall Rating</span>
                    </div>
                    <div className="flex-1 flex flex-col gap-1.5 min-w-0">
                      <div className="flex items-center gap-space-xs font-label-md text-label-md">
                        <span className="w-12 text-on-surface-variant">5 stars</span>
                        <div className="flex-1 h-2 rounded-full bg-surface-container overflow-hidden">
                          <div className="bg-primary-container h-full rounded-full" style={{ width: "92%" }}></div>
                        </div>
                        <span className="w-8 text-right font-medium text-on-surface">92%</span>
                      </div>
                      <div className="flex items-center gap-space-xs font-label-md text-label-md">
                        <span className="w-12 text-on-surface-variant">4 stars</span>
                        <div className="flex-1 h-2 rounded-full bg-surface-container overflow-hidden">
                          <div className="bg-primary-fixed-dim h-full rounded-full" style={{ width: "8%" }}></div>
                        </div>
                        <span className="w-8 text-right font-medium text-on-surface">8%</span>
                      </div>
                      <div className="flex items-center gap-space-xs font-label-md text-label-md">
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
                          <span className="w-8 h-8 shrink-0 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md flex items-center justify-center font-bold">MS</span>
                          <div className="flex flex-col">
                            <span className="font-title-sm text-title-sm text-on-surface">Grade 9 Tutee</span>
                            <span className="font-label-md text-label-md text-on-surface-variant">Mathematics 9 • Nov 2026</span>
                          </div>
                        </div>
                        <div className="shrink-0 flex text-secondary-container">
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        </div>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface mt-1 italic">
                        "A peer tutor's feedback will appear here after a completed session."
                      </p>
                      <div className="flex items-center gap-1 font-label-md text-label-md text-tertiary-container mt-1">
                        <span className="material-symbols-outlined text-[14px]">task_alt</span>
                        {' '}Verified completed library session
                      </div>
                    </div>
                    <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-xs shadow-sm">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-space-xs">
                          <span className="w-8 h-8 shrink-0 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-md text-label-md flex items-center justify-center font-bold">JR</span>
                          <div className="flex flex-col">
                            <span className="font-title-sm text-title-sm text-on-surface">Grade 10 Tutee</span>
                            <span className="font-label-md text-label-md text-on-surface-variant">Pre-Calculus Foundations • Oct 2026</span>
                          </div>
                        </div>
                        <div className="shrink-0 flex text-secondary-container">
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
                      <div className="flex items-center gap-1 font-label-md text-label-md text-tertiary-container mt-1">
                        <span className="material-symbols-outlined text-[14px]">task_alt</span>
                        {' '}Verified completed atrium kiosk session
                      </div>
                    </div>
                  </div>
                  <div className="p-space-md rounded-xl bg-surface-container flex items-center gap-space-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-[20px] shrink-0">workspace_premium</span>
                    <div className="flex flex-col font-label-md text-label-md">
                      <span className="font-semibold text-primary">Coordinator Supervised</span>
                      <span className="">
                        All student tutors are monitored by USPF Basic Education faculty to maintain instructional quality and child protection.
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-surface-container-lowest rounded-xl shadow-md p-space-md md:p-space-lg flex flex-col gap-space-sm">
                  <div className="flex items-center gap-space-sm text-primary">
                    <span className="material-symbols-outlined text-[20px]">local_library</span>
                    <h3 className="font-title-sm text-title-sm font-semibold">Tutor Campus Availability</h3>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Current available days: {availability.availableDays.length ? availability.availableDays.join(', ') : 'Not set yet'}.
                  </p>
                  <div className="mt-space-xs rounded-xl overflow-hidden shadow-sm relative h-36">
                    <img className="w-full h-full object-cover" data-alt="Interior architectural view of the modern, well-lit USPF high school library study tables and quiet collaborative commons with book shelves, large glass windows, and students reviewing notes in school uniform." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDie6dXgNJyQ1dqlXHPdT0FEwr1aOLlNkU5kg1CnqNns7QYKI2BuqoRdI7ob7fSQotR27axkXfMstSNpJnBnlKa0sljb8Jq-n1uJYxTq5LbJygFuy_35YeKrAdkFdFB-kNv7pTWPIIO-MtXFlCRvnHvTKyvh4vdNyvVJgakWpADjZLDK5JTsaoarcLnq5nQovYEhHCsiNAFuV-m_kxtoZvgroIKh7GYYr63hN88SDE" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex items-end p-space-sm">
                      <span className="text-on-primary font-label-md text-label-md font-medium flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">place</span>
                        {' '}Designated Safe Peer Zone: JHS Resource Center
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              {/* id="request-session": the "Request session" buttons on Find Tutors scroll here.
                  scroll-mt-20 leaves room for the Navbar. */}
              <div className="scroll-mt-20 lg:col-span-7 flex flex-col gap-space-lg" id="request-session">
                <div className="bg-surface-container-lowest rounded-xl shadow-md p-space-md md:p-space-lg lg:p-space-xl flex flex-col gap-space-lg">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs pb-space-xs">
                    <div>
                      <div className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-primary text-[24px]">event_available</span>
                        <h2 className="font-headline-sm text-headline-sm text-primary">Request a Peer Tutoring Session</h2>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">Connecting {user.fullName} ({user.gradeLabel || user.grade}) with {tutor.name} ({formattedGrade})</p>
                    </div>
                    <div className="flex items-center gap-1.5 bg-primary-fixed/50 text-on-primary-fixed-variant px-space-sm py-1 rounded-full font-label-md text-label-md self-start sm:self-auto">
                      <span className="material-symbols-outlined text-[14px]">schedule</span>
                      <span className="">1 Hour Session</span>
                    </div>
                  </div>
                  <form className="flex flex-col gap-space-md" id="tutoring-request-form" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between" htmlFor="subject-select">
                        <span className="">Select Subject</span>
                        <span className="text-primary font-label-md text-label-md">Select a subject this tutor offers</span>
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
                      <input className="w-full h-12 bg-surface-container-lowest text-on-surface font-body-md text-body-md rounded-xl px-space-md shadow-sm focus:outline-none placeholder:text-on-surface-variant focus:bg-surface-container-low transition-colors" id="topic-input" placeholder="e.g., Factoring quadratic trinomials and word problems" type="text" value={topic} onChange={(event) => setTopic(event.target.value)} />
                      <div className="flex items-center gap-1.5 font-label-md text-label-md text-on-surface-variant bg-surface-container-low p-space-xs rounded-lg mt-0.5">
                        <span className="material-symbols-outlined text-[16px] text-tertiary-container shrink-0">tips_and_updates</span>
                        <span className="">
                          Tell {tutor.firstName || tutor.name.split(' ')[0]} what you want to focus on so they can prepare.
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between" htmlFor="venue-select">
                        <span className="">Campus Safe Study Venue</span>
                        <span className="text-tertiary-container font-label-md text-label-md flex items-center gap-1">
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
                      <div className="bg-surface-container-low p-space-sm sm:p-space-md rounded-xl flex flex-col gap-space-sm shadow-sm">
                        <div className="flex items-center justify-between font-label-md text-label-md text-primary font-semibold">
                          <span>{monthLabel}</span>
                          <div className="flex items-center gap-1">
                            <button aria-label="Previous month" className="w-11 h-11 rounded-lg flex items-center justify-center hover:bg-surface-container transition-colors text-on-surface-variant" type="button">
                              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                            </button>
                            <button aria-label="Next month" className="w-11 h-11 rounded-lg flex items-center justify-center hover:bg-surface-container transition-colors text-on-surface-variant" type="button">
                              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-7 gap-1 text-center font-label-md text-label-md text-on-surface-variant">
                          {/* Weekday letters */}
                          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((letter, index) => (
                            <span key={index} className={index === 2 || index === 4 ? 'py-1 font-semibold text-primary' : 'py-1'}>{letter}</span>
                          ))}
                          {/* Day buttons. Weekends and past days can't be picked, so they are crossed out. */}
                          {calendarDays.map((item) =>
                            item.isWeekend || item.isPast || !item.tutorAvailable ? (
                              <span key={item.date} className="min-h-[44px] flex items-center justify-center text-on-surface-variant">{item.day}</span>
                            ) : (
                              <button key={item.date} className={dayClass(item)} type="button" onClick={() => setSelectedDate(item.date)}>
                                {item.day}
                                {item.date === selectedDate && <span className="w-1.5 h-1.5 rounded-full bg-secondary-container absolute bottom-1 left-1/2 -translate-x-1/2"></span>}
                              </button>
                            )
                          )}
                        </div>
                        <div className="flex items-center justify-between font-label-md text-label-md pt-space-xs text-on-surface-variant">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span>
                            <span className="font-semibold text-primary">{selectedDateLabel || 'No available dates selected'}</span>
                          </div>
                          <span className="text-tertiary-container font-medium flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-tertiary-container"></span>
                            {' '}Tutor Available
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <span className="font-label-md text-label-md text-on-surface font-semibold">Available Time Slots{chosenDay ? ` (${chosenDay.weekdayName}, ${monthLabel})` : ''}</span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm" role="radiogroup">
                        {timeSlots.length === 0 && <p className="sm:col-span-3 text-on-surface-variant">No times are available on this date.</p>}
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
                              <span className={`font-label-md text-label-md mt-0.5 ${isChosen ? 'font-medium text-primary' : 'text-on-surface-variant'}`}>{slot.note}</span>
                              {isChosen && <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2 right-2"></span>}
                            </label>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between" htmlFor="learning-goal">
                        <span>Notes & Target Goal for {tutor.name}</span>
                        <span className="font-label-md text-label-md text-on-surface-variant">Optional but recommended</span>
                      </label>
                      <textarea className="w-full bg-surface-container-lowest text-on-surface font-body-md text-body-md rounded-xl p-space-md shadow-sm focus:outline-none placeholder:text-on-surface-variant focus:bg-surface-container-low transition-colors resize-none" id="learning-goal" rows="3" placeholder="e.g. I have a quiz this Friday on quadratic formulas and I get confused with the signs (+ and -)." value={notes} onChange={(event) => setNotes(event.target.value)} />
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
                    {(requestError || (loadError && tutor)) && (
                      <p className="rounded-xl bg-error-container p-space-sm text-on-error-container" role="alert">
                        {requestError || loadError}
                      </p>
                    )}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm pt-space-xs">
                      <button className="flex-1 min-h-[48px] bg-primary-container text-on-primary hover:bg-primary rounded-xl px-space-lg py-space-sm font-title-sm text-title-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-space-xs active:scale-[0.99] disabled:opacity-60" type="submit" disabled={isSubmitting || !timeSlot}>
                        <span className="material-symbols-outlined text-[20px]">send</span>
                        <span>{isSubmitting ? 'Sending request…' : 'Send Tutoring Request'}</span>
                      </button>
                      <button
                        className={`min-h-[48px] rounded-xl px-space-lg py-space-sm font-title-sm text-title-sm font-semibold transition-colors flex items-center justify-center gap-space-xs ${isFavorite ? 'bg-secondary-fixed text-on-secondary-fixed-variant' : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'}`}
                        id="fav-btn"
                        onClick={toggleFavorite}
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>{isFavorite ? 'bookmark_added' : 'bookmark_add'}</span>
                        <span>{isFavorite ? 'Saved to Favorites' : 'Save to Favorites'}</span>
                      </button>
                    </div>
                    <div className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant justify-center text-center pt-space-xs">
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
          {/* Success pop-up after sending the request.
              On phones, "pb-36" leaves space below it so the Toast doesn't cover its buttons. */}
          {showConfirmation && (
          <div className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-gutter-mobile pb-36 md:p-gutter" id="confirmation-modal">
            <div className="bg-surface-container-lowest max-w-lg w-full rounded-xl shadow-xl p-space-md md:p-space-xl flex flex-col gap-space-sm md:gap-space-md relative overflow-hidden">
              <div className="w-16 h-16 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center mx-auto shadow-sm">
                <span className="material-symbols-outlined text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              </div>
              <div className="text-center flex flex-col gap-space-xs">
                <h3 className="font-headline-sm text-headline-sm text-primary">Session Request Sent!</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Your request for{' '}
                  <strong className="text-on-surface">{chosenSubject.label}</strong>
                  {' '}has been submitted to{' '}
                  <strong className="text-on-surface">{tutor.name}</strong>
                  .
                </p>
              </div>
              <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-xs font-body-sm text-body-sm">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Scheduled Time:</span>
                  <span className="font-semibold text-on-surface">{chosenDay.shortName}, {selectedDateLabel} • {timeSlot}</span>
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
              {/* "state" sends extra information to the next page. Here, it says which tab to open. */}
              <div className="flex gap-space-sm pt-space-xs">
                <Link className="flex-1 min-h-[44px] bg-primary-container text-on-primary hover:bg-primary rounded-xl px-space-md py-space-sm font-label-md text-label-md font-semibold text-center flex items-center justify-center transition-colors" state={{ tab: 'pending' }} to="/my-sessions">View in My Sessions</Link>
                <button className="min-h-[44px] bg-surface-container hover:bg-surface-container-high text-on-surface rounded-xl px-space-md py-space-sm font-label-md text-label-md font-semibold transition-colors" onClick={() => setShowConfirmation(false)} type="button">Close</button>
              </div>
            </div>
          </div>
          )}
        </div>
      </main>
      <footer className="w-full bg-surface-container-low mt-margin">
        <div className="max-w-[1200px] mx-auto px-gutter-mobile md:px-gutter py-space-xl flex flex-col md:flex-row items-center justify-between gap-space-lg text-center md:text-left">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center justify-center md:justify-start gap-space-sm">
              <img alt="PeerLink Logo" className="h-8 w-auto object-contain" src={logoIcon} />
              <span className="font-title-sm text-title-sm text-primary font-bold">USPF PeerLink</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              University of Southern Philippines Foundation • Basic Education Department (JHS & SHS) • Free Peer Academic Assistance Program
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-space-md font-label-md text-label-md text-on-surface-variant">
            <span className="bg-surface-container px-space-md py-space-xs rounded-full text-on-surface">Republic Act 10173 Verified</span>
            <span className="">Cebu City Campus</span>
            <span className="">Peer-to-Peer Academic Assistance</span>
          </div>
        </div>
      </footer>
      {/* Pop-up message after sending a request or saving a favorite */}
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />

      {/* Shared tab bar, phones only (see components/BottomNav.jsx) */}
      <BottomNav role="tutee" />
    </div>
  );
}
