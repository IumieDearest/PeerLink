// routes/tutorApplications.js
// ---------------------------------------------------------------
// Applying to become a peer tutor, and the coordinator's decision.
//
//   POST  /api/tutor-applications        send an application (TutorApplicationPage)
//   GET   /api/tutor-applications/mine   check my application's status
//   GET   /api/tutor-applications/:id    read one application (ApplicationReviewPage, coordinators only)
//   PATCH /api/tutor-applications/:id    approve, ask for info, decline or undo (coordinators only)
//
// How an application moves:
//   pending -> approved / waiting / declined     (the coordinator decides)
//   approved / waiting / declined -> pending     (the coordinator presses "Undo")
//   waiting / declined -> pending                (the student applies again)
// ---------------------------------------------------------------
import express from 'express';
import { supabase } from '../supabaseClient.js';
import { requireLogin, requireCoordinator } from '../middleware/auth.js';
import {
  APPLICATION_COLUMNS,
  GRADES,
  TIME_ROWS,
  WEEK_DAYS,
  cleanChoices,
  cleanGrade,
  cleanText,
  gradeNumber,
  isUuid,
  formatApplication,
  scheduleFromChoices,
} from '../helpers.js';

const router = express.Router();

// The rules from the Become a Tutor page (the application form checks them too)
const LOWEST_GRADE_LEVEL = 9; // tutors must be in Grade 9 or higher
const MAX_SUBJECTS = 3;
const MIN_AVERAGE = 88; // the lowest average (GWA) allowed
const MIN_SUBJECT_GRADE = 90; // the lowest grade allowed in a subject they want to teach
const MAX_TEXT = 500; // the longest reason or note allowed, in characters

// ---------------------------------------------------------------
// POST /api/tutor-applications
// Body: exactly the `form` object from TutorApplicationPage.jsx:
// {
//   subjects: ['Biology', 'Chemistry'],
//   helpGrades: ['Grade 7', 'Grade 8'],
//   availableDays: ['Monday', 'Friday'],
//   availableTimes: ['3:00 - 4:00 PM'],
//   preferredPlace: 'JHS Library',                      ('' = no preference)
//   gwa: '94.5',
//   subjectGrades: { Biology: '95', Chemistry: '92' },
//   reason: 'I want to help junior high students ...',
//   teacherName: 'Mr. David Aranas',
//   agreed: true
// }
//
// If something is wrong, `field` says which part of the form it is about.
// 'subjectGrade0' is the grade of the first subject, 'subjectGrade1' is the second, and so on.
// ---------------------------------------------------------------
router.post('/', requireLogin, async (req, res) => {
  if (req.user.role === 'coordinator') {
    return res.status(403).json({ error: 'Coordinators cannot apply as tutors.' });
  }
  const myGradeNumber = gradeNumber(req.user.grade);
  if (myGradeNumber < LOWEST_GRADE_LEVEL) {
    return res.status(403).json({ error: `Peer tutors must be in Grade ${LOWEST_GRADE_LEVEL} or higher.` });
  }

  // 1. Clean the answers.
  //    For subjects: remove empty names. A Set removes repeated names, and [...] turns it back into a list.
  const subjectList = Array.isArray(req.body.subjects) ? req.body.subjects : [];
  const subjects = [...new Set(subjectList.map(cleanText).filter((subject) => subject !== ''))];
  //    cleanChoices keeps only real grades, days and times
  const helpGrades = cleanChoices(req.body.helpGrades, GRADES);
  const availableDays = cleanChoices(req.body.availableDays, WEEK_DAYS);
  const availableTimes = cleanChoices(req.body.availableTimes, TIME_ROWS);
  const gwa = cleanGrade(req.body.gwa);
  const typedGrades = req.body.subjectGrades || {};
  const reason = cleanText(req.body.reason);
  const teacherName = cleanText(req.body.teacherName);

  // 2. Check the answers, from the top of the form to the bottom
  if (subjects.length === 0) {
    return res.status(400).json({ error: 'Please choose at least 1 subject.', field: 'subjects' });
  }
  if (subjects.length > MAX_SUBJECTS) {
    return res.status(400).json({ error: `Please choose up to ${MAX_SUBJECTS} subjects only.`, field: 'subjects' });
  }
  if (helpGrades.length === 0) {
    return res.status(400).json({ error: 'Please choose at least 1 grade level.', field: 'helpGrades' });
  }
  if (helpGrades.some((grade) => gradeNumber(grade) > myGradeNumber)) {
    return res.status(400).json({ error: 'You can only help students in your grade or lower.', field: 'helpGrades' });
  }
  if (availableDays.length === 0) {
    return res.status(400).json({ error: 'Please choose at least 1 day.', field: 'availableDays' });
  }
  if (availableTimes.length === 0) {
    return res.status(400).json({ error: 'Please choose at least 1 time.', field: 'availableTimes' });
  }
  if (gwa === null) {
    return res.status(400).json({ error: 'Please enter your average as a number from 0 to 100.', field: 'gwa' });
  }
  if (gwa < MIN_AVERAGE) {
    return res.status(400).json({ error: `Tutors need an average of at least ${MIN_AVERAGE}.`, field: 'gwa' });
  }

  // Check the grade of each subject, and save them as [ { name: 'Biology', grade: 95 }, ... ]
  const subjectGrades = [];
  for (let i = 0; i < subjects.length; i++) {
    const grade = cleanGrade(typedGrades[subjects[i]]);
    if (grade === null) {
      return res.status(400).json({ error: 'Please enter a number from 0 to 100.', field: 'subjectGrade' + i });
    }
    if (grade < MIN_SUBJECT_GRADE) {
      return res.status(400).json({ error: `You need at least ${MIN_SUBJECT_GRADE} to teach this subject.`, field: 'subjectGrade' + i });
    }
    subjectGrades.push({ name: subjects[i], grade: grade });
  }

  if (reason === '') {
    return res.status(400).json({ error: 'Please tell us why you want to tutor.', field: 'reason' });
  }
  if (reason.length > MAX_TEXT) {
    return res.status(400).json({ error: `Please use ${MAX_TEXT} characters or fewer.`, field: 'reason' });
  }
  if (teacherName === '') {
    return res.status(400).json({ error: 'Please enter the name of the teacher who can recommend you.', field: 'teacherName' });
  }
  if (req.body.agreed !== true) {
    return res.status(400).json({ error: 'Please tick the agreement box to continue.', field: 'agreed' });
  }

  // 3. Did this student apply before?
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

  // 4. Save it. "upsert" adds a new row, or updates the student's old application
  //    (if it was declined, or if the coordinator asked for more info).
  const { error } = await supabase.from('tutor_profiles').upsert({
    id: req.user.id,
    status: 'pending',
    gwa: gwa,
    topics: subjects, // shown on the tutor card
    subject_grades: subjectGrades,
    help_grades: helpGrades,
    available_days: availableDays,
    available_times: availableTimes,
    preferred_place: cleanText(req.body.preferredPlace) || null,
    application_reason: reason,
    teacher_name: teacherName,
    // Start with an empty grid. If approved, it is filled in with the new days and times.
    weekly_schedule: null,
    // The answers are new, so the school needs to check them again
    average_verified: false,
    recommendation_received: false,
    teacher_comment: null,
    review_note: null,
    reviewed_at: null,
    created_at: new Date().toISOString(),
  });
  if (error) throw error;

  res.status(201).json({ message: 'Application submitted. The coordinator will review it within 3 school days.' });
});

// ---------------------------------------------------------------
// GET /api/tutor-applications/mine
// Returns: { status, reviewNote, submittedAt, reviewedAt }
//   status     = 'none', 'pending', 'approved', 'waiting' or 'declined'
//   reviewNote = the coordinator's question or message (null if there is none)
// This must stay above the '/:id' routes, or Express will think "mine" is an id.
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

// ---------------------------------------------------------------
// GET /api/tutor-applications/:id   (coordinators only)
// Returns the same fields as one item of `tutorApplications` in sampleData.js,
// plus the email, photo, grade and LRN (only coordinators can see the LRN).
// ---------------------------------------------------------------
router.get('/:id', requireLogin, requireCoordinator, async (req, res) => {
  if (!isUuid(req.params.id)) {
    return res.status(404).json({ error: 'Application not found.' });
  }

  const { data: row, error } = await supabase
    .from('tutor_profiles')
    .select(APPLICATION_COLUMNS)
    .eq('id', req.params.id)
    .maybeSingle();
  if (error) throw error;
  if (!row) {
    return res.status(404).json({ error: 'Application not found.' });
  }

  res.json(formatApplication(row));
});

// ---------------------------------------------------------------
// PATCH /api/tutor-applications/:id   (coordinators only)
// Body: { decision: 'approved' }
//       { decision: 'waiting', note: 'Please ask your teacher to sign.' }
//       { decision: 'declined', note: 'Please raise your Math grade to 90 first.' }
//       { decision: 'pending' }    ("Undo")
// ---------------------------------------------------------------
router.patch('/:id', requireLogin, requireCoordinator, async (req, res) => {
  const decision = req.body.decision;
  const note = cleanText(req.body.note);

  // 1. Check the input
  if (!['approved', 'waiting', 'declined', 'pending'].includes(decision)) {
    return res.status(400).json({ error: 'The decision must be "approved", "waiting", "declined" or "pending".' });
  }
  if ((decision === 'waiting' || decision === 'declined') && note === '') {
    return res.status(400).json({ error: 'Please write a short note for the student.', field: 'note' });
  }
  if (note.length > MAX_TEXT) {
    return res.status(400).json({ error: `Please use ${MAX_TEXT} characters or fewer.`, field: 'note' });
  }
  if (!isUuid(req.params.id)) {
    return res.status(404).json({ error: 'Application not found.' });
  }

  // 2. Load the application and the student's current role
  const { data: application, error: findError } = await supabase
    .from('tutor_profiles')
    .select('status, role_changed, weekly_schedule, available_days, available_times, profile:profiles(role)')
    .eq('id', req.params.id)
    .maybeSingle();
  if (findError) throw findError;
  if (!application) {
    return res.status(404).json({ error: 'Application not found.' });
  }

  // 3. Is this change allowed?
  if (decision === 'pending' && application.status === 'pending') {
    return res.status(409).json({ error: 'This application is already pending.' });
  }
  if (decision !== 'pending' && application.status !== 'pending') {
    return res.status(409).json({ error: `This application was already reviewed (${application.status}).` });
  }
  // An approval can't be undone after students start sending requests,
  // because those students would lose their tutor
  if (decision === 'pending' && application.status === 'approved') {
    const { data: requests, error: requestsError } = await supabase
      .from('session_requests')
      .select('id')
      .eq('tutor_id', req.params.id)
      .limit(1); // we only need to know if there is at least one
    if (requestsError) throw requestsError;
    if (requests.length > 0) {
      return res.status(409).json({ error: "This tutor already has session requests, so the approval can't be undone." });
    }
  }

  // 4. Prepare the changes
  const changes = {
    status: decision,
    // Approving or undoing removes the old note
    review_note: decision === 'waiting' || decision === 'declined' ? note : null,
    reviewed_at: decision === 'pending' ? null : new Date().toISOString(),
  };

  // The student's new role (null = don't change it)
  let newRole = null;

  if (decision === 'approved') {
    // A tutee becomes a tutor too. We use 'both', so they can still ask for help.
    // (Students who chose 'tutor' or 'both' when they signed up keep their role.)
    if (application.profile.role === 'tutee') {
      newRole = 'both';
    }
    // Remember if we changed the role, so "Undo" knows if it should change it back
    changes.role_changed = newRole !== null;

    // Fill in the new tutor's availability grid with the times from their application
    if (!application.weekly_schedule) {
      changes.weekly_schedule = scheduleFromChoices(application.available_days, application.available_times);
    }
  }

  // "Undo" after approving: change the role back, but only if we changed it.
  // The grid is not deleted, in case the student already edited it.
  if (decision === 'pending' && application.status === 'approved') {
    changes.role_changed = false;
    if (application.role_changed) {
      newRole = 'tutee';
    }
  }

  // 5. Save the changes
  const { error: updateError } = await supabase.from('tutor_profiles').update(changes).eq('id', req.params.id);
  if (updateError) throw updateError;

  if (newRole !== null) {
    const { error: roleError } = await supabase.from('profiles').update({ role: newRole }).eq('id', req.params.id);
    if (roleError) throw roleError;
  }

  const messages = {
    approved: 'Tutor approved!',
    waiting: 'Your question was sent.',
    declined: 'Application declined.',
    pending: 'Decision undone. This application is pending again.',
  };
  res.json({ message: messages[decision], status: decision });
});

export default router;
