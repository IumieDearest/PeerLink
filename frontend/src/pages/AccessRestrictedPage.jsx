// AccessRestrictedPage - the "403" page. It opens when a logged-in user tries a page
// that their role is not allowed to see (ProtectedRoute.jsx sends them here).
// Route: /access-denied
//
// ProtectedRoute passes two things in the router state:
//   from     = the URL they tried to open, e.g. '/coordinator'
//   required = 'coordinator' or 'tutor' (which role the page needs)
import { Link, useLocation } from 'react-router-dom';
import logoIcon from '../assets/peerlink-icon.png';
import navRole, { roleHomePages } from '../components/js/navRole.js';
import { guidanceOffice } from '../data/contacts.js';
import { useAuth } from '../auth/AuthContext.jsx';

const roleNames = { tutee: 'Tutee', tutor: 'Tutor', coordinator: 'Faculty Coordinator' };
const requiredTitles = {
  coordinator: 'Faculty coordinator access required',
  tutor: 'Approved tutor access required',
};

export default function AccessRestrictedPage() {
  const { user } = useAuth();
  const location = useLocation();
  const attemptedPath = location.state?.from || '';
  const required = location.state?.required || 'coordinator';
  const role = navRole(user);
  // Signed up as a tutor, but a coordinator has not approved the application yet
  const isWaitingForApproval = Boolean(user) && user.role === 'tutor' && user.tutorStatus !== 'approved';

  return (
    <main className="min-h-screen px-gutter-mobile py-space-xl bg-surface text-on-surface font-body-md antialiased flex flex-col items-center justify-center gap-space-lg">
      <div className="w-full max-w-2xl bg-surface-container-lowest rounded-3xl border border-outline-variant shadow-lg p-space-lg md:p-space-xl flex flex-col items-center gap-space-lg text-center">
        <div className="flex items-center gap-space-sm">
          <img alt="" className="h-10 w-auto object-contain" src={logoIcon} />
          <span className="font-headline-sm text-headline-sm text-primary font-bold">PeerLink</span>
        </div>

        <div className="w-24 h-24 rounded-full bg-surface-container text-primary flex items-center justify-center">
          <span aria-hidden="true" className="material-symbols-outlined text-[48px]">gpp_maybe</span>
        </div>

        <div className="max-w-xl">
          <p className="font-label-md text-label-md text-error font-bold uppercase">Error 403 · Access restricted</p>
          <h1 className="mt-space-xs font-headline-lg-mobile text-headline-lg-mobile text-primary">{requiredTitles[required]}</h1>
          <p className="mt-space-sm font-body-md text-body-md text-on-surface-variant">
            You do not have permission to open this page. It can include protected student records, Learner Reference Numbers and child protection reports (Republic Act 10173).
          </p>
        </div>

        {/* What happened */}
        <dl className="w-full grid grid-cols-1 sm:grid-cols-3 gap-space-sm text-left">
          <div className="p-space-md rounded-xl bg-surface-container-low">
            <dt className="font-label-md text-label-md text-on-surface-variant">You are logged in as</dt>
            <dd className="font-label-lg text-label-lg font-bold text-on-surface">{user ? user.fullName : 'Not logged in'}</dd>
            {role && <dd className="font-body-sm text-body-sm text-on-surface-variant">{isWaitingForApproval ? 'Tutor (not approved yet)' : roleNames[role]}</dd>}
          </div>
          <div className="p-space-md rounded-xl bg-surface-container-low">
            <dt className="font-label-md text-label-md text-on-surface-variant">Page you tried</dt>
            <dd className="font-label-lg text-label-lg font-bold text-on-surface break-all">{attemptedPath || 'A restricted page'}</dd>
          </div>
          <div className="p-space-md rounded-xl bg-surface-container-low">
            <dt className="font-label-md text-label-md text-on-surface-variant">Access needed</dt>
            <dd className="font-label-lg text-label-lg font-bold text-on-surface">{required === 'tutor' ? 'Approved peer tutor' : 'Faculty coordinator'}</dd>
          </div>
        </dl>

        <div className="w-full flex flex-col sm:flex-row gap-space-sm justify-center">
          {user ? (
            <Link className="min-h-[48px] px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center justify-center gap-space-sm" to={roleHomePages[role]}>
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">home</span>
              Back to my home page
            </Link>
          ) : (
            <Link className="min-h-[48px] px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center justify-center gap-space-sm" to="/login">
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">login</span>
              Log in
            </Link>
          )}
          <Link className="min-h-[48px] px-space-lg rounded-xl bg-surface-container text-primary font-label-lg text-label-lg flex items-center justify-center gap-space-sm" to="/safety">
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">help</span>
            Report an issue
          </Link>
        </div>

        <p className="p-space-md rounded-xl bg-surface-container-low font-body-sm text-body-sm text-on-surface-variant text-left">
          {required === 'tutor' ? (
            <>Want to tutor? You can <Link className="text-primary underline" to="/become-a-tutor">apply to become a tutor</Link>, and a coordinator will review your application.</>
          ) : (
            <>If you think this is a mistake, please visit the {guidanceOffice.name} ({guidanceOffice.location}, {guidanceOffice.hours}) or email {guidanceOffice.email}.</>
          )}
        </p>
      </div>

      <p className="font-label-md text-label-md text-on-surface-variant">Republic Act 10173 compliant · USPF data protection and student safety protocol</p>
    </main>
  );
}