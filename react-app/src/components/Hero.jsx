export default function Hero() {
  return (
    <>
      <div className="hwrap" id="hwrap">
        <section className="hero" id="top">
          <div className="gwrap" id="gwrap">
            <canvas id="globe" className="ent" aria-hidden="true"></canvas>
          </div>
          <div className="hf" id="hf">
            <a className="logo ent" href="#top" aria-label="KV home">
              <svg viewBox="0 0 71 31" aria-hidden="true">
                <path fill="#111" d="M0 0h9.4v12.2L20.6 0h11.6L19.4 13.6 32.8 31H21.4L12.6 19 9.4 22.4V31H0z" />
                <path fill="#111" d="M32.4 0h10.2l7.3 22.2L57.3 0h10.1L55.4 31H44.5z" />
              </svg>
            </a>
            <nav aria-label="Primary">
              <ul className="vnav">
                <li><a className="ent" href="#about">About</a></li>
                <li><a className="ent" href="#services">Services</a></li>
              </ul>
            </nav>
            <div className="copy" id="copy">
              <p className="over ent">One network</p>
              <h1 className="hl">
                <span className="ln ent">Every leg</span>
                <span className="ln ent">of the</span>
                <span className="ln ent">route</span>
              </h1>
              <p className="lede ent">
                Air, ocean, road and customs brokerage, run as one network under one accountable team.
              </p>
              <div className="btns ent">
                <a className="btn fill" href="#about">Get a quote</a>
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
