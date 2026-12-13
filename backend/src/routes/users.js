// routes/users.js
// ---------------------------------------------------------------
// The logged-in user's own profile (ProfilePage).
//
//   GET /api/users/me           my profile
//   PUT /api/users/me           save my name, grade and section
//   PUT /api/users/me/password  change my password
//
// There is no user id in these addresses on purpose. The login token says who
// the user is, so nobody can open or change another person's profile.
//
// Like Sign Up, the errors have a `field` that says which box is wrong.
// ---------------------------------------------------------------
import express from 'express';
import { supabase, supabaseAuth } from '../supabaseClient.js';
import { requireLogin } from '../middleware/auth.js';
import { getTutorStatus } from '../database.js';
import { GRADES, PASSWORD_RULE, cleanText, isStrongPassword, formatUser } from '../helpers.js';

const router = express.Router();

// The longest name and section we accept. Without a limit, someone could save a huge text.
// The Profile page's text boxes use the same numbers (MAX_NAME_LENGTH, MAX_STRAND_LENGTH).
const MAX_NAME_LENGTH = 100;
const MAX_STRAND_LENGTH = 50;

// ---------------------------------------------------------------
// GET /api/users/me
// Returns the logged-in user's own profile: id, fullName, firstName, initials, email, role,
// grade, gradeLabel, strand, photo and tutorStatus. The LRN is never included (RA 10173).
// (GET /api/auth/me gives the same answer)
// ---------------------------------------------------------------
router.get('/me', requireLogin, async (req, res) => {
  res.json({ ...formatUser(req.user), tutorStatus: await getTutorStatus(req.user.id) });
});

// ---------------------------------------------------------------
// PUT /api/users/me
// Body: { fullName, grade, strand }   (coordinators only need fullName)
// The email, LRN and role can't be changed here, even if they are in the body.
// ---------------------------------------------------------------
router.put('/me', requireLogin, async (req, res) => {
  const fullName = cleanText(req.body.fullName);
  const grade = req.body.grade;
  const strand = cleanText(req.body.strand);

  if (fullName === '') {
    return res.status(400).json({ error: 'Please enter your full name.', field: 'fullName' });
  }
  if (fullName.length > MAX_NAME_LENGTH) {
    return res.status(400).json({ error: `Your name can have at most ${MAX_NAME_LENGTH} characters.`, field: 'fullName' });
  }
  const changes = { full_name: fullName };

  // Only students have a grade and section
  if (req.user.role !== 'coordinator') {
    if (!GRADES.includes(grade)) {
      return res.status(400).json({ error: 'Please choose your grade level.', field: 'grade' });
    }
    if (strand === '') {
      return res.status(400).json({ error: 'Please enter your section or strand.', field: 'strand' });
    }
    if (strand.length > MAX_STRAND_LENGTH) {
      return res.status(400).json({ error: `Your section or strand can have at most ${MAX_STRAND_LENGTH} characters.`, field: 'strand' });
    }
    changes.grade = grade;
    changes.strand = strand;
  }

  const { data: profile, error } = await supabase
    .from('profiles')
    .update(changes)
    .eq('id', req.user.id)
    .select()
    .single();
  if (error) throw error;

  res.json({ ...formatUser(profile), tutorStatus: await getTutorStatus(req.user.id) });
});

// ---------------------------------------------------------------
// PUT /api/users/me/password
// Body: { currentPassword, newPassword, confirmPassword }
// ---------------------------------------------------------------
router.put('/me/password', requireLogin, async (req, res) => {
  // If a value is missing or is not text, use '' so the checks below can handle it
  const currentPassword = typeof req.body.currentPassword === 'string' ? req.body.currentPassword : '';
  const newPassword = typeof req.body.newPassword === 'string' ? req.body.newPassword : '';

  if (currentPassword === '') {
    return res.status(400).json({ error: 'Please enter your current password.', field: 'currentPassword' });
  }
  if (!isStrongPassword(newPassword)) {
    return res.status(400).json({ error: PASSWORD_RULE, field: 'newPassword' });
  }
  if (req.body.confirmPassword !== newPassword) {
    return res.status(400).json({ error: 'The two passwords do not match.', field: 'confirmPassword' });
  }

  // Check the current password by trying to log in with it. Without this check, someone who
  // finds a phone or computer that is still logged in could change the password.
  const { error: loginError } = await supabaseAuth.auth.signInWithPassword({
    email: req.user.email,
    password: currentPassword,
  });
  if (loginError) {
    return res.status(400).json({ error: 'Your current password is not correct.', field: 'currentPassword' });
  }

  const { error } = await supabase.auth.admin.updateUserById(req.user.id, { password: newPassword });
  if (error) throw error;

  res.json({ message: 'Password changed.' });
});

export default router;