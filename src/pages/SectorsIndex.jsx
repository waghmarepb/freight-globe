import { useEffect } from 'react';
import ServiceShell from '../components/services/ServiceShell.jsx';
import { SECTORS, sectorHref } from '../data/sectors.js';

export default function SectorsIndex() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <ServiceShell title="Industry sectors">
      <section className="stats service-doc catalog-doc service-index-page" aria-labelledby="sectors-index-title">
        <div className="stats-frame">
          <div className="service-index-head">
            <p className="over">Deals in sectors</p>
            <h1 className="big" id="sectors-index-title">
              <span className="ln">We deals</span>
              <span className="ln">in sectors</span>
            </h1>
            <p className="service-lead service-lead-wide">
              Navixpress designs logistics around your industry — compliant, visible, and resilient from
              origin through delivery across Mumbai, Pune, and international lanes.
            </p>
          </div>

          <ul className="service-index-grid">
            {SECTORS.map((s) => (
              <li key={s.slug}>
                <a className="service-index-tile" href={sectorHref(s.slug)}>
                  <span className="ph service-ph">
                    <img src={s.image} alt="" width={640} height={360} loading="lazy" decoding="async" />
                  </span>
                  <span className="service-index-tile-body">
                    <span className="commitments-kicker">{s.name}</span>
                    <span className="service-index-blurb">{s.tagline}</span>
                    <span className="service-index-go mono">View sector →</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </ServiceShell>
  );
}