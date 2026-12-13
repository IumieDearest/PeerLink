// routes/coordinator.js
// ---------------------------------------------------------------
// The coordinator's Overview page. Faculty coordinators only.
//
//   GET /api/coordinator/applications?status=pending   the list of tutor applications
//   GET /api/coordinator/sessions?status=              the list of sessions
//   GET /api/coordinator/stats                         the numbers for the cards and bars
//   GET /api/coordinator/safety-reports?status=        the confidential safety reports
//   PATCH /api/coordinator/safety-reports/:id          change a report's status or add a note
//
// To read or decide on ONE application, see routes/tutorApplications.js.
// ---------------------------------------------------------------
import express from 'express';
import { supabase } from '../supabaseClient.js';
import { requireLogin, requireCoordinator } from '../middleware/auth.js';
import {
  SAFETY_REPORT_COLUMNS,
  SAFETY_STATUSES,
  APPLICATION_COLUMNS,
  cleanText,
  formatSafetyReport,
  isUuid,
  displayStatus,
  formatApplication,
  formatDateLabel,
  previousMonth,
  quarterOf,
  schoolLevel,
  todayInManila,
} from '../helpers.js';

const router = express.Router();

// Every route in this file needs a logged-in coordinator.
// router.use() runs these two checks before each route below.
router.use(requireLogin, requireCoordinator);

// ---------------------------------------------------------------
// GET /api/coordinator/applications?status=pending
// status can be 'pending' (the default), 'approved', 'waiting', 'declined',
// or 'all' for every application.
// Oldest first, so applications are reviewed in the order they came in.
// Same fields as `tutorApplications` in sampleData.js, plus the email, photo, grade and LRN.
// ---------------------------------------------------------------
router.get('/applications', async (req, res) => {
  const status = req.query.status || 'pending';

  let query = supabase
    .from('tutor_profiles')
    .select(APPLICATION_COLUMNS)
    .order('created_at', { ascending: true });
  if (status !== 'all') {
    query = query.eq('status', status);
  }
  const { data: rows, error } = await query;
  if (error) throw error;

  res.json(rows.map(formatApplication));
});

// ---------------------------------------------------------------
// GET /api/coordinator/sessions?status=accepted
// The latest 100 session requests (newest date first), with both students' names.
// ---------------------------------------------------------------
router.get('/sessions', async (req, res) => {
  // session_requests has two links to profiles (tutee_id and tutor_id),
  // so we name which link to follow for each person.
  let query = supabase
    .from('session_requests')
    .select(
      '*, tutee:profiles!session_requests_tutee_id_fkey(full_name, grade), tutor:profiles!session_requests_tutor_id_fkey(full_name, grade, strand)'
    )
    .order('session_date', { ascending: false })
    .limit(100);
  if (req.query.status) {
    query = query.eq('status', req.query.status);
  }
  const { data: rows, error } = await query;
  if (error) throw error;

  const sessions = rows.map((row) => ({
    id: row.id,
    tuteeName: row.tutee.full_name,
    tuteeGrade: row.tutee.grade,
    tutorName: row.tutor.full_name,
    tutorGrade: row.tutor.grade + ' ' + row.tutor.strand,
    subject: row.subject,
    topic: row.topic,
    date: row.session_date,
    dateLabel: formatDateLabel(row.session_date),
    timeLabel: row.time_slot,
    venue: row.venue,
    status: row.status,
    displayStatus: displayStatus(row), // 'scheduled', 'completed', 'cancelled', 'pending' or 'declined'
    rating: row.rating,
  }));

  res.json(sessions);
});

// ---------------------------------------------------------------
// GET /api/coordinator/stats
// Returns the same fields as `programStats` in sampleData.js:
//   activeTutors, shsTutors, jhsTutors
//   sessionsThisQuarter    accepted sessions in this quarter (3 months)
//   sessionChange          percent more (or fewer, if negative) accepted sessions than last month
//   averageRating, reviewCount
//   topSubject, topSubjectPercent
// plus:
//   subjectDemand          the 5 most requested subjects (like `subjectDemand` in sampleData.js,
//                          with a `count` too): [ { subject, count, percent }, ... ]
//   pendingApplications, totalSessions, sessionsByStatus
// ---------------------------------------------------------------
router.get('/stats', async (req, res) => {
  // 1. Applications waiting for a review.
  //    { count: 'exact', head: true } asks Supabase for just the NUMBER of rows, not the rows.
  const { count: pendingApplications, error: pendingError } = await supabase
    .from('tutor_profiles')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'pending');
  if (pendingError) throw pendingError;

  // 2. Active tutors. We load their grades to count how many are in JHS and SHS.
  const { data: tutors, error: tutorsError } = await supabase
    .from('tutor_profiles')
    .select('id, profile:profiles(grade)')
    .eq('status', 'approved');
  if (tutorsError) throw tutorsError;
  const shsTutors = tutors.filter((tutor) => schoolLevel(tutor.profile.grade) === 'SHS').length;

  // 3. Sessions. We load a few columns of every session and count them here.
  //    (Fine for one school. A very big system would count inside the database.)
  const { data: sessions, error: sessionsError } = await supabase
    .from('session_requests')
    .select('subject, status, rating, session_date');
  if (sessionsError) throw sessionsError;

  const today = todayInManila(); // e.g. '2026-11-29'
  const thisMonth = today.slice(0, 7); // the first 7 letters, e.g. '2026-11'
  const lastMonth = previousMonth(thisMonth);

  const sessionsByStatus = { pending: 0, accepted: 0, rescheduled: 0, declined: 0, canceled: 0 };
  const subjectCounts = {}; // e.g. { 'Grade 9 Mathematics': 12, ... }
  let sessionsThisQuarter = 0;
  let sessionsThisMonth = 0;
  let sessionsLastMonth = 0;
  let ratingSum = 0;
  let reviewCount = 0;

  for (const session of sessions) {
    sessionsByStatus[session.status] += 1;
    subjectCounts[session.subject] = (subjectCounts[session.subject] || 0) + 1;

    if (session.status === 'accepted') {
      const month = session.session_date.slice(0, 7);
      if (quarterOf(session.session_date) === quarterOf(today)) sessionsThisQuarter += 1;
      if (month === thisMonth) sessionsThisMonth += 1;
      if (month === lastMonth) sessionsLastMonth += 1;
    }
    if (session.rating !== null) {
      ratingSum += session.rating;
      reviewCount += 1;
    }
  }

  // 4. Compare this month with last month, e.g. 10 last month and 13 now = 30 (percent more).
  //    If last month had none, there is nothing to compare, so it stays 0
  //    (we also can't divide by zero).
  let sessionChange = 0;
  if (sessionsLastMonth > 0) {
    sessionChange = Math.round(((sessionsThisMonth - sessionsLastMonth) / sessionsLastMonth) * 100);
  }

  // 5. The 5 most requested subjects, with the most requested first.
  //    Object.keys gives the subject names.
  const subjectDemand = Object.keys(subjectCounts)
    .map((subject) => ({
      subject: subject,
      count: subjectCounts[subject],
      percent: Math.round((subjectCounts[subject] / sessions.length) * 100),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
  // The first one is the most requested. This is used if there are no sessions yet:
  const topSubject = subjectDemand[0] || { subject: 'None yet', percent: 0 };

  res.json({
    activeTutors: tutors.length,
    shsTutors: shsTutors,
    jhsTutors: tutors.length - shsTutors,
    sessionsThisQuarter: sessionsThisQuarter,
    sessionChange: sessionChange,
    // Rounded to 2 decimals, e.g. 4.88 (0 when nobody has rated yet)
    averageRating: reviewCount > 0 ? Math.round((ratingSum / reviewCount) * 100) / 100 : 0,
    reviewCount: reviewCount,
    topSubject: topSubject.subject,
    topSubjectPercent: topSubject.percent,
    subjectDemand: subjectDemand,
    pendingApplications: pendingApplications,
    totalSessions: sessions.length,
    sessionsByStatus: sessionsByStatus,
  });
});

// ---------------------------------------------------------------
// GET /api/coordinator/safety-reports?status=new
// status can be 'new', 'reviewing', 'resolved' or 'all' (the default).
// Open reports come first, urgent ones at the very top, newest first.
// ---------------------------------------------------------------
router.get('/safety-reports', async (req, res) => {
  const status = req.query.status || 'all';
  if (status !== 'all' && !SAFETY_STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Unknown status.' });
  }

  let query = supabase.from('safety_reports').select(SAFETY_REPORT_COLUMNS).order('created_at', { ascending: false }).limit(200);
  if (status !== 'all') {
    query = query.eq('status', status);
  }
  const { data: rows, error } = await query;
  if (error) throw error;

  // Sorting: not resolved before resolved, then urgent before standard (newest stays first)
  const rank = (row) => (row.status === 'resolved' ? 2 : 0) + (row.urgency === 'immediate' ? 0 : 1);
  rows.sort((a, b) => rank(a) - rank(b));

  res.json(rows.map(formatSafetyReport));
});

// ---------------------------------------------------------------
// PATCH /api/coordinator/safety-reports/:id   Body: { status, note }
// Both are optional, but send at least one.
// ---------------------------------------------------------------
router.patch('/safety-reports/:id', async (req, res) => {
  if (!isUuid(req.params.id)) {
    return res.status(404).json({ error: 'Report not found.' });
  }

  const changes = { reviewed_by: req.user.id, reviewed_at: new Date().toISOString() };
  if (req.body.status !== undefined) {
    if (!SAFETY_STATUSES.includes(req.body.status)) {
      return res.status(400).json({ error: 'Unknown status.' });
    }
    changes.status = req.body.status;
  }
  if (req.body.note !== undefined) {
    const note = cleanText(req.body.note);
    if (note.length > 1000) {
      return res.status(400).json({ error: 'The note is too long (up to 1000 characters).', field: 'note' });
    }
    changes.coordinator_note = note || null;
  }
  if (changes.status === undefined && changes.coordinator_note === undefined) {
    return res.status(400).json({ error: 'Nothing to change.' });
  }

  const { data: row, error } = await supabase
    .from('safety_reports')
    .update(changes)
    .eq('id', req.params.id)
    .select(SAFETY_REPORT_COLUMNS)
    .maybeSingle();
  if (error) throw error;
  if (!row) {
    return res.status(404).json({ error: 'Report not found.' });
  }

  res.json(formatSafetyReport(row));
});

export default router;