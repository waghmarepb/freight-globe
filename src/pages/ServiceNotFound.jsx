import ServiceShell from '../components/services/ServiceShell.jsx';
export default function ServiceNotFound() {
  return (
    <ServiceShell title="Service not found">
      <section className="stats service-doc catalog-doc">
        <div className="stats-frame">
          <div className="service-index-head">
            <p className="over">Navixpress</p>
            <h1 className="big">
              <span className="ln">Service</span>
              <span className="ln">not found</span>
            </h1>
            <p className="service-lead service-lead-wide">
              That page is not in our catalog. Return home or open our services index.
            </p>
            <div className="btns service-btns">
              <a className="btn fill" href="#/">Back to home</a>
              <a className="btn line" href="#/services">All services</a>
            </div>
          </div>
        </div>
      </section>
    </ServiceShell>
  );
}