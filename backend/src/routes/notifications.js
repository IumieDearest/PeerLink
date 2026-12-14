// routes/notifications.js
// ---------------------------------------------------------------
// The bell icon in the Navbar.
//
//   GET /api/notifications   -> { count, items: [ { id, icon, title, text, to, count } ] }
//
// There is no "notifications" table. Each item is worked out from the real data every
// time, and it is something the user still needs to DO (answer a request, rate a
// session, review an application). When the user does it, the item goes away by itself.
//   count (the number on the bell) = the total of every item's `count`.
// ---------------------------------------------------------------
import express from 'express';
import { supabase } from '../supabaseClient.js';
import { requireLogin } from '../middleware/auth.js';
import { getTutorStatus } from '../database.js';
import { todayInManila } from '../helpers.js';

const router = express.Router();

// How long an "approved" or "declined" application message stays in the bell
const APPLICATION_NEWS_DAYS = 14;

// Counts the rows of a Supabase query (without loading them)
function countOf(query) {
  return query.then(({ count, error }) => {
    if (error) throw error;
    return count || 0;
  });
}

function plural(number, word) {
  return number + ' ' + word + (number === 1 ? '' : 's');
}

router.get('/', requireLogin, async (req, res) => {
  const user = req.user;
  const today = todayInManila();
  const items = [];

  // ----- Coordinators: things that wait for a review -----
  if (user.role === 'coordinator') {
    // If the safety_reports table does not exist yet (safety_reports.sql not run),
    // count 0 reports instead of breaking the whole bell.
    function safeCount(query) {
      return countOf(query).catch((error) => {
        console.warn('Notifications: could not count safety reports:', error.message);
        return 0;
      });
    }
    const [urgentReports, newReports, pendingApplications] = await Promise.all([
      safeCount(supabase.from('safety_reports').select('id', { count: 'exact', head: true }).eq('status', 'new').eq('urgency', 'immediate')),
      safeCount(supabase.from('safety_reports').select('id', { count: 'exact', head: true }).eq('status', 'new')),
      countOf(supabase.from('tutor_profiles').select('id', { count: 'exact', head: true }).eq('status', 'pending')),
    ]);
    if (urgentReports > 0) {
      items.push({ id: 'urgent-reports', icon: 'warning', title: plural(urgentReports, 'urgent safety report') + ' to review', text: 'Please open these first.', to: '/coordinator/safety-reports', count: urgentReports });
    }
    if (newReports - urgentReports > 0) {
      const others = newReports - urgentReports;
      items.push({ id: 'new-reports', icon: 'shield', title: plural(others, 'new safety report'), text: 'Waiting for the coordinator.', to: '/coordinator/safety-reports', count: others });
    }
    if (pendingApplications > 0) {
      items.push({ id: 'pending-applications', icon: 'how_to_reg', title: plural(pendingApplications, 'tutor application') + ' to review', text: 'Applicants are waiting for a decision.', to: '/coordinator/applications', count: pendingApplications });
    }
    return res.json({ count: items.reduce((total, item) => total + item.count, 0), items });
  }

  // ----- Students: what they need to do as a tutor, a tutee, and an applicant -----
  const tutorStatus = await getTutorStatus(user.id);

  // As a tutor
  if (tutorStatus === 'approved') {
    const [waiting, todayCount] = await Promise.all([
      countOf(supabase.from('session_requests').select('id', { count: 'exact', head: true }).eq('tutor_id', user.id).eq('status', 'pending').gte('session_date', today)),
      countOf(supabase.from('session_requests').select('id', { count: 'exact', head: true }).eq('tutor_id', user.id).eq('status', 'accepted').eq('session_date', today)),
    ]);
    if (waiting > 0) {
      items.push({ id: 'tutor-requests', icon: 'inbox', title: plural(waiting, 'session request') + ' waiting', text: 'Accept, reschedule or decline.', to: '/tutor-dashboard', count: waiting });
    }
    if (todayCount > 0) {
      items.push({ id: 'tutor-today', icon: 'event', title: plural(todayCount, 'session') + ' today', text: 'You are tutoring today.', to: '/tutor/schedule', count: todayCount });
    }
  }

  // As a tutee
  const { data: sessions, error } = await supabase
    .from('session_requests')
    .select('id, status, session_date, time_slot, proposed_time, subject, rating, tutor:profiles!session_requests_tutor_id_fkey(full_name)')
    .eq('tutee_id', user.id)
    .in('status', ['rescheduled', 'accepted'])
    .order('session_date', { ascending: false })
    .limit(50);
  if (error) throw error;

  for (const session of sessions) {
    const tutorName = session.tutor ? session.tutor.full_name : 'Your tutor';
    if (session.status === 'rescheduled' && session.session_date >= today) {
      items.push({ id: 'reschedule-' + session.id, icon: 'update', title: tutorName + ' suggested a new time', text: session.subject + ': ' + session.proposed_time + '. Please answer.', to: '/my-sessions', count: 1 });
    } else if (session.status === 'accepted' && session.session_date === today) {
      items.push({ id: 'today-' + session.id, icon: 'event', title: 'Session today with ' + tutorName, text: session.subject + ' at ' + session.time_slot, to: '/my-sessions', count: 1 });
    } else if (session.status === 'accepted' && session.session_date < today && session.rating === null) {
      items.push({ id: 'rate-' + session.id, icon: 'star', title: 'Rate your session with ' + tutorName, text: session.subject, to: `/sessions/${session.id}/rate`, count: 1 });
    }
  }

  // As an applicant
  const { data: application, error: applicationError } = await supabase
    .from('tutor_profiles')
    .select('status, reviewed_at')
    .eq('id', user.id)
    .maybeSingle();
  if (applicationError) throw applicationError;
  if (application) {
    const daysSince = application.reviewed_at ? (Date.now() - new Date(application.reviewed_at).getTime()) / (24 * 60 * 60 * 1000) : null;
    if (application.status === 'waiting') {
      items.push({ id: 'application-waiting', icon: 'help', title: 'The coordinator needs more information', text: 'Open your application status.', to: '/become-a-tutor/status', count: 1 });
    } else if (application.status === 'approved' && daysSince !== null && daysSince <= APPLICATION_NEWS_DAYS) {
      items.push({ id: 'application-approved', icon: 'verified', title: 'Your tutor application was approved', text: 'You can now receive session requests.', to: '/become-a-tutor/status', count: 1 });
    } else if (application.status === 'declined' && daysSince !== null && daysSince <= APPLICATION_NEWS_DAYS) {
      items.push({ id: 'application-declined', icon: 'info', title: 'Update on your tutor application', text: 'Open your application status.', to: '/become-a-tutor/status', count: 1 });
    }
  }

  res.json({ count: items.reduce((total, item) => total + item.count, 0), items });
});

export default router;