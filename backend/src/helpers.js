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

// ===== 2. Checking input =====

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
export function initials(fullName) {
  const words = fullName.trim().split(/\s+/);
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

// The first free hour of each day, for the chips on the Find Tutors cards,
// e.g. ['Mon 3:00 - 4:00 PM', 'Tue 3:00 - 4:00 PM']
export function openSlots(schedule, howMany) {
  const slots = [];
  WEEK_DAYS.forEach((dayName, dayIndex) => {
    const freeTimes = freeTimesOnDay(schedule, dayIndex);
    if (freeTimes.length > 0) {
      slots.push(dayName.slice(0, 3) + ' ' + freeTimes[0]);
    }
  });
  return slots.slice(0, howMany);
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
    openSlots: openSlots(schedule, 2),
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
    // Colored tag at the top of the card (`colors` are Tailwind classes for the existing card)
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
    rating: row.rating,
    // The tutee can leave stars once an accepted session's date has arrived
    canRate: row.status === 'accepted' && row.rating === null && row.session_date <= todayInManila(),
  };
}
