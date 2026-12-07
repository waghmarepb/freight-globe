import { useEffect, useState } from 'react';

const LEGAL_RE = /^#\/(legal|privacy|terms)$/;

export function parseLegalRoute(hash = window.location.hash) {
  const match = hash.match(LEGAL_RE);
  return match ? match[1] : null;
}

export default function useLegalRoute() {
  const [route, setRoute] = useState(() => parseLegalRoute());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseLegalRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route) window.scrollTo(0, 0);
  }, [route]);

  return route;
}