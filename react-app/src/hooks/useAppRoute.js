import { useEffect, useState } from 'react';

const LEGAL_RE = /^#\/(legal|privacy|terms)$/;
const SERVICE_INDEX_RE = /^#\/services\/?$/;
const SERVICE_RE = /^#\/services\/([a-z0-9-]+)$/;
const SECTOR_INDEX_RE = /^#\/sectors\/?$/;
const SECTOR_RE = /^#\/sectors\/([a-z0-9-]+)$/;

/** @returns {null | { type: 'legal', key: string } | { type: 'services' } | { type: 'service', slug: string } | { type: 'sectors' } | { type: 'sector', slug: string }} */
export function parseAppRoute(hash = window.location.hash) {
  const legal = hash.match(LEGAL_RE);
  if (legal) return { type: 'legal', key: legal[1] };
  if (SERVICE_INDEX_RE.test(hash)) return { type: 'services' };
  const service = hash.match(SERVICE_RE);
  if (service) return { type: 'service', slug: service[1] };
  if (SECTOR_INDEX_RE.test(hash)) return { type: 'sectors' };
  const sector = hash.match(SECTOR_RE);
  if (sector) return { type: 'sector', slug: sector[1] };
  return null;
}

/** @deprecated use parseAppRoute */
export function parseLegalRoute(hash = window.location.hash) {
  const route = parseAppRoute(hash);
  return route?.type === 'legal' ? route.key : null;
}

export default function useAppRoute() {
  const [route, setRoute] = useState(() => parseAppRoute());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseAppRoute());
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