// supabaseClient.js
// ---------------------------------------------------------------
// Creates the two connections ("clients") our server uses to talk
// to Supabase.
//
// 1. supabase      -> uses the SERVICE ROLE key. It can read and
//                     write every table, so we use it for all the
//                     database work. It skips Row Level Security,
//                     which is why this key must stay on the server.
//
// 2. supabaseAuth  -> uses the ANON key. We ONLY use it to sign
//                     students up, log them in, and send
//                     password-reset emails.
//
// Why two clients? When you log someone in with a Supabase client,
// that client starts acting AS that student. If we logged people in
// with the service-role client, our next database queries would run
// with the student's (blocked) permissions instead of the server's.
// Keeping logins on their own client avoids that problem.
// ---------------------------------------------------------------
import { createClient } from '@supabase/supabase-js';

// The server can't work without these 3 settings from the .env file
const requiredSettings = ['SUPABASE_URL', 'SUPABASE_ANON_KEY', 'SUPABASE_SERVICE_ROLE_KEY'];

// Find the ones that are empty, or still have the example text from .env.example
const missingSettings = requiredSettings.filter((name) => {
  const value = process.env[name] || '';
  return value === '' || value.includes('your-project-id');
});

// If any are missing, explain how to fix it and stop the server
if (missingSettings.length > 0) {
  console.error('\nThe PeerLink API cannot start yet.');
  console.error('These settings are not filled in inside backend/.env:');
  missingSettings.forEach((name) => console.error('  - ' + name));
  console.error('\nHow to fix it:');
  console.error('  1. No .env file yet? Copy .env.example and name the copy .env');
  console.error('  2. Fill in the values from your Supabase project (see README.md, part 2).');
  console.error('  3. Save .env, press Ctrl+C here, then run the command again.');
  console.error('     (The server does not notice changes to .env by itself.)\n');
  process.exit(1); // 1 means "stopped because of a problem"
}

// A server has no browser storage, so tell Supabase not to save or refresh sessions
const serverOptions = {
  auth: { persistSession: false, autoRefreshToken: false },
};

// For database work (never call signIn / signUp on this one!)
export const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, serverOptions);

// For sign up, log in and password-reset emails only
export const supabaseAuth = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, serverOptions);
