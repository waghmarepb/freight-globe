import { COMPANY } from '../data/company.js';

const SERVICES = [
  'Air Freight',
  'Ocean Freight',
  'Warehousing',
  'Customs Brokerage',
  'Inland Transportation',
  'Door-To-Door Delivery',
  'Project Logistics',
];

const REGISTRATION = [
  { label: 'GST', value: COMPANY.gst },
  { label: 'PAN', value: COMPANY.pan },
  { label: 'TAN', value: COMPANY.tan },
  { label: 'CIN', value: COMPANY.cin },
];

export default function Contact() {
  const year = new Date().getFullYear();
  return (
    <footer className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-top">
          <div className="contact-id">
            <a className="contact-brand" href="#top" aria-label={`${COMPANY.name} — back to top`}>
              <img src="/assets/logo/logo.png" width={1249} height={815} alt={COMPANY.name} />
            </a>
            <div>
              <h2 className="contact-company">{COMPANY.name}</h2>
              <p className="contact-iso mono">{COMPANY.iso}</p>
            </div>
          </div>
          <div className="contact-cta">
            <a className="cbtn cbtn-pri" href={`mailto:${COMPANY.email}`}>Email us</a>
            <a className="cbtn" href={`tel:${COMPANY.phoneTel}`}>{COMPANY.phone}</a>
          </div>
        </div>

        <div className="contact-main">
          <section className="contact-col" aria-labelledby="office-heading">
            <h3 id="office-heading" className="contact-label">Registered office</h3>
            <address className="contact-text">{COMPANY.registeredOffice}</address>
            <p className="contact-sub">Our presence</p>
            <ul className="contact-chips">
              {COMPANY.presence.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>

          <nav className="contact-col" aria-labelledby="services-heading">
            <h3 id="services-heading" className="contact-label">Services</h3>
            <ul className="contact-links">
              {SERVICES.map((s) => (
                <li key={s}>
                  <a href="#services">{s}</a>
                </li>
              ))}
            </ul>
          </nav>

          <section className="contact-col" aria-labelledby="reach-heading">
            <h3 id="reach-heading" className="contact-label">Contact</h3>
            <dl className="contact-dl">
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd><a href={`tel:${COMPANY.phoneTel}`}>{COMPANY.phone}</a></dd>
              </div>
              <div>
                <dt>Web</dt>
                <dd><a href={COMPANY.webUrl} target="_blank" rel="noopener noreferrer">{COMPANY.web}</a></dd>
              </div>
            </dl>
          </section>

          <section className="contact-col" aria-labelledby="reg-heading">
            <h3 id="reg-heading" className="contact-label">Company details</h3>
            <dl className="contact-reg mono">
              {REGISTRATION.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <div className="contact-bottom">
          <p className="contact-copy">© {year} {COMPANY.name}. All rights reserved.</p>
          <ul className="contact-legal-list" aria-label="Legal pages">
            <li><a href="#/legal">Legal notice</a></li>
            <li><a href="#/privacy">Privacy policy</a></li>
            <li><a href="#/terms">Terms of service</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
