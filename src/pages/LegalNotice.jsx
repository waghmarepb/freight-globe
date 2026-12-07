import LegalShell from '../components/legal/LegalShell.jsx';
import { COMPANY } from '../data/company.js';

export default function LegalNotice() {
  return (
    <LegalShell title="Legal notice">
      <p className="legal-updated">Company information as per our corporate registration records.</p>

      <section>
        <h2>Company</h2>
        <p>
          <strong>{COMPANY.name}</strong>
          <br />
          {COMPANY.iso}
        </p>
      </section>

      <section>
        <h2>Registered office</h2>
        <p>{COMPANY.registeredOffice}</p>
      </section>

      <section>
        <h2>Our presence</h2>
        <p>
          {COMPANY.presence[0]}
          <br />
          {COMPANY.presence[1]}
          <br />
          {COMPANY.presence[2]}
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <ul className="legal-list">
          <li>
            Web:{' '}
            <a href={COMPANY.webUrl} target="_blank" rel="noopener noreferrer">
              {COMPANY.web}
            </a>
          </li>
          <li>
            Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </li>
          <li>
            Phone: <a href={`tel:${COMPANY.phoneTel}`}>{COMPANY.phone}</a>
          </li>
        </ul>
      </section>

      <section>
        <h2>Registration</h2>
        <ul className="legal-list mono">
          <li>TAN No:- {COMPANY.tan}</li>
          <li>PAN No:- {COMPANY.pan}</li>
          <li>GST No:- {COMPANY.gst}</li>
          <li>CIN:- {COMPANY.cin}</li>
        </ul>
      </section>

      <section>
        <h2>Disclaimer</h2>
        <p>
          Information on this website is provided for general business correspondence. Quotes, service
          levels and transit times are confirmed in writing per shipment. Navixpress Logistics LLP is not
          liable for typographical errors on this site.
        </p>
      </section>
    </LegalShell>
  );
}