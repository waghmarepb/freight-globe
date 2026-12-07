import { useEffect } from 'react';
import ServiceShell from '../components/services/ServiceShell.jsx';
import { SERVICES, serviceHref } from '../data/services.js';

export default function ServicesIndex() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <ServiceShell title="Our services">
      <section className="stats service-doc catalog-doc service-index-page" aria-labelledby="services-index-title">
        <div className="stats-frame">
          <div className="service-index-head">
            <p className="over">One window solution</p>
            <h1 className="big" id="services-index-title">
              <span className="ln">Our</span>
              <span className="ln">services</span>
            </h1>
            <p className="service-lead service-lead-wide">
              Seven integrated disciplines — air, ocean, warehousing, customs, inland, door-to-door,
              and project logistics — delivered with personal attention from Mumbai and Pune.
            </p>
          </div>

          <ul className="service-index-grid">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <a className="service-index-tile" href={serviceHref(s.slug)}>
                  <span className="ph service-ph">
                    <img src={s.image} alt="" width={640} height={360} loading="lazy" decoding="async" />
                  </span>
                  <span className="service-index-tile-body">
                    <span className="commitments-kicker">{s.name}</span>
                    <span className="service-index-blurb">{s.tagline}</span>
                    <span className="service-index-go mono">View details →</span>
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