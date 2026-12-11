// App.jsx - decides which page to show for each URL (the "routes").
import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

// One file per Stitch screen
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import BecomeTutorPage from './pages/BecomeTutorPage.jsx';
import TutorApplicationPage from './pages/TutorApplicationPage.jsx';
import FindTutorsPage from './pages/FindTutorsPage.jsx';
import TutorProfilePage from './pages/TutorProfilePage.jsx';
import MySessionsPage from './pages/MySessionsPage.jsx';
import RateSessionPage from './pages/RateSessionPage.jsx';
import TutorDashboardPage from './pages/TutorDashboardPage.jsx';
import CoordinatorPage from './pages/CoordinatorPage.jsx';
import ApplicationReviewPage from './pages/ApplicationReviewPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <>
      {/* Jumps back to the top of the page whenever the URL changes */}
      <ScrollToTop />

      <Routes>
        {/* Public pages (no login needed) */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/become-a-tutor" element={<BecomeTutorPage />} />

        {/* Tutee pages */}
        <Route path="/find-tutors" element={<ProtectedRoute><FindTutorsPage /></ProtectedRoute>} />
        <Route path="/tutors/:tutorId" element={<ProtectedRoute><TutorProfilePage /></ProtectedRoute>} />
        <Route path="/my-sessions" element={<ProtectedRoute><MySessionsPage /></ProtectedRoute>} />
        <Route path="/sessions/:sessionId/rate" element={<ProtectedRoute><RateSessionPage /></ProtectedRoute>} />
        <Route path="/become-a-tutor/apply" element={<ProtectedRoute><TutorApplicationPage /></ProtectedRoute>} />

        {/* Tutor page */}
        <Route path="/tutor-dashboard" element={<ProtectedRoute roles={['tutor', 'both']} requireApprovedTutor><TutorDashboardPage /></ProtectedRoute>} />

        {/* Faculty coordinator pages */}
        <Route path="/coordinator" element={<ProtectedRoute roles={['coordinator']}><CoordinatorPage /></ProtectedRoute>} />
        <Route path="/coordinator/applications/:applicationId" element={<ProtectedRoute roles={['coordinator']}><ApplicationReviewPage /></ProtectedRoute>} />

        {/* Profile and settings (every role) */}
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

        {/* Any other URL shows the "We can't find that page" message */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
