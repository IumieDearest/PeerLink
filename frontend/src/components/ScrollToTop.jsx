// ScrollToTop - when you open a new page, start at the top
// (or at the #section in the URL, e.g. /#faq).
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  // `key` is different every time a link is clicked, even if the URL stays the same.
  // We watch it too, so clicking "My Schedule" a second time scrolls there again.
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      // Scroll to the section with that id, e.g. <section id="faq">
      const section = document.getElementById(hash.slice(1));
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
}
