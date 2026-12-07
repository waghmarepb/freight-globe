const STATS = [
  { to: '2500', fmt: 'k', suf: '+', text: '2 500+', caption: 'Shipments per month' },
  { to: '98.2', fmt: 'd1', suf: '%', text: '98.2%', caption: 'On-time delivery rate' },
  { to: '8', fmt: 'i', suf: '+', text: '8+', caption: 'Years in operation' },
  { to: '60', fmt: 'i', suf: '+', text: '60+', caption: 'Countries on our network' },
  { fmt: 'raw', text: '24/7', caption: 'Live shipment tracking' },
];

export default function Stats() {
  return (
    <section className="stats" id="about">
      <div className="pin">
        <div className="ph sv"><i></i></div>
        <h2 className="big">
          <span className="ln sv">We move</span>
          <span className="ln sv">freight.</span>
          <span className="ln sv">We own</span>
          <span className="ln sv">the outcome.</span>
        </h2>
      </div>
      <div className="col">
        <div className="intro sv">
          <p>With every service under one roof, your supply chain moves the way your business demands.</p>
          <p>
            From ocean to air, road to rail, we bring together global reach, local expertise and
            technology-driven solutions to keep your cargo moving.
          </p>
          <div className="links">
            <a href="#services">Our services</a>
            <a href="#top">Our network</a>
          </div>
        </div>
        <ul className="nums">
          {STATS.map((s) => (
            <li key={s.caption}>
              <span className="n" data-to={s.to} data-fmt={s.fmt} data-suf={s.suf}>{s.text}</span>
              <span className="c">{s.caption}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
