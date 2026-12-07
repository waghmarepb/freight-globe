/** About section markup; scroll reveals mount from App.jsx via #about */
const STATS = [
  { to: '7', fmt: 'i', suf: '', text: '7', caption: 'Core logistics services' },
  { to: '12', fmt: 'i', suf: '', text: '12', caption: 'Industry sectors' },
  { to: '2', fmt: 'i', suf: '', text: '2', caption: 'Locations — Mumbai & Pune' },
  { fmt: 'raw', text: 'ISO', caption: '9001 :2015 certified' },
  { fmt: 'raw', text: '24/7', caption: 'Shipment tracking' },
];

const COMMITMENTS = [
  'Customer is always at the priority of our business.',
  "Navixpress commitment to customer's goods safety.",
  'No hidden cost while providing the quotation.',
  'Engagement with government initiatives and personnel for safe goods and payment transitions.',
  'Full track of shipment from pickup of material till delivery, at any point of time.',
  'Best solutions for logistics and safety to minimize future losses.',
  'Full support at the beginning, middle of transport clearance, delivery and after-delivery documents.',
  'Our best effort for on-time delivery of customer material.',
];

export default function Stats() {
  return (
    <section className="stats" id="about">
      <div className="stats-frame">
        <div className="stats-main">
          <div className="pin">
            <div className="ph sv">
              <i></i>
            </div>
            <h2 className="big">
              <span className="ln sv">Customer</span>
              <span className="ln sv">service on</span>
              <span className="ln sv">top priority</span>
            </h2>
          </div>
          <div className="col">
            <div className="intro sv">
              <p>
                Navixpress Logistics LLP is one of the fastest growing global logistics service providers.
                We offer customized services such as ocean freight, air freight and land transportation.
                Navixpress growth and success are built on a strong foundation of service excellence.
              </p>
              <p>
                Our highly experienced team of logistics specialists have the flexibility of a smaller team
                combined with the skills required to expertly handle the most complex logistics problems.
              </p>
              <p>
                Our mission is to be an industry leading professional logistics—smooth, reliable—providing
                customised services to customers with personal attention. Navixpress&apos;s guiding philosophy,
                &ldquo;One window Solution to customer,&rdquo; powers our drive in keeping the Customer at the
                core of everything we do.
              </p>
            </div>
            <div className="commitments-block">
              <p className="commitments-kicker">Our commitments to you</p>
              <ul className="commitments" aria-label="Customer commitments">
                {COMMITMENTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="links">
                <a href="#/services">Our services</a>
                <a href="#contact">Contact us</a>
              </div>
            </div>
          </div>
        </div>
        <div className="stats-nums-wrap">
          <ul className="nums">
            {STATS.map((s) => (
              <li key={s.caption}>
                <span className="n" data-to={s.to} data-fmt={s.fmt} data-suf={s.suf ?? ''}>
                  {s.text}
                </span>
                <span className="c">{s.caption}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}