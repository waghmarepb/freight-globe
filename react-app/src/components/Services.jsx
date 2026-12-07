const CARDS = [
  {
    title: ['Air', 'Freight'],
    text: 'Air Freight — customized global air movement as part of our integrated logistics network.',
    icon: <path d="M4 22l8 1 7-6-9-9 3-1 13 7 6-5c2-1 4 0 3 2l-5 6 3 14-2 2-8-10-6 5 1 6-2 1-4-7-7-4z" />,
  },
  {
    title: ['Ocean', 'Freight'],
    text: 'Ocean Freight — sea freight solutions across trade lanes with service excellence at the core.',
    icon: (
      <>
        <path d="M4 24h30l-4 8H8z" />
        <path d="M9 24V14h18v10M14 14V8h8v6M4 35c2 0 3-1 5-1s3 1 5 1 3-1 5-1 3 1 5 1 3-1 5-1 3 1 5 1" />
      </>
    ),
  },
  {
    title: ['Ware-', 'housing'],
    text: 'Warehousing — storage and handling aligned with your wider supply chain needs.',
    icon: (
      <>
        <path d="M3 15L19 5l16 10v19H3z" />
        <path d="M9 34V20h20v14M9 25h20M9 30h20" />
      </>
    ),
  },
  {
    title: ['Customs', 'Brokerage'],
    text: 'Customs Brokerage — clearance support through transport, delivery and documentation.',
    icon: (
      <>
        <path d="M9 4h14l7 7v23H9z" />
        <path d="M23 4v7h7M14 22l4 4 7-8" />
      </>
    ),
  },
  {
    title: ['Inland', 'Transportation'],
    text: 'Inland Transportation — land transportation connecting ports, airports and destinations.',
    icon: (
      <>
        <path d="M6 28h22v4H6zM8 28v-8h16v8M12 20V14h8v6" />
        <circle cx="11" cy="32" r="2" />
        <circle cx="23" cy="32" r="2" />
      </>
    ),
  },
  {
    title: ['Door-To-', 'Door Delivery'],
    text: 'Door-To-Door Delivery — one window coordination from origin through final delivery.',
    icon: (
      <>
        <path d="M6 10h12v18H6z" />
        <path d="M18 16h10v12H18zM10 28v6M22 28v6" />
      </>
    ),
  },
  {
    title: ['Project', 'Logistics'],
    text: 'Project Logistics — engineered moves for oversized and complex cargo requirements.',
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
        {/* Navixpress branding painted on the container's long side; positioned frame by frame in freightScene.js */}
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
              {CARDS.map((c) => (
                <article className="card" key={c.title.join(' ')}>
                  <svg viewBox="0 0 38 38">{c.icon}</svg>
                  <h3>
                    {c.title[0]}
                    {c.title[0].endsWith('-') ? '' : ' '}
                    <br />
                    {c.title[1]}
                  </h3>
                  <p>{c.text}</p>
                </article>
              ))}
            </div>
          </div>
          <a className="spill" href="#sectors">Deals in sectors</a>
        </div>
      </div>
    </section>
  );
}