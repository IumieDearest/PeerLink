// routes/tutorApplications.js
// ---------------------------------------------------------------
// Applying to become a peer tutor ("Start Tutor Application" on the
// Become a Tutor page). A coordinator then approves or rejects it
// (see routes/coordinator.js).
//
//   POST /api/tutor-applications        send an application
//   GET  /api/tutor-applications/mine   check my application's status
// ---------------------------------------------------------------
import express from 'express';
import { supabase } from '../supabaseClient.js';
import { requireLogin } from '../middleware/auth.js';
import { cleanText } from '../helpers.js';

const router = express.Router();

// From the eligibility rules on the Become a Tutor page: "Minimum 88% overall GWA".
// (The 90% subject grade is checked by the coordinator with the registrar.)
const MIN_GWA = 88;

// ---------------------------------------------------------------
// POST /api/tutor-applications
// Body: {
//   gwa: 94.5,
//   topics: ['General Mathematics', 'Pre-Calculus'],
//   reason: 'I want to help junior high students ...',   (statement of intent)
//   bio: 'Patient, step-by-step explanations ...',        (shown on the tutor card)
//   specialtyLabel: 'Top Math & Science Peer',            (optional)
//   specialtyIcon: 'psychology'                           (optional, a Material Symbols name)
// }
// ---------------------------------------------------------------
router.post('/', requireLogin, async (req, res) => {
  if (req.user.role === 'coordinator') {
    return res.status(403).json({ error: 'Coordinators cannot apply as tutors.' });
  }

  const gwa = Number(req.body.gwa);
  // Keep only the non-empty subject names
  const topics = Array.isArray(req.body.topics) ? req.body.topics.map(cleanText).filter((topic) => topic !== '') : [];
  const reason = cleanText(req.body.reason);
  const bio = cleanText(req.body.bio);

  // 1. Check the input
  if (req.body.gwa === undefined || req.body.gwa === '' || isNaN(gwa) || gwa < 0 || gwa > 100) {
    return res.status(400).json({ error: 'Please enter your GWA as a number from 0 to 100.' });
  }
  if (gwa < MIN_GWA) {
    return res.status(400).json({ error: `Peer tutors need an overall GWA of at least ${MIN_GWA}%.` });
  }
  if (topics.length === 0) {
    return res.status(400).json({ error: 'Please list at least one subject you can tutor.' });
  }
  if (reason === '') {
    return res.status(400).json({ error: 'Please tell us why you want to be a peer tutor.' });
  }

  // 2. Did this student apply before?
  const { data: existing, error: existingError } = await supabase
    .from('tutor_profiles')
    .select('status')
    .eq('id', req.user.id)
    .maybeSingle();
  if (existingError) throw existingError;
  if (existing && existing.status === 'approved') {
    return res.status(409).json({ error: 'You are already an approved tutor.' });
  }
  if (existing && existing.status === 'pending') {
    return res.status(409).json({ error: 'Your application is already waiting for a coordinator.' });
  }

  // 3. Save it. "upsert" adds a new row, or replaces an old rejected one.
  const { error } = await supabase.from('tutor_profiles').upsert({
    id: req.user.id,
    status: 'pending',
    gwa: gwa,
    topics: topics,
    application_reason: reason,
    bio: bio === '' ? null : bio,
    specialty_label: cleanText(req.body.specialtyLabel) || null,
    specialty_icon: cleanText(req.body.specialtyIcon) || null,
    review_note: null,
    reviewed_at: null,
    created_at: new Date().toISOString(),
  });
  if (error) throw error;

  res.status(201).json({ message: 'Application sent! A faculty coordinator will review it within 48 hours.' });
});

// ---------------------------------------------------------------
// GET /api/tutor-applications/mine
// Returns: { status: 'none' | 'pending' | 'approved' | 'rejected', reviewNote }
// ---------------------------------------------------------------
router.get('/mine', requireLogin, async (req, res) => {
  const { data, error } = await supabase
    .from('tutor_profiles')
    .select('status, review_note, created_at, reviewed_at')
    .eq('id', req.user.id)
    .maybeSingle();
  if (error) throw error;

  if (!data) {
    return res.json({ status: 'none', reviewNote: null });
  }
  res.json({
    status: data.status,
    reviewNote: data.review_note,
    submittedAt: data.created_at,
    reviewedAt: data.reviewed_at,
  });
});

export default router;
