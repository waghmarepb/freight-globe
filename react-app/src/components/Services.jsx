import { SERVICES, serviceHref } from '../data/services.js';
import { SERVICE_ICONS } from '../data/serviceIcons.jsx';

export default function Services() {
  return (
    <section className="track" id="services">
      <div className="scene" id="scene">
        <video
          id="clip"
          muted
          playsInline
          preload="auto"
          poster="/assets/2307e4bf-be39-42b4-b579-e168aeccabf0.jpg"
        ></video>
        <div className="cbrand" id="cbrand" aria-hidden="true">
          <img className="cb-w" src="/assets/brand/container-brand-white.png" alt="" />
          <img className="cb-c" src="/assets/brand/container-brand-color.png" alt="" />
        </div>
        <div className="giant" id="giant">Our services</div>
        <div className="speed" id="speed"><span id="kmh">00</span> KM/H</div>
        <div className="band">
          <div className="strip" id="strip">
            <div className="lead">
              <h2>
                Our <br />services. <br /><b>One group.</b>
              </h2>
              <div className="cols">
                <p>
                  With Navixpress, you get logistics solutions precisely tailored to your individual
                  requirements. Owing to years of experience and a committed team, our solutions are designed
                  to cover every aspect of the Logistics Supply Chain with redundancies built in for any
                  exigencies.
                </p>
                <p>
                  Air Freight, Ocean Freight, Warehousing, Customs Brokerage, Inland Transportation,
                  Door-To-Door Delivery and Project Logistics—delivered with personal attention.
                </p>
              </div>
            </div>
            <div className="cards">
              {SERVICES.map((c) => (
                <article className="card" key={c.slug}>
                  <a className="card-link" href={serviceHref(c.slug)}>
                    <svg viewBox="0 0 38 38" aria-hidden="true">{SERVICE_ICONS[c.slug]}</svg>
                    <h3>
                      {c.titleLines[0]}
                      {c.titleLines[0].endsWith('-') ? '' : ' '}
                      <br />
                      {c.titleLines[1]}
                    </h3>
                    <p>{c.cardText}</p>
                    <span className="card-more mono">View details →</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
          <a className="spill" href="#/sectors">Deals in sectors</a>
        </div>
      </div>
    </section>
  );
}