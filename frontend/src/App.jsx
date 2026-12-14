// App.jsx - decides which page to show for each URL (the "routes").
import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

// One file per Stitch screen
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import BecomeTutorPage from './pages/Tutee/BecomeTutorPage.jsx';
import TutorApplicationPage from './pages/Tutee/TutorApplicationPage.jsx';
import FindTutorsPage from './pages/Tutee/FindTutorsPage.jsx';
import TutorProfilePage from './pages/Tutee/TutorProfilePage.jsx';
import MySessionsPage from './pages/Tutee/MySessionsPage.jsx';
import RateSessionPage from './pages/Tutee/RateSessionPage.jsx';
import TutorDashboardPage from './pages/Tutor/TutorDashboardPage.jsx';
import CoordinatorPage from './pages/Coordinator/CoordinatorPage.jsx';
import ApplicationReviewPage from './pages/Coordinator/ApplicationReviewPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import TutorSchedulePage from './pages/Tutor/TutorSchedulePage.jsx';
import ServiceHoursPage from './pages/Tutor/ServiceHoursPage.jsx';
import CoordinatorApplicationsPage from './pages/Coordinator/CoordinatorApplicationsPage.jsx';
import SessionLogPage from './pages/Coordinator/SessionLogPage.jsx';
import ReportsPage from './pages/Coordinator/ReportsPage.jsx';
import SafetyReportingPage from './pages/SafetyReportingPage.jsx';
import TutorGuidelinesPage from './pages/Tutor/TutorGuidelinesPage.jsx';
import AccessRestrictedPage from './pages/AccessRestrictedPage.jsx';
import LegalPage from './pages/LegalPage.jsx';
import TutorApplicationStatusPage from './pages/TutorApplicationStatusPage.jsx';
import SafetyReportsPage from './pages/SafetyReportsPage.jsx';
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
        <Route path="/safety" element={<SafetyReportingPage />} />
        <Route path="/guidelines" element={<TutorGuidelinesPage />} />
        <Route path="/access-denied" element={<AccessRestrictedPage />} />
        <Route path="/privacy" element={<LegalPage type="privacy" />} />
        <Route path="/terms" element={<LegalPage type="terms" />} />

        {/* Tutee pages */}
        <Route path="/find-tutors" element={<ProtectedRoute><FindTutorsPage /></ProtectedRoute>} />
        <Route path="/tutors/:tutorId" element={<ProtectedRoute><TutorProfilePage /></ProtectedRoute>} />
        <Route path="/my-sessions" element={<ProtectedRoute><MySessionsPage /></ProtectedRoute>} />
        <Route path="/sessions/:sessionId/rate" element={<ProtectedRoute><RateSessionPage /></ProtectedRoute>} />
        <Route path="/become-a-tutor/status" element={<ProtectedRoute><TutorApplicationStatusPage /></ProtectedRoute>} />
        <Route path="/become-a-tutor/apply" element={<ProtectedRoute><TutorApplicationPage /></ProtectedRoute>} />

        {/* Tutor pages (approved tutors only) */}
        <Route path="/tutor-dashboard" element={<ProtectedRoute roles={['tutor', 'both']} requireApprovedTutor><TutorDashboardPage /></ProtectedRoute>} />
        <Route path="/tutor/schedule" element={<ProtectedRoute roles={['tutor', 'both']} requireApprovedTutor><TutorSchedulePage /></ProtectedRoute>} />
        <Route path="/tutor/service-hours" element={<ProtectedRoute roles={['tutor', 'both']} requireApprovedTutor><ServiceHoursPage /></ProtectedRoute>} />

        {/* Faculty coordinator pages */}
        <Route path="/coordinator" element={<ProtectedRoute roles={['coordinator']}><CoordinatorPage /></ProtectedRoute>} />
        <Route path="/coordinator/applications" element={<ProtectedRoute roles={['coordinator']}><CoordinatorApplicationsPage /></ProtectedRoute>} />
        <Route path="/coordinator/session-log" element={<ProtectedRoute roles={['coordinator']}><SessionLogPage /></ProtectedRoute>} />
        <Route path="/coordinator/safety-reports" element={<ProtectedRoute roles={['coordinator']}><SafetyReportsPage /></ProtectedRoute>} />
        <Route path="/coordinator/reports" element={<ProtectedRoute roles={['coordinator']}><ReportsPage /></ProtectedRoute>} />
        <Route path="/coordinator/applications/:applicationId" element={<ProtectedRoute roles={['coordinator']}><ApplicationReviewPage /></ProtectedRoute>} />

        {/* Profile and settings (every role) */}
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

        {/* Any other URL shows the "We can't find that page" message */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}