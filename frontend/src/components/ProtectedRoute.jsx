import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';

export default function ProtectedRoute({ children, roles, requireApprovedTutor = false }) {
  const { user, isLoading, authError, refreshUser } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <p className="p-space-xl text-center font-body-md text-on-surface-variant">Checking your session…</p>;
  }

  if (!user && authError && authError !== 'Please log in first.') {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-space-md p-space-md text-center">
        <p className="font-body-md text-error">{authError}</p>
        <button
          className="min-h-[44px] px-space-md rounded-xl bg-primary text-on-primary font-label-lg"
          type="button"
          onClick={() => refreshUser().catch(() => {})}
        >
          Retry
        </button>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  // Wrong role: show the 403 "Access restricted" page (and remember where they tried to go)
  if (roles && !roles.includes(user.role)) {
    const required = roles.includes('coordinator') ? 'coordinator' : 'tutor';
    return <Navigate to="/access-denied" replace state={{ from: location.pathname, required }} />;
  }
  // A tutor page for someone whose tutor application is not approved yet
  if (requireApprovedTutor && user.tutorStatus !== 'approved') {
    return <Navigate to="/access-denied" replace state={{ from: location.pathname, required: 'tutor' }} />;
  }

  return children;
}