// server.js
// ---------------------------------------------------------------
// The starting point of the PeerLink API.
//
//   npm run dev   -> starts the server and restarts it when you save a file
//   npm start     -> starts the server normally
//
// Then open http://localhost:5000/api/health to check it is running.
// ---------------------------------------------------------------
import 'dotenv/config'; // reads the .env file into process.env (must stay the FIRST import)
import express from 'express';
import cors from 'cors';

import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import tutorRoutes from './routes/tutors.js';
import sessionRequestRoutes from './routes/sessionRequests.js';
import favoriteRoutes from './routes/favorites.js';
import tutorApplicationRoutes from './routes/tutorApplications.js';
import coordinatorRoutes from './routes/coordinator.js';
import safetyReportRoutes from './routes/safetyReports.js';
import notificationRoutes from './routes/notifications.js';

const app = express();

// ----- Middleware: runs on every request, before the routes -----

// Allow the React app (which runs on a different address) to call this API
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));

// Turn JSON sent by the React app into a normal object at req.body
app.use(express.json());

// If no JSON was sent, Express leaves req.body empty (undefined).
// Make it {} so routes can safely read req.body.something.
app.use((req, res, next) => {
  if (!req.body) req.body = {};
  next();
});

// ----- Routes -----

// Quick "is the server alive?" check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'PeerLink API' });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/tutors', tutorRoutes);
app.use('/api/session-requests', sessionRequestRoutes);
app.use('/api/sessions', sessionRequestRoutes); // a shorter name for the same routes
app.use('/api/favorites', favoriteRoutes);
app.use('/api/tutor-applications', tutorApplicationRoutes);
app.use('/api/coordinator', coordinatorRoutes);
app.use('/api/safety-reports', safetyReportRoutes);
app.use('/api/notifications', notificationRoutes);

// Any other address -> 404
app.use((req, res) => {
  res.status(404).json({ error: 'Not found: ' + req.method + ' ' + req.path });
});

// ----- Error handler -----
// When a route does `throw error` (for example, a Supabase query failed),
// Express skips straight to this function. Express knows it is the error
// handler because it takes FOUR inputs, so keep `next` even though it is unused.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  // The request body was not valid JSON
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'The request body is not valid JSON.' });
  }
  // Postgres code 23505 = a "unique" rule was broken
  // (for example, the tutor is already booked at that date and time)
  if (err.code === '23505') {
    return res.status(409).json({ error: 'That would create a duplicate record.' });
  }

  // Anything else is a bug or a connection problem: log it for us, keep the details from the user
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server. Please try again.' });
});

// ----- Start listening -----
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`PeerLink API running at http://localhost:${PORT}`);
});