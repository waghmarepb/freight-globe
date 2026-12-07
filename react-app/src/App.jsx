import { useLayoutEffect } from 'react';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Services from './components/Services.jsx';
import Sectors from './components/Sectors.jsx';
import Contact from './components/Contact.jsx';
import LegalNotice from './pages/LegalNotice.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import TermsOfService from './pages/TermsOfService.jsx';
import useLegalRoute from './hooks/useLegalRoute.js';
import { initFreightScene } from './lib/freightScene.js';

const LEGAL_PAGES = {
  legal: LegalNotice,
  privacy: PrivacyPolicy,
  terms: TermsOfService,
};

export default function App() {
  const legalRoute = useLegalRoute();
  const LegalPage = legalRoute ? LEGAL_PAGES[legalRoute] : null;

  useLayoutEffect(() => {
    if (LegalPage) return undefined;
    return initFreightScene();
  }, [LegalPage]);

  if (LegalPage) return <LegalPage />;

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