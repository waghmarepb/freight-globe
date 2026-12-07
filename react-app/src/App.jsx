import { useLayoutEffect } from 'react';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Services from './components/Services.jsx';
import { initFreightScene } from './lib/freightScene.js';

export default function App() {
  // The globe, horizon glow, video scrub and reveal animations run imperatively on the
  // mounted markup, exactly as the original page did. Cleanup handles unmount/HMR.
  useLayoutEffect(() => initFreightScene(), []);

  return (
    <>
      <Hero />
      <Stats />
      <Services />
    </>
  );
}
