// helpers.js
// ---------------------------------------------------------------
// Small functions used by more than one route file:
//   1. fixed lists (grades, weekdays)
//   2. checking input
//   3. names and grade labels
//   4. dates
//   5. the weekly availability grid
//   6. "formatters": turn database rows into the exact shape the React
//      pages expect (same field names as frontend/src/data/sampleData.js)
// ---------------------------------------------------------------

// ===== 1. Fixed lists =====

// Grade values the Sign Up page sends (same as gradeOptions in SignUpPage.jsx)
export const GRADES = ['Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11 SHS', 'Grade 12 SHS'];

// Columns of the availability grid
export const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

// Rows of the availability grid (same hours as the Tutor Dashboard)
export const TIME_ROWS = ['12:00 - 1:00 PM', '1:00 - 2:00 PM', '2:00 - 3:00 PM', '3:00 - 4:00 PM', '4:00 - 5:00 PM', '5:00 - 6:00 PM'];

// Quick tags on the Rate a Session page (same as feedbackTags in sampleData.js)
export const FEEDBACK_TAGS = ['Patient', 'Clear explanations', 'On time', 'Helpful examples'];

// What to load for a tutor application: everything from tutor_profiles, plus some
// columns from the student's profiles row (it arrives as `profile`). Use it with formatApplication.
export const APPLICATION_COLUMNS =
  '*, profile:profiles(full_name, email, grade, strand, lrn, photo_url, guardian_consent)';

// ===== 2. Checking input =====

// The password rule (Sign Up, reset password and change password all use it)
export const PASSWORD_RULE = 'Your password needs 8+ characters, 1 uppercase letter and 1 number.';

// True if the password follows the rule above
export function isStrongPassword(password) {
  return password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password);
}

// For checkboxes: keeps only the choices that are really on our list.
// cleanChoices(['Friday', 'Someday', 'Monday'], WEEK_DAYS) -> ['Monday', 'Friday']
// (The result is in the same order as our list, and nothing is repeated.)
export function cleanChoices(chosen, allowedChoices) {
  if (!Array.isArray(chosen)) return [];
  return allowedChoices.filter((choice) => chosen.includes(choice));
}

// Turns a grade like '92.5' into the number 92.5.
// Returns null if it is empty, or not a number from 0 to 100.
export function cleanGrade(value) {
  if (typeof value !== 'number' && cleanText(value) === '') return null;
  const grade = Number(value);
  return grade >= 0 && grade <= 100 ? grade : null;
}

// Returns the text without extra spaces, or '' if the value is not text at all
export function cleanText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

// True for ids like 'c0a8012e-7d3b-4f5e-9a1b-2c3d4e5f6a7b' (Supabase uses these "UUID" ids)
export function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(value));
}

// ===== 3. Names and grades =====

// 'Carlo Reyes' -> 'CR'  (for the avatar circle when there is no photo)
// Titles are skipped, so 'Ms. Elena Fernandez' -> 'EF'
export function initials(fullName) {
  const titles = ['Mr.', 'Ms.', 'Mrs.', 'Dr.'];
  const words = fullName.split(' ').filter((word) => word !== '' && !titles.includes(word));
  if (words.length === 0) return '?';
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toUpperCase();
}

// 'Grade 11 SHS' -> 11
export function gradeNumber(grade) {
  return Number(grade.split(' ')[1]);
}

// Grades 7-10 are Junior High (JHS), grades 11-12 are Senior High (SHS)
export function schoolLevel(grade) {
  return gradeNumber(grade) <= 10 ? 'JHS' : 'SHS';
}

// 'Grade 9' -> 'Grade 9 • JHS'
export function gradeLabel(grade) {
  return 'Grade ' + gradeNumber(grade) + ' • ' + schoolLevel(grade);
}

// ===== 4. Dates =====
// Dates are kept as text like '2026-11-11'. Text in this format can be
// compared directly: '2026-11-10' < '2026-11-11' is true.

// Today's date in the Philippines, e.g. '2026-11-09'.
// (The server might run in another time zone, so we ask for Manila time.
//  The 'en-CA' (Canada) format happens to write dates as YYYY-MM-DD.)
export function todayInManila() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' });
}

// True if text like '2026-11-11' is a real calendar date (so '2026-02-30' is false)
export function isValidDate(dateText) {
  if (typeof dateText !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateText)) return false;
  const date = new Date(dateText + 'T00:00:00Z');
  return !isNaN(date.getTime()) && date.toISOString().slice(0, 10) === dateText;
}

// '2026-11-11' -> 3   (0 = Sunday, 1 = Monday, ... 6 = Saturday)
export function dayOfWeek(dateText) {
  return new Date(dateText + 'T00:00:00Z').getUTCDay();
}

// '2026-11-10' -> 'Tuesday, Nov 10, 2026'
export function formatDateLabel(dateText) {
  return new Date(dateText + 'T00:00:00Z').toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

// How many days ago a timestamp was: 0 = today, 1 = yesterday, ...
// It compares the dates in the Philippines, not the hours.
export function daysAgo(timestamp) {
  const thatDay = new Date(timestamp).toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' }); // e.g. '2026-11-27'
  const milliseconds = new Date(todayInManila()) - new Date(thatDay);
  return Math.round(milliseconds / (24 * 60 * 60 * 1000)); // a day has 24 x 60 x 60 x 1000 milliseconds
}

// The month before a month: '2026-11' -> '2026-10', '2027-01' -> '2026-12'
export function previousMonth(month) {
  const [year, number] = month.split('-').map(Number); // '2026-11' -> [2026, 11]
  if (number === 1) return year - 1 + '-12';
  return year + '-' + String(number - 1).padStart(2, '0'); // padStart turns '9' into '09'
}

// The quarter (3 months) that a date is in: '2026-11-29' -> '2026-Q4'
export function quarterOf(dateText) {
  const [year, month] = dateText.split('-').map(Number);
  return year + '-Q' + Math.ceil(month / 3); // months 1-3 = Q1, 4-6 = Q2, 7-9 = Q3, 10-12 = Q4
}

// When a time slot starts, as a number of minutes after 12:00 PM. We use it for sorting.
// '12:00 - 1:00 PM' -> 0, '3:30 PM - 4:30 PM' -> 210
// (Sessions are only held from 12:00 PM to 6:00 PM, so we don't need to check for AM or PM.)
export function startMinutes(timeSlot) {
  const [hour, minute] = timeSlot.split(' ')[0].split(':').map(Number); // '3:30 PM ...' -> [3, 30]
  const minutes = (hour % 12) * 60 + minute; // 12 % 12 is 0, so 12:00 comes before 1:00
  return minutes || 0; // if the text doesn't start with a time, use 0
}

// For sorting sessions with the soonest first: rows.sort(soonestFirst)
// Sessions on the same date are sorted by their start time.
export function soonestFirst(a, b) {
  if (a.session_date !== b.session_date) return a.session_date < b.session_date ? -1 : 1;
  return startMinutes(a.time_slot) - startMinutes(b.time_slot);
}

// A saved timestamp -> 'just now', '25m ago', '2h ago' or '3d ago'
export function timeAgo(timestamp) {
  const minutes = Math.floor((Date.now() - new Date(timestamp).getTime()) / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return minutes + 'm ago';
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours + 'h ago';
  return Math.floor(hours / 24) + 'd ago';
}

// ===== 5. Weekly availability grid =====
// The grid is a list of rows, one per hour. Each row has 5 cells (Mon to Fri):
//   { time: '3:00 - 4:00 PM', cells: [ { available: true, label: '' }, ...4 more ] }
// It is saved as-is in the tutor_profiles.weekly_schedule column.

// A brand-new tutor starts with every hour switched off
export function emptySchedule() {
  return TIME_ROWS.map((time) => ({
    time: time,
    cells: WEEK_DAYS.map(() => ({ available: false, label: 'Not set' })),
  }));
}

// Makes a grid from the days and times on a tutor's application.
// For example, ['Monday'] and ['3:00 - 4:00 PM'] only switch on Monday at 3 PM.
export function scheduleFromChoices(days, times) {
  return TIME_ROWS.map((time) => ({
    time: time,
    cells: WEEK_DAYS.map((day) => ({
      available: days.includes(day) && times.includes(time),
      label: 'Not set',
    })),
  }));
}

// Checks a grid sent by the React app. Returns a clean copy, or null if it is wrong.
// (We build a fresh copy so only the fields we expect get saved.)
export function cleanSchedule(schedule) {
  if (!Array.isArray(schedule) || schedule.length === 0 || schedule.length > 24) return null;

  const cleanRows = [];
  for (const row of schedule) {
    if (!row || typeof row.time !== 'string' || !Array.isArray(row.cells) || row.cells.length !== WEEK_DAYS.length) {
      return null;
    }
    const cleanCells = [];
    for (const cell of row.cells) {
      if (!cell || typeof cell.available !== 'boolean') return null;
      cleanCells.push({ available: cell.available, label: cleanText(cell.label) });
    }
    cleanRows.push({ time: row.time.trim(), cells: cleanCells });
  }
  return cleanRows;
}

// Free hours on one weekday (dayIndex 0 = Monday ... 4 = Friday),
// e.g. ['3:00 - 4:00 PM', '4:00 - 5:00 PM']
export function freeTimesOnDay(schedule, dayIndex) {
  if (dayIndex < 0 || dayIndex >= WEEK_DAYS.length) return [];
  return schedule.filter((row) => row.cells[dayIndex].available).map((row) => row.time);
}

// Weekdays with at least one free hour, e.g. ['Wednesday', 'Friday']
export function availableDays(schedule) {
  return WEEK_DAYS.filter((dayName, dayIndex) => freeTimesOnDay(schedule, dayIndex).length > 0);
}

// The first free hour of each day in the next 7 days, soonest first.
// It starts from tomorrow, because students can't request a session for today.
// e.g. on a Tuesday: [ { label: 'Wed 3:00 - 4:00 PM', daysAway: 1, startsAt: 180 }, ... ]
// Note: this only looks at the weekly grid, so an hour that is already booked can still be listed.
export function upcomingFreeSlots(schedule) {
  const today = dayOfWeek(todayInManila()); // 0 = Sunday ... 6 = Saturday
  const slots = [];

  for (let daysAway = 1; daysAway <= 7; daysAway++) {
    const weekday = (today + daysAway) % 7; // "% 7" goes back to 0 (Sunday) after 6 (Saturday)
    const dayIndex = weekday - 1; // 0 = Monday ... 4 = Friday (weekends give -1 or 5, which have no free times)
    const freeTimes = freeTimesOnDay(schedule, dayIndex);
    if (freeTimes.length > 0) {
      slots.push({
        label: WEEK_DAYS[dayIndex].slice(0, 3) + ' ' + freeTimes[0],
        daysAway: daysAway,
        startsAt: startMinutes(freeTimes[0]),
      });
    }
  }
  return slots;
}

// How long until the tutor's next free hour, as one number for sorting (smaller = sooner).
// A day has 1440 minutes, so the day always counts more than the time.
// Tutors with no free hours get a very big number, so they go last.
export function soonestFree(schedule) {
  const slots = upcomingFreeSlots(schedule || emptySchedule());
  if (slots.length === 0) return 999999;
  return slots[0].daysAway * 1440 + slots[0].startsAt;
}

// ===== 6. Formatters (database row -> what the React pages expect) =====

// A profiles row -> the logged-in user.
// The LRN is left out on purpose: it is private (RA 10173).
export function formatUser(profile) {
  return {
    id: profile.id,
    fullName: profile.full_name,
    firstName: profile.full_name.split(' ')[0],
    initials: initials(profile.full_name),
    email: profile.email,
    role: profile.role,
    grade: profile.grade,
    gradeLabel: profile.grade ? gradeLabel(profile.grade) : '',
    strand: profile.strand,
    photo: profile.photo_url,
  };
}

// A tutor_profiles row (with the tutor's profiles row attached as row.profile)
// -> one tutor card. Same fields as `tutors` in frontend/src/data/sampleData.js.
// ratingTotals looks like { sum: 14, count: 3 }, or is undefined if nobody rated yet.
export function formatTutor(row, ratingTotals) {
  const totals = ratingTotals || { sum: 0, count: 0 };
  const schedule = row.weekly_schedule || emptySchedule();
  const grade = row.profile.grade;

  return {
    id: row.id,
    name: row.profile.full_name,
    initials: initials(row.profile.full_name),
    grade: grade,
    gradeInfo: 'Grade ' + gradeNumber(grade) + ' ' + schoolLevel(grade) + ' • ' + row.profile.strand, // 'Grade 11 SHS • STEM'
    // Average stars rounded to 1 decimal (0 when nobody has rated yet)
    rating: totals.count > 0 ? Math.round((totals.sum / totals.count) * 10) / 10 : 0,
    reviewCount: totals.count,
    photo: row.profile.photo_url,
    // `colors` are Tailwind classes. They are only here so the existing React card works unchanged.
    specialty: {
      icon: row.specialty_icon || 'school',
      label: row.specialty_label || 'Peer Tutor',
      colors: 'bg-primary-fixed text-primary',
    },
    bio: row.bio || '',
    topics: row.topics,
    lessons: row.lessons || [], // smaller lessons that the search bar can find
    // The next 2 free times. The card shows the first one as "Next free".
    openSlots: upcomingFreeSlots(schedule).slice(0, 2).map((slot) => slot.label),
    availableDays: availableDays(schedule),
  };
}

// A session_requests row (with the tutee's profiles row attached as row.tutee)
// -> one card on the Tutor Dashboard. Same fields as `incomingRequests` in sampleData.js.
// tutorSchedule is the tutor's weekly grid, used to suggest other times on the same day.
export function formatIncomingRequest(row, tutorSchedule) {
  const tutee = row.tutee;
  const dayIndex = dayOfWeek(row.session_date) - 1; // 0 = Monday ... 4 = Friday

  return {
    id: row.id,
    status: row.status,
    studentName: tutee.full_name,
    firstName: tutee.full_name.split(' ')[0],
    initials: initials(tutee.full_name),
    photo: tutee.photo_url,
    urgent: row.is_priority, // true = show the red "Quiz this week" tag
    // An older tag that the new card doesn't show (`colors` are Tailwind classes)
    tag: row.is_priority
      ? { icon: 'bolt', label: 'Upcoming Exam / Priority', colors: 'bg-error-container text-on-error-container font-bold' }
      : { icon: 'menu_book', label: row.subject, colors: 'bg-secondary-fixed text-on-secondary-fixed font-semibold' },
    gradeLabel: gradeLabel(tutee.grade),
    receivedAgo: timeAgo(row.created_at),
    school:
      schoolLevel(tutee.grade) === 'JHS'
        ? 'USPF Junior High School • Section ' + tutee.strand
        : 'USPF Senior High School • ' + tutee.strand,
    subject: row.subject,
    topic: row.topic,
    date: row.session_date,
    dateLabel: formatDateLabel(row.session_date),
    timeLabel: row.time_slot,
    venue: row.venue,
    venueDetail: '',
    note: row.notes || '',
    proposedTime: row.proposed_time,
    declineNote: row.decline_note,
    rating: row.rating,
    feedback: row.feedback,
    // Other free hours the tutor has on that same weekday (for the "Reschedule" box)
    rescheduleDayLabel: WEEK_DAYS[dayIndex] || '',
    rescheduleOptions: freeTimesOnDay(tutorSchedule, dayIndex).filter((time) => time !== row.time_slot),
  };
}

// A session_requests row (with the tutor's profiles row attached as row.tutor)
// -> one item in the tutee's own list of requests.
export function formatMyRequest(row) {
  return {
    id: row.id,
    status: row.status,
    tutorId: row.tutor_id,
    tutorName: row.tutor.full_name,
    tutorInitials: initials(row.tutor.full_name),
    tutorPhoto: row.tutor.photo_url,
    subject: row.subject,
    topic: row.topic,
    date: row.session_date,
    dateLabel: formatDateLabel(row.session_date),
    timeLabel: row.time_slot,
    venue: row.venue,
    note: row.notes || '',
    proposedTime: row.proposed_time,
    declineNote: row.decline_note,
    isPast: row.session_date < todayInManila(), // true = the date is over
    rating: row.rating,
    feedbackTags: row.feedback_tags || [],
    // The tutee can leave stars once an accepted session's date has arrived
    canRate: row.status === 'accepted' && row.rating === null && row.session_date <= todayInManila(),
  };
}

// A tutor_profiles row (loaded with APPLICATION_COLUMNS) -> one tutor application.
// Same fields as `tutorApplications` in sampleData.js, plus the email, photo, grade and LRN.
// Only use this in routes for coordinators, because it includes the LRN (RA 10173).
export function formatApplication(row) {
  // Put each day and time together, e.g. 'Mon 3:00 - 4:00 PM'
  const availableTimes = [];
  for (const day of row.available_days) {
    for (const time of row.available_times) {
      availableTimes.push(day.slice(0, 3) + ' ' + time);
    }
  }

  return {
    id: row.id,
    name: row.profile.full_name,
    initials: initials(row.profile.full_name),
    email: row.profile.email,
    photo: row.profile.photo_url,
    grade: row.profile.grade,
    gradeLabel: gradeLabel(row.profile.grade),
    strand: row.profile.strand,
    lrn: row.profile.lrn,
    daysAgo: daysAgo(row.created_at),
    status: row.status,
    // The 3 things on the checklist
    gwa: Number(row.gwa),
    averageVerified: row.average_verified,
    recommendationReceived: row.recommendation_received,
    parentConsent: row.profile.guardian_consent,
    // What the applicant wants to teach, and when
    subjects: row.subject_grades,
    helpGrades: row.help_grades,
    availableTimes: availableTimes,
    preferredPlace: row.preferred_place,
    reason: row.application_reason,
    teacherName: row.teacher_name,
    teacherComment: row.teacher_comment,
    reviewNote: row.review_note,
  };
}

// Decides the status to show in the coordinator's session table.
// An accepted session is 'scheduled' until its date is over, then it is 'completed'.
export function displayStatus(row) {
  if (row.status === 'accepted') return row.session_date < todayInManila() ? 'completed' : 'scheduled';
  if (row.status === 'canceled') return 'cancelled'; // the pages spell it with two Ls
  if (row.status === 'declined') return 'declined';
  return 'pending'; // pending or rescheduled: someone still needs to answer
}

// ===== 9. Safety reports =====
// The choices on the Safety & Reporting form. Keep this list the same as `categories`
// in frontend/src/pages/SafetyReportingPage.jsx.
export const SAFETY_CATEGORIES = [
  'Harassment or bullying',
  'Asking for money, gifts or favors',
  'Doing graded work for a student',
  'Meeting outside the campus',
  'Sharing private information',
  'Other concern',
];
export const SAFETY_URGENCIES = ['standard', 'immediate'];
export const SAFETY_STATUSES = ['new', 'reviewing', 'resolved'];

// The columns to load for a report, plus the reporter's details (arrives as `reporter`)
export const SAFETY_REPORT_COLUMNS = '*, reporter:profiles!safety_reports_reporter_id_fkey(full_name, grade, strand)';

// Turns a safety_reports row into what the coordinator's page needs.
// Only coordinators ever receive this, so the reporter's name is included
// (a "confidential" report hides the name from peers and tutors, not from the coordinator).
export function formatSafetyReport(row) {
  const reporter = row.reporter;
  return {
    id: row.id,
    reference: 'SR-' + row.id.slice(0, 8).toUpperCase(),
    category: row.category,
    involvedName: row.involved_name || '',
    sessionReference: row.session_reference,
    urgency: row.urgency,
    description: row.description,
    confidential: row.is_confidential,
    status: row.status,
    coordinatorNote: row.coordinator_note || '',
    reporterName: reporter ? reporter.full_name : 'Former user',
    reporterGrade: reporter && reporter.grade ? gradeLabel(reporter.grade) : '',
    receivedAgo: timeAgo(row.created_at),
    daysAgo: daysAgo(row.created_at),
    createdAt: row.created_at,
    reviewedAt: row.reviewed_at,
  };
}