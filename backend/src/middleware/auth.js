// middleware/auth.js
// ---------------------------------------------------------------
// "Middleware" is a function Express runs BEFORE a route's own code.
// These two check WHO is calling the API.
//
// After logging in (POST /api/auth/login) the React app gets a token.
// It must send that token with every other request, in a header:
//
//     Authorization: Bearer <token>
// ---------------------------------------------------------------
import { supabase } from '../supabaseClient.js';

// requireLogin
// Stops the request with "401 Unauthorized" unless a valid token was sent.
// If the token is good, it saves the user's profile row in req.user, so
// the route can use req.user.id, req.user.role, req.user.full_name, ...
export async function requireLogin(req, res, next) {
  // The header looks like "Bearer eyJhbGciOi..." -> keep only the part after "Bearer "
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice('Bearer '.length) : '';

  if (token === '') {
    return res.status(401).json({ error: 'Please log in first.' });
  }

  // Ask Supabase Auth if this token is real and not expired
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) {
    return res.status(401).json({ error: 'Your session has expired. Please log in again.' });
  }

  // Load this user's row from our profiles table (name, role, grade, ...)
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', data.user.id)
    .maybeSingle(); // gives null (instead of an error) when no row is found
  if (profileError) throw profileError;
  if (!profile) {
    return res.status(401).json({ error: 'We could not find your PeerLink profile.' });
  }

  req.user = profile;
  next(); // all good: continue to the route
}

// requireCoordinator
// Use it AFTER requireLogin. Only faculty coordinators may continue.
export function requireCoordinator(req, res, next) {
  if (req.user.role !== 'coordinator') {
    return res.status(403).json({ error: 'Only faculty coordinators can do this.' });
  }
  next();
}
