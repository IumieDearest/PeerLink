// routes/coordinator.js
// ---------------------------------------------------------------
// The Coordinator Portal. Faculty coordinators only.
//
//   GET   /api/coordinator/applications?status=pending   tutor applications queue
//   PATCH /api/coordinator/applications/:id              approve or reject one
//   GET   /api/coordinator/sessions?status=              all session requests (monitoring table)
//   GET   /api/coordinator/stats                         numbers for the dashboard cards and chart
// ---------------------------------------------------------------
import express from 'express';
import { supabase } from '../supabaseClient.js';
import { requireLogin, requireCoordinator } from '../middleware/auth.js';
import { isUuid, cleanText, initials, gradeLabel, timeAgo, formatDateLabel, emptySchedule } from '../helpers.js';

const router = express.Router();

// Every route in this file needs a logged-in coordinator.
// router.use() runs these two checks before each route below.
router.use(requireLogin, requireCoordinator);

// ---------------------------------------------------------------
// GET /api/coordinator/applications?status=pending
// status can be 'pending' (the default), 'approved' or 'rejected'.
// Oldest first, so applications are reviewed in the order they came in.
// The LRN is included because coordinators are allowed to see it.
// ---------------------------------------------------------------
router.get('/applications', async (req, res) => {
  const status = req.query.status || 'pending';

  const { data: rows, error } = await supabase
    .from('tutor_profiles')
    .select('*, profile:profiles(full_name, email, grade, strand, lrn, photo_url, guardian_consent)')
    .eq('status', status)
    .order('created_at', { ascending: true });
  if (error) throw error;

  const applications = rows.map((row) => ({
    id: row.id,
    name: row.profile.full_name,
    initials: initials(row.profile.full_name),
    email: row.profile.email,
    photo: row.profile.photo_url,
    grade: row.profile.grade,
    gradeLabel: gradeLabel(row.profile.grade),
    strand: row.profile.strand,
    lrn: row.profile.lrn,
    guardianConsent: row.profile.guardian_consent,
    gwa: Number(row.gwa),
    topics: row.topics,
    bio: row.bio,
    reason: row.application_reason,
    status: row.status,
    submittedAgo: timeAgo(row.created_at),
    reviewNote: row.review_note,
  }));

  res.json(applications);
});

// ---------------------------------------------------------------
// PATCH /api/coordinator/applications/:id
// Body: { status: 'approved' }
//       { status: 'rejected', note: 'Please raise your Math grade to 90% first.' }
// ---------------------------------------------------------------
router.patch('/applications/:id', async (req, res) => {
  const newStatus = req.body.status;
  const note = cleanText(req.body.note);

  if (newStatus !== 'approved' && newStatus !== 'rejected') {
    return res.status(400).json({ error: 'Status must be "approved" or "rejected".' });
  }
  // "Decline with Constructive Feedback": a rejection needs a reason
  if (newStatus === 'rejected' && note === '') {
    return res.status(400).json({ error: 'Please add feedback so the student knows how to improve.' });
  }
  if (!isUuid(req.params.id)) {
    return res.status(404).json({ error: 'Application not found.' });
  }

  // Load the application and the student's current role
  const { data: application, error: findError } = await supabase
    .from('tutor_profiles')
    .select('status, weekly_schedule, profile:profiles(role)')
    .eq('id', req.params.id)
    .maybeSingle();
  if (findError) throw findError;
  if (!application) {
    return res.status(404).json({ error: 'Application not found.' });
  }
  if (application.status !== 'pending') {
    return res.status(409).json({ error: `This application was already ${application.status}.` });
  }

  // Save the decision
  const changes = {
    status: newStatus,
    review_note: note === '' ? null : note,
    reviewed_at: new Date().toISOString(),
  };
  // A new tutor gets an empty availability grid to fill in
  if (newStatus === 'approved' && !application.weekly_schedule) {
    changes.weekly_schedule = emptySchedule();
  }
  const { error: updateError } = await supabase.from('tutor_profiles').update(changes).eq('id', req.params.id);
  if (updateError) throw updateError;

  // A student who signed up as "tutee" and is now approved can do both
  if (newStatus === 'approved' && application.profile.role === 'tutee') {
    const { error: roleError } = await supabase.from('profiles').update({ role: 'both' }).eq('id', req.params.id);
    if (roleError) throw roleError;
  }

  res.json({ message: newStatus === 'approved' ? 'Tutor approved!' : 'Application declined.', status: newStatus });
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
    rating: row.rating,
  }));

  res.json(sessions);
});

// ---------------------------------------------------------------
// GET /api/coordinator/stats
// Returns: {
//   pendingApplications: 3,
//   activeTutors: 12,
//   totalSessions: 40,
//   sessionsByStatus: { pending: 5, accepted: 30, ... },
//   subjectDemand: { 'Grade 9 Mathematics': 12, ... },   (for the "Subject Volume Demand" chart)
//   averageRating: 4.8
// }
// ---------------------------------------------------------------
router.get('/stats', async (req, res) => {
  // { count: 'exact', head: true } asks Supabase for just the NUMBER of rows, not the rows
  const { count: pendingApplications, error: pendingError } = await supabase
    .from('tutor_profiles')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'pending');
  if (pendingError) throw pendingError;

  const { count: activeTutors, error: tutorsError } = await supabase
    .from('tutor_profiles')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'approved');
  if (tutorsError) throw tutorsError;

  // For the rest we load a few columns of every session and count them here.
  // (Fine for one school. A very big system would count inside the database.)
  const { data: sessions, error: sessionsError } = await supabase.from('session_requests').select('subject, status, rating');
  if (sessionsError) throw sessionsError;

  const sessionsByStatus = { pending: 0, accepted: 0, rescheduled: 0, declined: 0, canceled: 0 };
  const subjectDemand = {};
  let ratingSum = 0;
  let ratingCount = 0;

  for (const session of sessions) {
    sessionsByStatus[session.status] += 1;
    subjectDemand[session.subject] = (subjectDemand[session.subject] || 0) + 1;
    if (session.rating !== null) {
      ratingSum += session.rating;
      ratingCount += 1;
    }
  }

  res.json({
    pendingApplications: pendingApplications,
    activeTutors: activeTutors,
    totalSessions: sessions.length,
    sessionsByStatus: sessionsByStatus,
    subjectDemand: subjectDemand,
    averageRating: ratingCount > 0 ? Math.round((ratingSum / ratingCount) * 10) / 10 : 0,
  });
});

export default router;
