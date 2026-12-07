const CARDS = [
  {
    title: ['Air', 'freight'],
    text: 'Express, priority and deferred options across global lanes, booked and tracked end to end.',
    icon: <path d="M4 22l8 1 7-6-9-9 3-1 13 7 6-5c2-1 4 0 3 2l-5 6 3 14-2 2-8-10-6 5 1 6-2 1-4-7-7-4z" />,
  },
  {
    title: ['Ocean', 'freight'],
    text: 'FCL and LCL sailings on every major trade lane, with carrier choice based on cost and transit time.',
    icon: (
      <>
        <path d="M4 24h30l-4 8H8z" />
        <path d="M9 24V14h18v10M14 14V8h8v6M4 35c2 0 3-1 5-1s3 1 5 1 3-1 5-1 3 1 5 1 3-1 5-1 3 1 5 1" />
      </>
    ),
  },
  {
    title: ['Customs', 'brokerage'],
    text: 'Licensed in-house brokers for classification, duties and inspections, so goods clear first time.',
    icon: (
      <>
        <path d="M9 4h14l7 7v23H9z" />
        <path d="M23 4v7h7M14 22l4 4 7-8" />
      </>
    ),
  },
  {
    title: ['Warehousing', 'and 3PL'],
    text: 'Bonded and general storage, pick and pack, and distribution that plugs straight into transport.',
    icon: (
      <>
        <path d="M3 15L19 5l16 10v19H3z" />
        <path d="M9 34V20h20v14M9 25h20M9 30h20" />
      </>
    ),
  },
  {
    title: ['Project', 'cargo'],
    text: 'Oversized and heavy-lift moves, engineered, permitted and escorted from factory to foundation.',
    icon: (
      <>
        <path d="M19 3v8M15 11h8M19 11v5a3 3 0 1 1-3 3" />
        <path d="M8 24h22v10H8zM8 24l4-3h14l4 3" />
      </>
    ),
  },
];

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
        <div className="giant" id="giant">Our services</div>
        <div className="speed" id="speed"><span id="kmh">00</span> KM/H</div>
        <div className="band">
          <div className="strip" id="strip">
            <div className="lead">
              <h2>
                Everything your<br />freight needs.<br /><b>Under one group.</b>
              </h2>
              <div className="cols">
                <p>
                  From air to sea, from customs clearance to the last mile, we bring decades of practice to
                  every freight discipline.
                </p>
                <p>
                  One integrated network means one partner, one point of contact and full visibility from
                  origin to destination.
                </p>
              </div>
            </div>
            <div className="cards">
              {CARDS.map((c) => (
                <article className="card" key={c.title.join(' ')}>
                  <svg viewBox="0 0 38 38">{c.icon}</svg>
                  <h3>{c.title[0]}<br />{c.title[1]}</h3>
                  <p>{c.text}</p>
                </article>
              ))}
            </div>
          </div>
          <a className="spill" href="#services">Our services</a>
        </div>
      </div>
    </section>
  );
}
