// BottomNav - the tab bar at the bottom of the screen, for phones only.
// On bigger screens it is hidden, because the Navbar shows the links instead.
//
// Props:
//   role    = 'tutee', 'tutor' or 'coordinator' (decides which tabs are shown)
//   userKey = (optional) which user is logged in. Only the Profile page uses it (see Navbar.jsx).
//
// Example: <BottomNav role="tutee" />
//
// This bar covers the bottom 64px (h-16) of the screen. Every page that uses it
// needs "pb-16 md:pb-0" on its outer <div>, so the bar never hides the end of the page.
import { Link, useLocation } from 'react-router-dom';
import findCurrentLink from './findCurrentLink.js';
import prepareLinks from './prepareLinks.js';
import { useAuth } from '../auth/AuthContext.jsx';

// The tabs for each role. `icon` is a Material Symbols icon name.
// Links with a # open a page and scroll to one section of it (see Navbar.jsx).
const roleTabs = {
  tutee: [
    { label: 'Find Tutors', icon: 'search', to: '/find-tutors' },
    { label: 'My Sessions', icon: 'calendar_month', to: '/my-sessions' },
    { label: 'Profile', icon: 'person', to: '/profile' },
    // Only tutees get this tab. Tutors are already approved, so they don't need to apply,
    // and coordinators are teachers who review the applications.
    { label: 'Be a Tutor', icon: 'volunteer_activism', to: '/become-a-tutor' },
  ],
  tutor: [
    { label: 'Requests', icon: 'inbox', to: '/tutor-dashboard' },
    // TODO: there is no My Schedule page yet, so this opens the availability grid on the dashboard
    { label: 'My Schedule', icon: 'calendar_month', to: '/tutor-dashboard#availability-section' },
    { label: 'Profile', icon: 'person', to: '/profile' },
  ],
  // Same four links as the coordinator's Navbar ("Applications" is shorter, so it fits).
  // Coordinators open their profile by tapping their name at the top.
  coordinator: [
    { label: 'Overview', icon: 'dashboard', to: '/coordinator' },
    { label: 'Applications', icon: 'how_to_reg', to: '/coordinator#applications' },
    // TODO: there are no Session Log and Reports pages yet, so these open sections of the Overview page
    { label: 'Session Log', icon: 'list_alt', to: '/coordinator#session-log' },
    { label: 'Reports', icon: 'bar_chart', to: '/coordinator#reports' },
  ],
};

// The bar has one equal column for each tab: 3 tabs = 3 columns, 4 tabs = 4 columns.
// Write the full class names here. Tailwind can't find names made from pieces, like 'grid-cols-' + 4.
const columnClasses = {
  3: 'grid-cols-3',
  4: 'grid-cols-4',
};

// "userKey = role" means: if no userKey is given, use the role
export default function BottomNav({ role }) {
  // The current URL, so we know which tab to highlight
  const location = useLocation();
  const { user } = useAuth();

  // Pick the tabs for this role, and find the current one
  const tabs = prepareLinks(roleTabs[role], user);
  const currentTab = findCurrentLink(tabs, location);

  // Look of one tab: navy and bold if it is the current one, gray if not
  function tabClass(tab) {
    const sharedClasses = 'flex flex-col items-center justify-center gap-0.5 font-label-md text-label-md transition-colors';
    if (tab === currentTab) return sharedClasses + ' text-primary font-bold';
    return sharedClasses + ' text-on-surface-variant font-medium hover:text-on-surface';
  }

  return (
    // "md:hidden" hides this bar on tablets and computers
    <nav
      aria-label="Main"
      className={'md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 grid bg-surface-container-lowest border-t border-outline-variant ' + columnClasses[tabs.length]}
    >
      {tabs.map((tab) => (
        <Link
          key={tab.label}
          aria-current={tab === currentTab ? 'page' : undefined}
          className={tabClass(tab)}
          to={tab.to}
        >
          {/* aria-hidden: screen readers should read the label, not the icon's name */}
          <span aria-hidden="true" className="material-symbols-outlined text-[24px]">{tab.icon}</span>
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
