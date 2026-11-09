// routes/favorites.js
// ---------------------------------------------------------------
// The "Save to Favorites" button on the Tutor Profile page.
//
//   GET    /api/favorites           -> list of saved tutor ids
//   POST   /api/favorites           -> save a tutor      Body: { tutorId }
//   DELETE /api/favorites/:tutorId  -> un-save a tutor
// ---------------------------------------------------------------
import express from 'express';
import { supabase } from '../supabaseClient.js';
import { requireLogin } from '../middleware/auth.js';
import { isUuid } from '../helpers.js';

const router = express.Router();

// GET /api/favorites
// Returns e.g. ['c0a8012e-...', '5d1f...'] so a page can check:
//   const isFavorite = favoriteIds.includes(tutorId);
router.get('/', requireLogin, async (req, res) => {
  const { data, error } = await supabase.from('favorites').select('tutor_id').eq('tutee_id', req.user.id);
  if (error) throw error;

  res.json(data.map((row) => row.tutor_id));
});

// POST /api/favorites   Body: { tutorId }
router.post('/', requireLogin, async (req, res) => {
  const tutorId = req.body.tutorId;
  if (!isUuid(tutorId)) {
    return res.status(400).json({ error: 'Please choose a tutor.' });
  }

  // Only approved tutors can be saved
  const { data: tutor, error: tutorError } = await supabase
    .from('tutor_profiles')
    .select('id')
    .eq('id', tutorId)
    .eq('status', 'approved')
    .maybeSingle();
  if (tutorError) throw tutorError;
  if (!tutor) {
    return res.status(404).json({ error: 'Tutor not found.' });
  }

  // "upsert" with ignoreDuplicates: saving the same tutor twice is fine, it just stays saved
  const { error } = await supabase
    .from('favorites')
    .upsert({ tutee_id: req.user.id, tutor_id: tutorId }, { ignoreDuplicates: true });
  if (error) throw error;

  res.status(201).json({ message: 'Saved to favorites.' });
});

// DELETE /api/favorites/:tutorId
router.delete('/:tutorId', requireLogin, async (req, res) => {
  if (!isUuid(req.params.tutorId)) {
    return res.status(404).json({ error: 'Tutor not found.' });
  }

  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('tutee_id', req.user.id)
    .eq('tutor_id', req.params.tutorId);
  if (error) throw error;

  res.json({ message: 'Removed from favorites.' });
});

export default router;
