import { SECTORS, sectorHref } from '../data/sectors.js';

export default function Sectors() {
  return (
    <section className="sectors" id="sectors">
      <div className="sectors-inner">
        <p className="sectors-over mono">Deals in sectors</p>
        <h2 className="sectors-title">We Deals In Sectors</h2>
        <p className="sectors-lede">
          With Navixpress, you get logistics solutions precisely tailored to your individual requirements.
          Owing to years of experience and a committed team, our solutions are designed to cover every aspect
          of the Logistics Supply Chain with redundancies built in for any exigencies.
        </p>
        <ul className="sectors-grid">
          {SECTORS.map((s) => (
            <li key={s.slug}>
              <a className="sectors-link" href={sectorHref(s.slug)}>
                {s.name}
              </a>
            </li>
          ))}
        </ul>
        <p className="sectors-presence">
          <strong>Our presence — India:</strong> Mumbai, Pune ·{' '}
          <a className="sectors-all" href="#/sectors">View all sector pages</a>
        </p>
      </div>
    </section>
  );
}