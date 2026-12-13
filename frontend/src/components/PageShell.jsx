// PageShell - the frame for pages that EVERY visitor can open (Safety, Guidelines, 403).
//
// - Logged in: the normal Navbar and BottomNav for the user's role.
// - Logged out: a simple header with Log in and Sign up buttons.
// Both show the Footer at the bottom.
//
// Example: <PageShell><main>...</main></PageShell>
import { Link } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import BottomNav from './BottomNav.jsx';
import Footer from './Footer.jsx';
import navRole from './js/navRole.js';
import logoIcon from '../assets/peerlink-icon.png';
import { useAuth } from '../auth/AuthContext.jsx';

export default function PageShell({ children }) {
  const { user, isLoading } = useAuth();
  const role = navRole(user);

  return (
    // pb-16 leaves room for the phone tab bar (only when it is there)
    <div className={(role ? 'pb-16 md:pb-0 ' : '') + 'bg-surface font-body-md text-on-surface antialiased min-h-screen flex flex-col'}>
      {role ? (
        <Navbar role={role} />
      ) : (
        <header className="sticky top-0 z-50 bg-surface-container-lowest border-b border-outline-variant">
          <div className="h-16 max-w-[1200px] mx-auto px-gutter-mobile md:px-gutter flex items-center justify-between gap-space-sm">
            <Link aria-label="PeerLink home" className="min-h-[44px] flex items-center gap-space-sm" to="/">
              <img alt="" className="h-8 w-auto object-contain" src={logoIcon} />
              <span className="font-title-md text-title-md text-primary font-bold">PeerLink</span>
            </Link>
            <nav aria-label="Main" className="hidden md:flex items-center gap-space-xs">
              <Link className="min-h-[44px] flex items-center px-space-md rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-low" to="/">Home</Link>
              <Link className="min-h-[44px] flex items-center px-space-md rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-low" to="/safety">Safety &amp; Reporting</Link>
              <Link className="min-h-[44px] flex items-center px-space-md rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-low" to="/guidelines">Tutor Guidelines</Link>
            </nav>
            {/* While we check if someone is logged in, show no buttons (so they don't flash) */}
            {!isLoading && (
              <div className="flex items-center gap-space-sm">
                <Link className="min-h-[44px] px-space-md rounded-xl bg-surface-container text-primary font-label-lg text-label-lg flex items-center" to="/login">Log in</Link>
                <Link className="min-h-[44px] px-space-md rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center" to="/signup">Sign up</Link>
              </div>
            )}
          </div>
        </header>
      )}

      <div className="flex-1">{children}</div>

      <Footer />
      {role && <BottomNav role={role} />}
    </div>
  );
}