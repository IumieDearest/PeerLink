// routes/auth.js
// ---------------------------------------------------------------
// Accounts: sign up, log in, forgot password, and "who am I?"
//
//   POST /api/auth/register         (SignUpPage)
//   POST /api/auth/login            (LoginPage)
//   POST /api/auth/forgot-password  (LoginPage "Forgot password" panel)
//   POST /api/auth/reset-password   (page the reset email links to)
//   GET  /api/auth/me               (any page that shows the logged-in user)
// ---------------------------------------------------------------
import express from 'express';
import { supabase, supabaseAuth } from '../supabaseClient.js';
import { requireLogin } from '../middleware/auth.js';
import { GRADES, cleanText, formatUser } from '../helpers.js';

const router = express.Router();

// Only USPF school emails may use PeerLink
const SCHOOL_DOMAIN = '@uspf.edu.ph';

// Same password rule as the Sign Up page: 8+ characters, 1 uppercase letter, 1 number
function isStrongPassword(password) {
  return password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password);
}

// Looks up whether this user has applied to tutor.
// Returns 'none', 'pending', 'approved' or 'rejected'.
async function getTutorStatus(userId) {
  const { data, error } = await supabase.from('tutor_profiles').select('status').eq('id', userId).maybeSingle();
  if (error) throw error;
  return data ? data.status : 'none';
}

// ---------------------------------------------------------------
// POST /api/auth/register
// Body: { fullName, email, password, confirmPassword, grade, strand, lrn, role, guardianConsent }
// (exactly the `form` object from SignUpPage.jsx)
// ---------------------------------------------------------------
router.post('/register', async (req, res) => {
  const fullName = cleanText(req.body.fullName);
  const email = cleanText(req.body.email).toLowerCase();
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  const grade = req.body.grade;
  const strand = cleanText(req.body.strand);
  const lrn = cleanText(req.body.lrn);
  const role = req.body.role;

  // 1. Check every field again here on the server.
  //    The React page already checks them, but anyone can call an API
  //    directly (without the page), so the server must never trust the browser.
  if (fullName === '') {
    return res.status(400).json({ error: 'Please enter your full name.' });
  }
  if (!email.endsWith(SCHOOL_DOMAIN)) {
    return res.status(400).json({ error: 'Please use your @uspf.edu.ph school email.' });
  }
  if (!isStrongPassword(password)) {
    return res.status(400).json({ error: 'Your password needs 8+ characters, 1 uppercase letter and 1 number.' });
  }
  if (req.body.confirmPassword !== undefined && req.body.confirmPassword !== password) {
    return res.status(400).json({ error: 'The two passwords do not match.' });
  }
  if (!GRADES.includes(grade)) {
    return res.status(400).json({ error: 'Please choose your grade level.' });
  }
  if (strand === '') {
    return res.status(400).json({ error: 'Please enter your section or strand.' });
  }
  if (!/^[0-9]{12}$/.test(lrn)) {
    return res.status(400).json({ error: 'Your LRN should be exactly 12 digits.' });
  }
  // Students can't make themselves coordinators: that role is set by hand in Supabase
  if (!['tutee', 'tutor', 'both'].includes(role)) {
    return res.status(400).json({ error: 'Please choose a role: tutee, tutor or both.' });
  }
  if (req.body.guardianConsent !== true) {
    return res.status(400).json({ error: 'Please tick the agreement box to continue.' });
  }

  // 2. Make sure the email and LRN are not already used
  const { data: sameEmail, error: emailError } = await supabase.from('profiles').select('id').eq('email', email).maybeSingle();
  if (emailError) throw emailError;
  if (sameEmail) {
    return res.status(409).json({ error: 'An account with this email already exists. Try logging in.' });
  }
  const { data: sameLrn, error: lrnError } = await supabase.from('profiles').select('id').eq('lrn', lrn).maybeSingle();
  if (lrnError) throw lrnError;
  if (sameLrn) {
    return res.status(409).json({ error: 'An account with this LRN already exists.' });
  }

  // 3. Create the login account in Supabase Auth (it stores the password safely, hashed)
  const { data: authData, error: authError } = await supabaseAuth.auth.signUp({ email, password });
  if (authError) {
    return res.status(400).json({ error: authError.message });
  }
  const userId = authData.user.id;

  // 4. Save the student's details in our profiles table
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .insert({
      id: userId,
      full_name: fullName,
      email: email,
      role: role,
      grade: grade,
      strand: strand,
      lrn: lrn,
      guardian_consent: true,
    })
    .select()
    .single();

  if (profileError) {
    // Undo step 3, so the student can try again with the same email
    await supabase.auth.admin.deleteUser(userId);
    throw profileError;
  }

  // If "Confirm email" is turned on in Supabase, there is no session yet:
  // the student must click the link in their inbox before logging in.
  const message = authData.session
    ? 'Account created! You can now log in.'
    : 'Account created! Check your school email to confirm it, then log in.';

  res.status(201).json({ message: message, user: formatUser(profile) });
});

// ---------------------------------------------------------------
// POST /api/auth/login
// Body: { email, password, rememberMe }
// Returns: { token, expiresAt, user }
//
// rememberMe is handled by the React app: save the token in localStorage
// to stay logged in, or in sessionStorage to forget it when the browser closes.
// ---------------------------------------------------------------
router.post('/login', async (req, res) => {
  const email = cleanText(req.body.email).toLowerCase();
  const password = typeof req.body.password === 'string' ? req.body.password : '';

  if (!email.endsWith(SCHOOL_DOMAIN) || password === '') {
    return res.status(400).json({ error: 'Please enter your @uspf.edu.ph email and your password.' });
  }

  // Ask Supabase Auth to check the email and password
  const { data, error } = await supabaseAuth.auth.signInWithPassword({ email, password });
  if (error) {
    const message =
      error.code === 'email_not_confirmed'
        ? 'Please confirm your email first. Check your school inbox for the link.'
        : 'Wrong email or password.';
    return res.status(401).json({ error: message });
  }

  // Load their PeerLink profile
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', data.user.id)
    .maybeSingle();
  if (profileError) throw profileError;
  if (!profile) {
    return res.status(404).json({ error: 'We could not find your PeerLink profile.' });
  }

  // The token proves who they are on every later request.
  // expiresAt is a Unix time in seconds (Supabase tokens last 1 hour by default).
  res.json({
    token: data.session.access_token,
    expiresAt: data.session.expires_at,
    user: { ...formatUser(profile), tutorStatus: await getTutorStatus(profile.id) },
  });
});

// ---------------------------------------------------------------
// POST /api/auth/forgot-password
// Body: { email }
// Supabase emails a reset link that opens FRONTEND_URL/reset-password.
// ---------------------------------------------------------------
router.post('/forgot-password', async (req, res) => {
  const email = cleanText(req.body.email).toLowerCase();
  if (!email.endsWith(SCHOOL_DOMAIN)) {
    return res.status(400).json({ error: 'Please enter your @uspf.edu.ph school email.' });
  }

  const { error } = await supabaseAuth.auth.resetPasswordForEmail(email, {
    redirectTo: (process.env.FRONTEND_URL || 'http://localhost:5173') + '/reset-password',
  });
  if (error) {
    console.error('Password reset email failed:', error.message);
  }

  // Always give the same answer, so nobody can use this form
  // to find out which emails have PeerLink accounts.
  res.json({ message: 'If that email has a PeerLink account, reset instructions are on the way.' });
});

// ---------------------------------------------------------------
// POST /api/auth/reset-password
// Header: Authorization: Bearer <access_token from the reset link>
// Body: { password }
//
// The reset email opens FRONTEND_URL/reset-password#access_token=...
// The React page reads that token from the address bar and sends it here.
// ---------------------------------------------------------------
router.post('/reset-password', requireLogin, async (req, res) => {
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  if (!isStrongPassword(password)) {
    return res.status(400).json({ error: 'Your password needs 8+ characters, 1 uppercase letter and 1 number.' });
  }

  const { error } = await supabase.auth.admin.updateUserById(req.user.id, { password: password });
  if (error) throw error;

  res.json({ message: 'Password changed! You can now log in with your new password.' });
});

// ---------------------------------------------------------------
// GET /api/auth/me
// Returns the logged-in user (use it to show the real name in the header
// instead of "Mika Santos", and to decide which page to open after login).
// ---------------------------------------------------------------
router.get('/me', requireLogin, async (req, res) => {
  res.json({ ...formatUser(req.user), tutorStatus: await getTutorStatus(req.user.id) });
});

export default router;
