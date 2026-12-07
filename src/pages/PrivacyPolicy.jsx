import LegalShell from '../components/legal/LegalShell.jsx';
import { COMPANY } from '../data/company.js';

export default function PrivacyPolicy() {
  return (
    <LegalShell title="Privacy policy">
      <p className="legal-updated">Last updated: December 2025</p>

      <section>
        <h2>Who we are</h2>
        <p>
          {COMPANY.name} ({COMPANY.iso}) operates this website and provides logistics services. Our
          registered office is {COMPANY.registeredOffice}. For privacy questions, contact{' '}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
        </p>
      </section>

      <section>
        <h2>Information we collect</h2>
        <p>We may collect information you provide when you:</p>
        <ul className="legal-list">
          <li>Request a quote or book a shipment</li>
          <li>Contact us by email, phone or forms on this site</li>
          <li>Subscribe to updates about our services</li>
        </ul>
        <p>
          This can include name, company, contact details, shipment origin and destination, commodity
          descriptions, and documents required for customs or transport.
        </p>
      </section>

      <section>
        <h2>How we use information</h2>
        <ul className="legal-list">
          <li>Providing and managing logistics, customs and related services</li>
          <li>Quoting, booking, tracking and delivering shipments</li>
          <li>Compliance with law, including GST, customs and security requirements</li>
          <li>Improving our services and communicating about your shipments</li>
        </ul>
      </section>

      <section>
        <h2>Sharing</h2>
        <p>
          We share data only as needed with carriers, customs authorities, warehouses, insurers and
          other partners involved in your supply chain, or when required by law. We do not sell personal
          information.
        </p>
      </section>

      <section>
        <h2>Retention & security</h2>
        <p>
          We retain records as required for operations, accounting and legal obligations. We use
          reasonable technical and organisational measures to protect information; no method of
          transmission over the internet is fully secure.
        </p>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>
          You may request access, correction or deletion of personal data we hold, subject to legal and
          contractual limits. Contact us at{' '}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
        </p>
      </section>

      <section>
        <h2>Cookies</h2>
        <p>
          This site may use essential cookies or local storage for basic functionality and analytics. You
          can control cookies through your browser settings.
        </p>
      </section>
    </LegalShell>
  );
}