import LegalShell from '../components/legal/LegalShell.jsx';
import { COMPANY } from '../data/company.js';

export default function TermsOfService() {
  return (
    <LegalShell title="Terms of service">
      <p className="legal-updated">Last updated: December 2025</p>

      <section>
        <h2>Agreement</h2>
        <p>
          By using this website or engaging {COMPANY.name} for logistics services, you agree to these
          terms. Specific shipments are governed by our written quotations, booking confirmations and
          applicable carriage documents.
        </p>
      </section>

      <section>
        <h2>Services</h2>
        <p>
          We provide logistics services including air freight, ocean freight, warehousing, customs
          brokerage, inland transportation, door-to-door delivery and project logistics, as described on
          this site and in your service agreement.
        </p>
      </section>

      <section>
        <h2>Quotes and bookings</h2>
        <ul className="legal-list">
          <li>Quotes are based on information you supply and may change if shipment details change.</li>
          <li>We aim for transparent pricing with no hidden costs in quotations, per our customer commitments.</li>
          <li>A booking is confirmed only when we acknowledge it in writing.</li>
        </ul>
      </section>

      <section>
        <h2>Customer responsibilities</h2>
        <p>
          You are responsible for accurate shipment descriptions, lawful goods, proper packaging, required
          licences and timely provision of documents for customs and transport.
        </p>
      </section>

      <section>
        <h2>Liability</h2>
        <p>
          Liability for loss or damage to goods is limited as set out in your shipment contract and
          applicable law, conventions and carrier terms. We are not liable for delays caused by events
          outside our reasonable control.
        </p>
      </section>

      <section>
        <h2>Website use</h2>
        <p>
          Content on this site is for general information. We may update the site without notice. Unauthorised
          use of our branding, content or systems is prohibited.
        </p>
      </section>

      <section>
        <h2>Governing law</h2>
        <p>
          These terms are governed by the laws of India. Disputes shall be subject to the courts at Pune,
          Maharashtra, unless otherwise agreed in writing.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          {COMPANY.name}
          <br />
          {COMPANY.registeredOffice}
          <br />
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> ·{' '}
          <a href={`tel:${COMPANY.phoneTel}`}>{COMPANY.phone}</a>
        </p>
      </section>
    </LegalShell>
  );
}