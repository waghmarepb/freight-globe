/** Shared top navigation — matches the landing hero site bar. */
export default function SiteBar() {
  return (
    <header className="site-bar" id="site-bar">
      <div className="site-bar-inner">
        <a className="logo" href="#/" aria-label="Navixpress home">
          <img src="/assets/logo/logo.png" width={1249} height={815} alt="Navixpress Logistics LLP" />
        </a>
        <nav className="site-nav" aria-label="Primary">
          <ul className="hnav">
            <li><a href="#about">About</a></li>
            <li><a href="#/services">Services</a></li>
            <li><a href="#/sectors">Sectors</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}