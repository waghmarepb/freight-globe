import { useLayoutEffect } from 'react';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Services from './components/Services.jsx';
import Sectors from './components/Sectors.jsx';
import Contact from './components/Contact.jsx';
import LegalNotice from './pages/LegalNotice.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import TermsOfService from './pages/TermsOfService.jsx';
import ServicePage from './pages/ServicePage.jsx';
import ServiceNotFound from './pages/ServiceNotFound.jsx';
import ServicesIndex from './pages/ServicesIndex.jsx';
import SectorPage from './pages/SectorPage.jsx';
import SectorNotFound from './pages/SectorNotFound.jsx';
import SectorsIndex from './pages/SectorsIndex.jsx';
import useAppRoute from './hooks/useAppRoute.js';
import { getServiceBySlug } from './data/services.js';
import { getSectorBySlug } from './data/sectors.js';
import { initFreightScene } from './lib/freightScene.js';
import { mountStatsReveal } from './lib/statsReveal.js';

const LEGAL_PAGES = {
  legal: LegalNotice,
  privacy: PrivacyPolicy,
  terms: TermsOfService,
};

export default function App() {
  const route = useAppRoute();

  const isHome = !route;
  const LegalPage = route?.type === 'legal' ? LEGAL_PAGES[route.key] : null;
  const service = route?.type === 'service' ? getServiceBySlug(route.slug) : null;
  const sector = route?.type === 'sector' ? getSectorBySlug(route.slug) : null;

  useLayoutEffect(() => {
    if (!isHome) return undefined;
    const statsRoot = document.getElementById('about');
    const cleanupStats = statsRoot ? mountStatsReveal(statsRoot) : () => {};
    let cleanupScene = () => {};
    try {
      cleanupScene = initFreightScene();
    } catch (err) {
      console.error('[freight-globe] initFreightScene failed', err);
    }
    return () => {
      cleanupStats();
      cleanupScene();
    };
  }, [isHome]);

  if (LegalPage) return <LegalPage />;
  if (route?.type === 'services') return <ServicesIndex />;
  if (route?.type === 'service') {
    return service ? <ServicePage service={service} /> : <ServiceNotFound />;
  }
  if (route?.type === 'sectors') return <SectorsIndex />;
  if (route?.type === 'sector') {
    return sector ? <SectorPage sector={sector} /> : <SectorNotFound />;
  }

  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Sectors />
      <Contact />
    </>
  );
}