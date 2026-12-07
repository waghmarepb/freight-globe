import { COMPANY } from '../data/company.js';

const REGISTRATION = [
  { label: 'TAN No', value: COMPANY.tan },
  { label: 'PAN No', value: COMPANY.pan },
  { label: 'GST No', value: COMPANY.gst },
  { label: 'CIN', value: COMPANY.cin },
];

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-top">
          <div className="contact-brand">
            <img src="/assets/logo/logo.png" width={200} height={50} alt="" />
          </div>
          <div className="contact-identity">
            <h2 className="contact-company">{COMPANY.name}</h2>
            <p className="contact-iso">{COMPANY.iso}</p>
          </div>
        </div>

        <div className="contact-main">
          <section className="contact-panel" aria-labelledby="office-heading">
            <h3 id="office-heading" className="contact-label">
              Registered Office
            </h3>
            <p className="contact-text">{COMPANY.registeredOffice}</p>
          </section>

          <section className="contact-panel" aria-labelledby="presence-heading">
            <h3 id="presence-heading" className="contact-label">
              Our Presence
            </h3>
            <p className="contact-text">
              {COMPANY.presence.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
          </section>

          <section className="contact-panel" aria-labelledby="reach-heading">
            <h3 id="reach-heading" className="contact-label">
              Contact
            </h3>
            <dl className="contact-dl">
              <div>
                <dt>Web</dt>
                <dd>
                  <a href={COMPANY.webUrl} target="_blank" rel="noopener noreferrer">
                    {COMPANY.web}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>
                  <a href={`tel:${COMPANY.phoneTel}`}>{COMPANY.phone}</a>
                </dd>
              </div>
            </dl>
          </section>
        </div>

        <div className="contact-bottom">
          <div className="contact-reg" aria-label="Registration details">
            {REGISTRATION.map(({ label, value }) => (
              <p key={label} className="contact-reg-item mono">
                <span className="contact-reg-label">{label}:-</span> {value}
              </p>
            ))}
          </div>

          <div className="contact-legal-wrap">
            <p className="contact-label contact-legal-heading">Legal</p>
            <ul className="contact-legal-list mono" aria-label="Legal pages">
              <li>
                <a href="#/legal">Legal notice</a>
              </li>
              <li>
                <a href="#/privacy">Privacy policy</a>
              </li>
              <li>
                <a href="#/terms">Terms of service</a>
              </li>
            </ul>
          </div>
        </div>

        <p className="contact-thanks" aria-hidden="true">
          Thank you
        </p>
      </div>
    </footer>
  );
}