// Navbar - the bar at the top of every logged-in page.
//
// Props:
//   role    = 'tutee', 'tutor' or 'coordinator'. It decides where the logo goes,
//             which links are in the middle, and what is in the user's menu.
//   userKey = (optional) which user from sampleUsers to show on the right.
//             It is normally the same as the role. Only the Profile page uses it, because
//             someone who is both a tutor and a tutee can switch to the other role's links.
//
// Example: <Navbar role="tutee" />
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logoIcon from '../assets/peerlink-icon.png';
import { useAuth } from '../auth/AuthContext.jsx';
import findCurrentLink from './js/findCurrentLink.js';
import prepareLinks from './js/prepareLinks.js';

// How each role is written under the user's name
const roleNames = {
  tutee: 'Tutee',
  tutor: 'Tutor',
  coordinator: 'Faculty Coordinator',
};

// The page that opens when you click the PeerLink logo
const homePages = {
  tutee: '/find-tutors',
  tutor: '/tutor-dashboard',
  coordinator: '/coordinator',
};

// The links in the middle of the bar.
// A link can also have a # (e.g. '/page#section'): it opens the page and scrolls to the
// element with that id (ScrollToTop.jsx does the scrolling).
const roleLinks = {
  tutee: [
    { label: 'Find Tutors', to: '/find-tutors' },
    { label: 'My Sessions', to: '/my-sessions' },
    { label: 'Become a Tutor', to: '/become-a-tutor' },
  ],
  tutor: [
    { label: 'Requests', to: '/tutor-dashboard' },
    { label: 'My Schedule', to: '/tutor/schedule' },
    { label: 'Service Hours', to: '/tutor/service-hours' },
  ],
  coordinator: [
    { label: 'Overview', to: '/coordinator' },
    { label: 'Tutor Applications', to: '/coordinator/applications' },
    { label: 'Session Log', to: '/coordinator/session-log' },
    { label: 'Reports', to: '/coordinator/reports' },
  ],
};

// The links in the menu that opens when you click your name (the user chip).
// Only tutees get "Become a Tutor". Tutors are already approved, so they don't need to apply,
// and coordinators are teachers who review the applications.
const userMenuLinks = {
  tutee: [
    { label: 'Profile & Settings', icon: 'person', to: '/profile' },
    { label: 'Become a Tutor', icon: 'volunteer_activism', to: '/become-a-tutor' },
    { label: 'Safety & Reporting', icon: 'shield', to: '/safety' },
  ],
  tutor: [
    { label: 'Profile & Settings', icon: 'person', to: '/profile' },
    { label: 'Tutor Guidelines', icon: 'menu_book', to: '/guidelines' },
    { label: 'Safety & Reporting', icon: 'shield', to: '/safety' },
  ],
  coordinator: [
    { label: 'Profile & Settings', icon: 'person', to: '/profile' },
    { label: 'Tutor Guidelines', icon: 'menu_book', to: '/guidelines' },
    { label: 'Safety & Reporting', icon: 'shield', to: '/safety' },
  ],
};

// "userKey = role" means: if no userKey is given, use the role
export default function Navbar({ role }) {
  // The current URL, so we know which link to highlight
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  // true = the menu under the user's name is open
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = prepareLinks(roleLinks[role], user);
  const currentLink = findCurrentLink(links, location);
  const menuLinks = prepareLinks(userMenuLinks[role], user);

  // The text under the name, e.g. 'Tutee · Grade 9'. Coordinators don't have a grade.
  // replace() shortens 'Grade 11 SHS' to 'Grade 11', so it fits.
  const roleLabel = user.grade ? roleNames[role] + ' · ' + user.grade.replace(' SHS', '') : roleNames[role];

  // Coordinators have a longer name and more links, so we hide some text when there is no room:
  //   phones  = hide the word "PeerLink" (the logo picture stays)
  //   tablets = hide the name (the initials stay)
  const isCoordinator = role === 'coordinator';
  const logoTextClass = isCoordinator ? 'hidden md:inline ' : '';
  const nameClass = isCoordinator ? 'flex md:hidden lg:flex ' : 'flex ';

  // Look of one link: light blue box with bold navy text if it is the current one.
  // The sides have less space on tablets (px-space-sm), so the user's full name still fits.
  function linkClass(link) {
    const sharedClasses = 'min-h-[44px] flex items-center px-space-sm lg:px-space-md rounded-lg font-label-lg text-label-lg whitespace-nowrap transition-colors';
    if (link === currentLink) return sharedClasses + ' bg-surface-container text-primary font-bold';
    return sharedClasses + ' text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface';
  }

  // Closes the menu when the Escape key is pressed, then goes back to the
  // user chip so keyboard users don't lose their place
  function handleMenuKeyDown(event) {
    if (event.key === 'Escape') {
      setIsMenuOpen(false);
      document.getElementById('user-menu-button').focus();
    }
  }

  function handleSignOut() {
    setIsMenuOpen(false);
    signOut();
    navigate('/login', { replace: true });
  }

  return (
    // "sticky top-0" keeps the bar at the top of the screen while the page scrolls.
    // "z-50" keeps its menu above everything else, even the phone tab bar (z-40).
    <header className="sticky top-0 z-50 bg-surface-container-lowest border-b border-outline-variant">
      <div className="h-16 max-w-[1200px] mx-auto px-gutter-mobile md:px-gutter flex items-center justify-between gap-space-sm">
        {/* Left: logo. The aria-label is what screen readers say, so the image has an empty alt. */}
        <Link aria-label="PeerLink home" className="min-h-[44px] shrink-0 flex items-center gap-space-sm" to={homePages[role]}>
          <img alt="" className="h-8 w-auto object-contain" src={logoIcon} />
          <span className={logoTextClass + 'font-title-md text-title-md text-primary font-bold'}>PeerLink</span>
        </Link>

        {/* Middle: links for this role. Hidden on phones, where BottomNav is used instead. */}
        <nav aria-label="Main" className="hidden md:flex items-center gap-space-xs">
          {links.map((link) => (
            <Link
              key={link.label}
              aria-current={link === currentLink ? 'page' : undefined}
              className={linkClass(link)}
              to={link.to}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: notification bell + the logged-in user */}
        <div className="min-w-0 flex items-center gap-space-sm">
          {/* BACKEND TODO: open the user's notifications, and only show the red dot when some are unread
              (needs a new endpoint, e.g. GET /api/notifications) */}
          <button
            aria-label="Notifications"
            className="relative shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors"
            type="button"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[24px]">notifications</span>
            {/* Small red dot */}
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-error"></span>
          </button>

          {/* User chip: the initials, name and role are a button that opens the menu.
              "truncate" shortens long text with "..." on very small screens. */}
          <div className="relative min-w-0" onKeyDown={handleMenuKeyDown}>
            {/* aria-expanded tells screen readers if the menu is open.
                aria-label is needed because the name is sometimes hidden. */}
            <button
              aria-expanded={isMenuOpen}
              aria-label={user.fullName + ', ' + roleLabel + ', open menu'}
              className="w-full min-h-[44px] flex items-center gap-space-sm rounded-xl text-left hover:bg-surface-container-low transition-colors"
              id="user-menu-button"
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className="w-10 h-10 shrink-0 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg font-bold flex items-center justify-center">
                {user.initials}
              </span>
              <span className={nameClass + 'min-w-0 flex-col'}>
                <span className="font-label-lg text-label-lg text-on-surface truncate">{user.fullName}</span>
                <span className="font-label-md text-label-md font-medium text-on-surface-variant truncate">{roleLabel}</span>
              </span>
              {/* Small arrow. It only shows on screens 390px or wider. On smaller phones it is
                  hidden so the full name fits, but tapping the name still opens the menu. */}
              <span className="hidden min-[390px]:flex shrink-0 text-on-surface-variant">
                <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                  {isMenuOpen ? 'expand_less' : 'expand_more'}
                </span>
              </span>
            </button>

            {isMenuOpen && (
              <>
                {/* Invisible button that covers the whole screen behind the menu, so clicking
                    anywhere outside the menu closes it. tabIndex="-1" makes the Tab key skip it,
                    because keyboard users can press Escape instead. */}
                <button
                  aria-label="Close menu"
                  className="fixed inset-0 cursor-default"
                  tabIndex="-1"
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                ></button>

                {/* The menu. "top-full" puts it right below the user chip. */}
                <div className="absolute right-0 top-full mt-space-sm w-56 p-space-sm rounded-2xl border border-outline-variant bg-surface-container-lowest shadow-lg">
                  {menuLinks.map((link) => (
                    <Link
                      key={link.label}
                      className="min-h-[44px] px-space-sm flex items-center gap-space-sm rounded-lg font-label-lg text-label-lg text-on-surface hover:bg-surface-container-low transition-colors"
                      to={link.to}
                      // Also close the menu, in case we are already on that page
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-primary">{link.icon}</span>
                      {link.label}
                    </Link>
                  ))}
                  <div className="my-space-xs border-t border-outline-variant"></div>
                  <button
                    className="w-full min-h-[44px] px-space-sm flex items-center gap-space-sm rounded-lg font-label-lg text-label-lg text-on-surface hover:bg-surface-container-low transition-colors"
                    type="button"
                    onClick={handleSignOut}
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-primary">logout</span>
                    Log out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}