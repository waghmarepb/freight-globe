export default function Hero() {
  return (
    <>
      <div className="hwrap" id="hwrap">
        <section className="hero" id="top">
          <div className="gwrap" id="gwrap">
            <canvas id="globe" className="ent" aria-hidden="true"></canvas>
          </div>
          <header className="site-bar" id="site-bar">
            <div className="site-bar-inner">
              <a className="logo ent" href="#top" aria-label="Navixpress home">
                <img src="/assets/logo/logo.png" width={160} height={40} alt="Navixpress Logistics LLP" />
              </a>
              <nav className="site-nav" aria-label="Primary">
                <ul className="hnav">
                  <li><a className="ent" href="#about">About</a></li>
                  <li><a className="ent" href="#services">Services</a></li>
                  <li><a className="ent" href="#sectors">Sectors</a></li>
                  <li><a className="ent" href="#contact">Contact</a></li>
                </ul>
              </nav>
            </div>
          </header>
          <div className="hf" id="hf">
            <div className="copy" id="copy">
              <p className="over ent">Committed for on-time delivery</p>
              <h1 className="hl">
                <span className="ln ent">One window</span>
                <span className="ln ent">solution</span>
                <span className="ln ent">to customer</span>
              </h1>
              <p className="lede ent">
                Navixpress Logistics LLP is one of the fastest growing global logistics service providers.
                We offer customized services such as ocean freight, air freight and land transportation.
              </p>
              <div className="btns ent">
                <a className="btn fill" href="mailto:info@navixpress.com">Get a quote</a>
                <a className="btn line" href="#services">Our services</a>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="hz" id="hz" aria-hidden="true"></div>
    </>
  );
}