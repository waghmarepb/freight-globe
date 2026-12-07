import { useEffect } from 'react';

export default function LegalShell({ title, children }) {
  useEffect(() => {
    document.title = `${title} | Navixpress Logistics LLP`;
    return () => {
      document.title = 'Navixpress Logistics LLP';
    };
  }, [title]);

  return (
    <div className="legal-page">
      <header className="legal-head">
        <a className="legal-logo" href="#/">
          <img src="/assets/logo/logo.png" width={160} height={40} alt="Navixpress Logistics LLP" />
        </a>
        <a className="legal-back mono" href="#/">
          ← Back to home
        </a>
      </header>
      <main className="legal-main">
        <h1>{title}</h1>
        {children}
      </main>
      <footer className="legal-foot mono">
        <nav className="legal-foot-nav" aria-label="Legal">
          <a href="#/legal">Legal notice</a>
          <a href="#/privacy">Privacy policy</a>
          <a href="#/terms">Terms of service</a>
        </nav>
        <p>© {new Date().getFullYear()} Navixpress Logistics LLP</p>
      </footer>
    </div>
  );
}