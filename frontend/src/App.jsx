// App.jsx - decides which page to show for each URL (the "routes").
import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';

// One file per Stitch screen
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import BecomeTutorPage from './pages/BecomeTutorPage.jsx';
import FindTutorsPage from './pages/FindTutorsPage.jsx';
import TutorProfilePage from './pages/TutorProfilePage.jsx';
import TutorDashboardPage from './pages/TutorDashboardPage.jsx';
import CoordinatorPage from './pages/CoordinatorPage.jsx';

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
        <Route path="/find-tutors" element={<FindTutorsPage />} />
        <Route path="/tutors/:tutorId" element={<TutorProfilePage />} />

        {/* Tutor page */}
        <Route path="/tutor-dashboard" element={<TutorDashboardPage />} />

        {/* Faculty coordinator page */}
        <Route path="/coordinator" element={<CoordinatorPage />} />

        {/* Any unknown URL goes back to the home page */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}
