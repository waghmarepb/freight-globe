import ServiceShell from '../components/services/ServiceShell.jsx';

export default function SectorNotFound() {
  return (
    <ServiceShell title="Sector not found">
      <section className="stats service-doc catalog-doc">
        <div className="stats-frame">
          <div className="service-index-head">
            <p className="over">Navixpress</p>
            <h1 className="big">
              <span className="ln">Sector</span>
              <span className="ln">not found</span>
            </h1>
            <p className="service-lead service-lead-wide">
              That sector page is not in our catalog. Return home or browse industries we serve.
            </p>
            <div className="btns service-btns">
              <a className="btn fill" href="#/">Back to home</a>
              <a className="btn line" href="#/sectors">All sectors</a>
            </div>
          </div>
        </div>
      </section>
    </ServiceShell>
  );
}