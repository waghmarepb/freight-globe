import CatalogDocPage from '../components/marketing/CatalogDocPage.jsx';
import { SERVICES, serviceHref } from '../data/services.js';

export default function ServicePage({ service }) {
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <CatalogDocPage
      shellTitle={service.name}
      kicker="Navixpress service"
      item={service}
      peers={others}
      peerHref={serviceHref}
      peerLinkLabel="name"
      indexHref="#/services"
      indexLabel="All services"
      relatedTitle="Sectors we support"
      relatedItems={service.idealFor}
      mailSubject={`${service.name} enquiry`}
    />
  );
}