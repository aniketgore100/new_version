import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Starts each new page at the top, or at the #section in the URL. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
