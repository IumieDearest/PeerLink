// routes/tutors.js
// ---------------------------------------------------------------
// Finding tutors, their availability, and a tutor's incoming requests.
//
//   GET /api/tutors?search=&grade=&sort=    (FindTutorsPage)
//   GET /api/tutors/:id                     (TutorProfilePage)
//   GET /api/tutors/:id/availability        (TutorProfilePage, TutorDashboardPage)
//   PUT /api/tutors/:id/availability        (TutorDashboardPage - the tutor only)
//   GET /api/tutors/:id/requests?status=    (TutorDashboardPage - the tutor or a coordinator)
//   GET /api/tutors/:id/stats               (TutorDashboardPage - the tutor or a coordinator)
//
// Every route needs a logged-in user: student names and photos are
// personal data (RA 10173), so they are not shown to the public.
// ---------------------------------------------------------------
import express from 'express';
import { supabase } from '../supabaseClient.js';
import { requireLogin } from '../middleware/auth.js';
import {
  GRADES,
  WEEK_DAYS,
  gradeNumber,
  isUuid,
  emptySchedule,
  cleanSchedule,
  availableDays,
  soonestFree,
  soonestFirst,
  todayInManila,
  formatTutor,
  formatIncomingRequest,
} from '../helpers.js';

const router = express.Router();

// Every tutoring session is 1 hour long
const HOURS_PER_SESSION = 1;
// How many hours a tutor needs to get service credits
const HOURS_NEEDED = 30;

// The columns we load for a tutor: everything from tutor_profiles, plus a few
// columns from the matching profiles row (it arrives as `profile`).
const TUTOR_COLUMNS = '*, profile:profiles(full_name, grade, strand, photo_url)';

// Adds up the star ratings each tutor has received.
// Returns an object like { 'tutor-id': { sum: 14, count: 3 } }
async function getRatingTotals(tutorIds) {
  if (tutorIds.length === 0) return {};

  const { data, error } = await supabase
    .from('session_requests')
    .select('tutor_id, rating')
    .in('tutor_id', tutorIds)
    .not('rating', 'is', null);
  if (error) throw error;

  const totals = {};
  for (const row of data) {
    if (!totals[row.tutor_id]) {
      totals[row.tutor_id] = { sum: 0, count: 0 };
    }
    totals[row.tutor_id].sum += row.rating;
    totals[row.tutor_id].count += 1;
  }
  return totals;
}

// ---------------------------------------------------------------
// GET /api/tutors?search=algebra&grade=Grade 9
// Approved tutors only. Returns a list shaped like `tutors` in sampleData.js.
//   search: matches the tutor's name, subjects, lessons or bio
//   grade:  the tutee's grade. Shows tutors in that grade or higher
//           (peer tutors help classmates or younger students).
//   sort:   'soonest' puts the tutors with the earliest free hour first.
//           Anything else (or nothing) puts the best rated tutors first.
// ---------------------------------------------------------------
router.get('/', requireLogin, async (req, res) => {
  const { data: rows, error } = await supabase
    .from('tutor_profiles')
    .select(TUTOR_COLUMNS)
    .eq('status', 'approved');
  if (error) throw error;

  // Sort by the earliest free hour. We do it here because it needs the whole weekly
  // grid, which is not included in the finished tutor cards below.
  // (The filters below keep this order.)
  if (req.query.sort === 'soonest') {
    rows.sort((a, b) => soonestFree(a.weekly_schedule) - soonestFree(b.weekly_schedule));
  }

  const ratingTotals = await getRatingTotals(rows.map((row) => row.id));
  let tutors = rows.map((row) => formatTutor(row, ratingTotals[row.id]));

  // Search box
  const search = String(req.query.search || '').trim().toLowerCase();
  if (search !== '') {
    tutors = tutors.filter((tutor) => {
      const words = (tutor.name + ' ' + tutor.topics.join(' ') + ' ' + tutor.lessons.join(' ') + ' ' + tutor.bio).toLowerCase();
      return words.includes(search);
    });
  }

  // Grade buttons ('All Grades' or anything unknown means: don't filter)
  const grade = req.query.grade;
  if (GRADES.includes(grade)) {
    tutors = tutors.filter((tutor) => gradeNumber(tutor.grade) >= gradeNumber(grade));
  }

  // A tutor looking for help shouldn't see their own card
  tutors = tutors.filter((tutor) => tutor.id !== req.user.id);

  // Best rated first (unless they are already sorted by 'soonest')
  if (req.query.sort !== 'soonest') {
    tutors.sort((a, b) => b.rating - a.rating);
  }

  res.json(tutors);
});

// ---------------------------------------------------------------
// GET /api/tutors/:id
// One approved tutor (same fields as a card in the list above).
// ---------------------------------------------------------------
router.get('/:id', requireLogin, async (req, res) => {
  if (!isUuid(req.params.id)) {
    return res.status(404).json({ error: 'Tutor not found.' });
  }

  const { data: row, error } = await supabase
    .from('tutor_profiles')
    .select(TUTOR_COLUMNS)
    .eq('id', req.params.id)
    .eq('status', 'approved')
    .maybeSingle();
  if (error) throw error;
  if (!row) {
    return res.status(404).json({ error: 'Tutor not found.' });
  }

  const ratingTotals = await getRatingTotals([row.id]);
  res.json(formatTutor(row, ratingTotals[row.id]));
});

// ---------------------------------------------------------------
// GET /api/tutors/:id/availability
// Returns: { weekDays, schedule, availableDays }
//   schedule is the grid used by the Tutor Dashboard (see helpers.js)
//   availableDays (e.g. ['Wednesday', 'Friday']) is handy for the
//   calendar on the Tutor Profile page.
// ---------------------------------------------------------------
router.get('/:id/availability', requireLogin, async (req, res) => {
  if (!isUuid(req.params.id)) {
    return res.status(404).json({ error: 'Tutor not found.' });
  }

  const { data: row, error } = await supabase
    .from('tutor_profiles')
    .select('status, weekly_schedule')
    .eq('id', req.params.id)
    .maybeSingle();
  if (error) throw error;

  // Others can only see APPROVED tutors. A tutor can always see their own grid.
  const isOwnGrid = req.params.id === req.user.id;
  if (!row || (row.status !== 'approved' && !isOwnGrid)) {
    return res.status(404).json({ error: 'Tutor not found.' });
  }

  const schedule = row.weekly_schedule || emptySchedule();
  res.json({ weekDays: WEEK_DAYS, schedule: schedule, availableDays: availableDays(schedule) });
});

// ---------------------------------------------------------------
// PUT /api/tutors/:id/availability
// Body: { schedule: [ ...the whole grid... ] }
// Only the tutor can change their own grid.
// ---------------------------------------------------------------
router.put('/:id/availability', requireLogin, async (req, res) => {
  if (req.params.id !== req.user.id) {
    return res.status(403).json({ error: 'You can only change your own availability.' });
  }

  const schedule = cleanSchedule(req.body.schedule);
  if (!schedule) {
    return res.status(400).json({ error: 'The schedule must be a list of rows, each with a time and 5 day cells.' });
  }

  const { data, error } = await supabase
    .from('tutor_profiles')
    .update({ weekly_schedule: schedule })
    .eq('id', req.user.id)
    .select('id');
  if (error) throw error;

  // No row was updated -> this student has not applied to be a tutor
  if (data.length === 0) {
    return res.status(404).json({ error: 'Please send a tutor application first.' });
  }

  res.json({ message: 'Availability saved.', schedule: schedule, availableDays: availableDays(schedule) });
});

// ---------------------------------------------------------------
// GET /api/tutors/:id/requests?status=pending
// The session requests sent to this tutor, newest first.
// Leave out ?status to get all of them.
//
// For the "Coming up" card, use ?status=accepted&upcoming=true
//   upcoming=true leaves out sessions before today and puts the soonest session first.
//
// Only the tutor (or a coordinator) can see them.
// ---------------------------------------------------------------
router.get('/:id/requests', requireLogin, async (req, res) => {
  if (req.params.id !== req.user.id && req.user.role !== 'coordinator') {
    return res.status(403).json({ error: 'You can only see your own requests.' });
  }
  if (!isUuid(req.params.id)) {
    return res.status(404).json({ error: 'Tutor not found.' });
  }
  const onlyUpcoming = req.query.upcoming === 'true';

  // Load the requests, plus the tutee's details (arrives as `tutee`).
  // "profiles!session_requests_tutee_id_fkey" means: follow the tutee_id link
  // to profiles (session_requests has two links to profiles, so we name the one we want).
  let query = supabase
    .from('session_requests')
    .select('*, tutee:profiles!session_requests_tutee_id_fkey(full_name, grade, strand, photo_url)')
    .eq('tutor_id', req.params.id)
    .order('created_at', { ascending: false });
  if (req.query.status) {
    query = query.eq('status', req.query.status);
  }
  if (onlyUpcoming) {
    query = query.gte('session_date', todayInManila()); // gte = greater than or equal to (today or later)
  }
  const { data: rows, error } = await query;
  if (error) throw error;

  if (onlyUpcoming) {
    rows.sort(soonestFirst);
  }

  // The tutor's grid is used to suggest other free times when rescheduling
  const { data: tutorRow, error: tutorError } = await supabase
    .from('tutor_profiles')
    .select('weekly_schedule')
    .eq('id', req.params.id)
    .maybeSingle();
  if (tutorError) throw tutorError;
  const schedule = (tutorRow && tutorRow.weekly_schedule) || emptySchedule();

  res.json(rows.map((row) => formatIncomingRequest(row, schedule)));
});

// ---------------------------------------------------------------
// GET /api/tutors/:id/stats
// The numbers for the "Service hours" and rating cards.
// Returns: { hoursDone: 12, hoursNeeded: 30, rating: 4.9, tuteeCount: 8 }
// (the same fields as `tutorStats` in sampleData.js)
//   hoursDone:  1 hour for every accepted session from before today
//   tuteeCount: how many different students gave a rating
// Only the tutor (or a coordinator) can see them.
// ---------------------------------------------------------------
router.get('/:id/stats', requireLogin, async (req, res) => {
  if (req.params.id !== req.user.id && req.user.role !== 'coordinator') {
    return res.status(403).json({ error: 'You can only see your own stats.' });
  }
  if (!isUuid(req.params.id)) {
    return res.status(404).json({ error: 'Tutor not found.' });
  }

  const { data: sessions, error } = await supabase
    .from('session_requests')
    .select('tutee_id, session_date, rating')
    .eq('tutor_id', req.params.id)
    .eq('status', 'accepted');
  if (error) throw error;

  const today = todayInManila();
  let finishedSessions = 0;
  let ratingSum = 0;
  let ratingCount = 0;
  const tuteeIds = new Set(); // a Set never keeps the same value twice, so each student is counted once

  for (const session of sessions) {
    if (session.session_date < today) {
      finishedSessions += 1;
    }
    if (session.rating !== null) {
      ratingSum += session.rating;
      ratingCount += 1;
      tuteeIds.add(session.tutee_id);
    }
  }

  res.json({
    hoursDone: finishedSessions * HOURS_PER_SESSION,
    hoursNeeded: HOURS_NEEDED,
    rating: ratingCount > 0 ? Math.round((ratingSum / ratingCount) * 10) / 10 : 0,
    tuteeCount: tuteeIds.size,
  });
});

export default router;
