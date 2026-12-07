import { useEffect } from 'react';
import SiteBar from '../SiteBar.jsx';
import Contact from '../Contact.jsx';
import { COMPANY } from '../../data/company.js';

/** Service / services index layout: landing nav + editorial body + site footer. */
export default function ServiceShell({ title, children }) {
  useEffect(() => {
    document.title = `${title} | ${COMPANY.name}`;
    return () => {
      document.title = COMPANY.name;
    };
  }, [title]);

  return (
    <div className="service-route">
      <SiteBar />
      {children}
      <Contact />
    </div>
  );
}