// database.js
// ---------------------------------------------------------------
// Database lookups used by more than one route file.
// (helpers.js has the shared functions that do NOT use the database.)
// ---------------------------------------------------------------
import { supabase } from './supabaseClient.js';

// Looks up whether this user has applied to tutor.
// Returns 'none', 'pending', 'approved', 'waiting' or 'declined'.
export async function getTutorStatus(userId) {
  const { data, error } = await supabase.from('tutor_profiles').select('status').eq('id', userId).maybeSingle();
  if (error) throw error;
  return data ? data.status : 'none';
}
