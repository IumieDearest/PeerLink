// NotFoundPage - shown when a URL doesn't match any page.
// Route: * (any URL that is not in App.jsx)
//
// It has no Navbar or BottomNav, because we don't know if the visitor is logged in
// or which role they have.
import { Link } from 'react-router-dom';
import logoIcon from '../assets/peerlink-icon.png';

export default function NotFoundPage() {
  return (
    <main className="min-h-screen px-gutter-mobile py-space-xl bg-surface text-on-surface font-body-md antialiased flex flex-col items-center justify-center gap-space-lg text-center">
      {/* Logo */}
      <div className="flex items-center gap-space-sm">
        <img alt="" className="h-10 w-auto object-contain" src={logoIcon} />
        <span className="font-headline-sm text-headline-sm text-primary font-bold">PeerLink</span>
      </div>

      {/* Icon and message */}
      <div className="w-24 h-24 rounded-full bg-surface-container text-primary flex items-center justify-center">
        <span aria-hidden="true" className="material-symbols-outlined text-[48px]">explore_off</span>
      </div>
      <div className="max-w-md">
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary">We can't find that page</h1>
        <p className="mt-space-sm font-body-md text-body-md text-on-surface-variant">
          The link may be wrong, or the page may have moved. Don't worry, let's get you back on track.
        </p>
      </div>

      <Link
        className="min-h-[48px] px-space-lg rounded-xl bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg font-bold flex items-center justify-center gap-space-sm transition-colors"
        to="/"
      >
        <span aria-hidden="true" className="material-symbols-outlined text-[20px]">home</span>
        Go to Home
      </Link>
    </main>
  );
}
