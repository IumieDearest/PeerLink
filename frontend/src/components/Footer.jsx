// Footer - the school information at the bottom of the newer logged-in pages.
// Example: <Footer />
import { Link } from 'react-router-dom';
import logoIcon from '../assets/peerlink-icon.png';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low mt-margin">
      <div className="max-w-[1200px] mx-auto px-gutter-mobile md:px-gutter py-space-xl flex flex-col md:flex-row items-center justify-between gap-space-lg text-center md:text-left">
        <div className="flex flex-col gap-space-xs">
          <div className="flex items-center justify-center md:justify-start gap-space-sm">
            <img alt="" className="h-8 w-auto object-contain" src={logoIcon} />
            <span className="font-title-sm text-title-sm text-primary font-bold">USPF PeerLink</span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            University of Southern Philippines Foundation • Basic Education Department (JHS & SHS) • Free Peer Academic Assistance Program
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-space-md font-label-md text-label-md text-on-surface-variant">
          <span className="bg-surface-container px-space-md py-space-xs rounded-full text-on-surface">Republic Act 10173 Verified</span>
          <Link className="hover:text-primary hover:underline" to="/safety">Safety &amp; Reporting</Link>
          <Link className="hover:text-primary hover:underline" to="/guidelines">Tutor Guidelines</Link>
          <span>Cebu City Campus</span>
          <span>Peer-to-Peer Academic Assistance</span>
        </div>
      </div>
    </footer>
  );
}