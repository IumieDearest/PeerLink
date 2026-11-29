// routes/sessionRequests.js
// ---------------------------------------------------------------
// Tutoring session requests.
//
//   POST  /api/session-requests             tutee sends a request (TutorProfilePage)
//   GET   /api/session-requests/mine        tutee sees their own requests
//   PATCH /api/session-requests/:id         accept / undo / reschedule / decline / cancel (TutorDashboardPage)
//   POST  /api/session-requests/:id/rating  tutee gives 1-5 stars after the session (RateSessionPage)
//
// server.js also lets you use /api/sessions instead of /api/session-requests,
// e.g. POST /api/sessions/:id/rating
//
// How a request moves (see also database/schema.sql):
//   pending     -> accepted / rescheduled / declined   (the tutor decides)
//   rescheduled -> accepted                            (the tutee agrees to the new time)
//   accepted    -> pending                             (the tutor presses "Undo")
//   pending, rescheduled or accepted -> canceled       (either person)
// ---------------------------------------------------------------
import express from 'express';
import { supabase } from '../supabaseClient.js';
import { requireLogin } from '../middleware/auth.js';
import {
  FEEDBACK_TAGS,
  cleanChoices,
  cleanText,
  isUuid,
  isValidDate,
  dayOfWeek,
  soonestFirst,
  todayInManila,
  formatMyRequest,
} from '../helpers.js';

const router = express.Router();

// Loads one request by id. Returns null if the id is wrong or not found.
async function findRequest(requestId) {
  if (!isUuid(requestId)) return null;
  const { data, error } = await supabase.from('session_requests').select('*').eq('id', requestId).maybeSingle();
  if (error) throw error;
  return data;
}

// ---------------------------------------------------------------
// POST /api/session-requests
// Body: { tutorId, subject, topic, venue, date: '2026-11-11', timeSlot, notes, isPriority }
// Tip for the React page: send the readable labels (e.g. chosenSubject.label
// and chosenVenue.short) instead of the short codes like 'math9' and 'lib'.
// ---------------------------------------------------------------
router.post('/', requireLogin, async (req, res) => {
  const tutorId = req.body.tutorId;
  const subject = cleanText(req.body.subject);
  const topic = cleanText(req.body.topic);
  const venue = cleanText(req.body.venue);
  const date = req.body.date;
  const timeSlot = cleanText(req.body.timeSlot);
  const notes = cleanText(req.body.notes);

  // 1. Check the input
  if (req.user.role === 'coordinator') {
    return res.status(403).json({ error: 'Coordinators cannot request tutoring sessions.' });
  }
  if (!isUuid(tutorId)) {
    return res.status(400).json({ error: 'Please choose a tutor.' });
  }
  if (tutorId === req.user.id) {
    return res.status(400).json({ error: 'You cannot request a session with yourself.' });
  }
  if (subject === '' || topic === '' || venue === '' || timeSlot === '') {
    return res.status(400).json({ error: 'Please fill in the subject, topic, venue and time.' });
  }
  if (notes.length > 1000) {
    return res.status(400).json({ error: 'Please keep your notes under 1000 characters.' });
  }
  if (!isValidDate(date)) {
    return res.status(400).json({ error: 'Please pick a valid date (YYYY-MM-DD).' });
  }
  // Dates written as 'YYYY-MM-DD' can be compared like normal text
  if (date <= todayInManila()) {
    return res.status(400).json({ error: 'Please pick a date from tomorrow onwards.' });
  }
  const weekday = dayOfWeek(date);
  if (weekday === 0 || weekday === 6) {
    return res.status(400).json({ error: 'Sessions are held on school days only (Monday to Friday).' });
  }

  // 2. Make sure the tutor exists and is approved
  const { data: tutor, error: tutorError } = await supabase
    .from('tutor_profiles')
    .select('id')
    .eq('id', tutorId)
    .eq('status', 'approved')
    .maybeSingle();
  if (tutorError) throw tutorError;
  if (!tutor) {
    return res.status(404).json({ error: 'That tutor is not available.' });
  }

  // 3. Save the request (it starts as 'pending')
  const { data: created, error } = await supabase
    .from('session_requests')
    .insert({
      tutee_id: req.user.id,
      tutor_id: tutorId,
      subject: subject,
      topic: topic,
      venue: venue,
      session_date: date,
      time_slot: timeSlot,
      notes: notes === '' ? null : notes,
      is_priority: req.body.isPriority === true,
    })
    .select('id, status')
    .single();
  if (error) throw error;

  res.status(201).json({ message: 'Request sent! Your tutor will reply soon.', id: created.id, status: created.status });
});

// ---------------------------------------------------------------
// GET /api/session-requests/mine
// The logged-in tutee's own sessions and requests (MySessionsPage), oldest date first.
// Same fields as `mySessions` in sampleData.js (except `whatToBring`, which has no column yet).
// ---------------------------------------------------------------
router.get('/mine', requireLogin, async (req, res) => {
  // Load the requests, plus the tutor's details (arrives as `tutor`).
  // "profiles!session_requests_tutor_id_fkey" means: follow the tutor_id link to profiles.
  const { data: rows, error } = await supabase
    .from('session_requests')
    .select('*, tutor:profiles!session_requests_tutor_id_fkey(full_name, photo_url)')
    .eq('tutee_id', req.user.id);
  if (error) throw error;

  rows.sort(soonestFirst);
  res.json(rows.map(formatMyRequest));
});

// ---------------------------------------------------------------
// PATCH /api/session-requests/:id
// Body examples:
//   tutor:  { status: 'accepted' }
//           { status: 'rescheduled', newTime: '4:00 - 5:00 PM' }
//           { status: 'declined', note: 'Sorry, I have a club meeting.' }
//           { status: 'pending' }     ("Undo" after accepting)
//   tutee:  { status: 'accepted' }    (agree to the tutor's proposed new time)
//   either: { status: 'canceled' }
// ---------------------------------------------------------------
router.patch('/:id', requireLogin, async (req, res) => {
  const request = await findRequest(req.params.id);
  if (!request) {
    return res.status(404).json({ error: 'Request not found.' });
  }

  const isTutor = request.tutor_id === req.user.id;
  const isTutee = request.tutee_id === req.user.id;
  if (!isTutor && !isTutee) {
    return res.status(403).json({ error: 'This is not your session request.' });
  }

  const newStatus = req.body.status;
  let changes; // the columns we will update

  if (isTutor && request.status === 'pending' && newStatus === 'accepted') {
    changes = { status: 'accepted' };
  } else if (isTutor && request.status === 'pending' && newStatus === 'rescheduled') {
    const newTime = cleanText(req.body.newTime);
    if (newTime === '') {
      return res.status(400).json({ error: 'Please choose the new time you want to suggest.' });
    }
    changes = { status: 'rescheduled', proposed_time: newTime };
  } else if (isTutor && request.status === 'pending' && newStatus === 'declined') {
    const note = cleanText(req.body.note);
    changes = { status: 'declined', decline_note: note === '' ? null : note };
  } else if (isTutor && request.status === 'accepted' && newStatus === 'pending') {
    // "Undo": the request goes back to the tutor's pending list.
    // Sessions that already happened can't be undone, because they count as service hours.
    if (request.session_date < todayInManila() || request.rating !== null) {
      return res.status(400).json({ error: "You can't undo a session that already happened." });
    }
    changes = { status: 'pending' };
  } else if (isTutee && request.status === 'rescheduled' && newStatus === 'accepted') {
    // The tutee agrees: the proposed time becomes the real time
    changes = { status: 'accepted', time_slot: request.proposed_time, proposed_time: null };
  } else if (['pending', 'rescheduled', 'accepted'].includes(request.status) && newStatus === 'canceled') {
    changes = { status: 'canceled' };
  } else {
    return res.status(400).json({ error: `You can't change a ${request.status} request to "${newStatus}".` });
  }

  // Before accepting, make sure the date hasn't passed and the tutor isn't already booked
  if (changes.status === 'accepted') {
    // Without this check, a tutor could accept an old request
    // and get service hours for a session that never happened
    if (request.session_date < todayInManila()) {
      return res.status(400).json({ error: 'The date of this request has already passed.' });
    }

    const timeSlot = changes.time_slot || request.time_slot;
    const { data: clashes, error: clashError } = await supabase
      .from('session_requests')
      .select('id')
      .eq('tutor_id', request.tutor_id)
      .eq('session_date', request.session_date)
      .eq('time_slot', timeSlot)
      .eq('status', 'accepted')
      .neq('id', request.id);
    if (clashError) throw clashError;
    if (clashes.length > 0) {
      return res.status(409).json({ error: 'The tutor already has a session booked at that date and time.' });
    }
  }

  const { error } = await supabase.from('session_requests').update(changes).eq('id', request.id);
  if (error) throw error;

  const messages = {
    pending: 'The request is pending again.',
    accepted: 'Session confirmed!',
    rescheduled: 'New time sent to the student.',
    declined: 'Request declined.',
    canceled: 'Session canceled.',
  };
  res.json({ message: messages[changes.status], id: request.id, status: changes.status });
});

// ---------------------------------------------------------------
// POST /api/session-requests/:id/rating
// Body: { rating: 5, tags: ['Patient', 'On time'], feedback: 'Very patient!' }
// The tags and feedback are optional.
// Only the tutee, only for an accepted session whose date has arrived, only once.
// ---------------------------------------------------------------
router.post('/:id/rating', requireLogin, async (req, res) => {
  const request = await findRequest(req.params.id);
  if (!request || request.tutee_id !== req.user.id) {
    return res.status(404).json({ error: 'Request not found.' });
  }

  const rating = Number(req.body.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Please give 1 to 5 stars.' });
  }
  if (request.status !== 'accepted' || request.session_date > todayInManila()) {
    return res.status(400).json({ error: 'You can rate a session once it has happened.' });
  }
  if (request.rating !== null) {
    return res.status(409).json({ error: 'You already rated this session.' });
  }

  const feedback = cleanText(req.body.feedback);
  if (feedback.length > 500) {
    return res.status(400).json({ error: 'Please use 500 characters or fewer for your comment.' });
  }

  const { error } = await supabase
    .from('session_requests')
    .update({
      rating: rating,
      feedback: feedback === '' ? null : feedback,
      feedback_tags: cleanChoices(req.body.tags, FEEDBACK_TAGS),
    })
    .eq('id', request.id);
  if (error) throw error;

  res.json({ message: 'Thanks for your feedback!' });
});

export default router;
