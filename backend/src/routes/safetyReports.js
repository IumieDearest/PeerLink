// routes/safetyReports.js
// ---------------------------------------------------------------
// The "Confidential incident report" form on the Safety & Reporting page.
//
//   POST /api/safety-reports   Body: { category, involvedName, sessionReference,
//                                      urgency, description, confidential, certified }
//
// Any logged-in student or tutor can send a report. The coordinator reads
// and updates them in routes/coordinator.js (/api/coordinator/safety-reports).
// ---------------------------------------------------------------
import express from 'express';
import { supabase } from '../supabaseClient.js';
import { requireLogin } from '../middleware/auth.js';
import { SAFETY_CATEGORIES, SAFETY_URGENCIES, cleanText } from '../helpers.js';

const router = express.Router();

const MAX_DESCRIPTION = 1000;
const MAX_REPORTS_PER_HOUR = 5; // stops someone from flooding the coordinator

// POST /api/safety-reports
router.post('/', requireLogin, async (req, res) => {
  const category = cleanText(req.body.category);
  const involvedName = cleanText(req.body.involvedName);
  const sessionReference = cleanText(req.body.sessionReference);
  const description = cleanText(req.body.description);
  const urgency = req.body.urgency || 'standard';

  // Check what the person sent. `field` tells the page which box to highlight.
  if (!SAFETY_CATEGORIES.includes(category)) {
    return res.status(400).json({ error: 'Please choose what the report is about.', field: 'category' });
  }
  if (sessionReference === '' || sessionReference.length > 200) {
    return res.status(400).json({ error: 'Please write the session date and place (up to 200 characters).', field: 'sessionReference' });
  }
  if (involvedName.length > 120) {
    return res.status(400).json({ error: 'The name is too long (up to 120 characters).', field: 'involvedName' });
  }
  if (!SAFETY_URGENCIES.includes(urgency)) {
    return res.status(400).json({ error: 'Please choose how urgent this is.', field: 'urgency' });
  }
  if (description.length < 20 || description.length > MAX_DESCRIPTION) {
    return res.status(400).json({ error: `Please describe what happened in 20 to ${MAX_DESCRIPTION} characters.`, field: 'description' });
  }
  if (req.body.certified !== true) {
    return res.status(400).json({ error: 'Please confirm that your report is true.', field: 'certified' });
  }

  // Not more than 5 reports from the same person in one hour
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count, error: countError } = await supabase
    .from('safety_reports')
    .select('id', { count: 'exact', head: true })
    .eq('reporter_id', req.user.id)
    .gte('created_at', oneHourAgo);
  if (countError) throw countError;
  if (count >= MAX_REPORTS_PER_HOUR) {
    return res.status(429).json({ error: 'You have sent several reports already. Please wait a little, or visit the Guidance Office.' });
  }

  const { data: report, error } = await supabase
    .from('safety_reports')
    .insert({
      reporter_id: req.user.id,
      category,
      involved_name: involvedName || null,
      session_reference: sessionReference,
      urgency,
      description,
      is_confidential: req.body.confidential !== false, // confidential unless the person turned it off
    })
    .select('id, urgency')
    .single();
  if (error) throw error;

  res.status(201).json({
    id: report.id,
    reference: 'SR-' + report.id.slice(0, 8).toUpperCase(),
    urgency: report.urgency,
  });
});

export default router;