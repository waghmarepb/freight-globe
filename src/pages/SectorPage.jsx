import CatalogDocPage from '../components/marketing/CatalogDocPage.jsx';
import { SECTORS, sectorHref } from '../data/sectors.js';

export default function SectorPage({ sector }) {
  const others = SECTORS.filter((s) => s.slug !== sector.slug);

  return (
    <CatalogDocPage
      shellTitle={`${sector.name} logistics`}
      kicker="Industry sector"
      item={sector}
      peers={others}
      peerHref={sectorHref}
      peerLinkLabel="name"
      indexHref="#/sectors"
      indexLabel="All sectors"
      capabilitiesTitle="Logistics strengths"
      deliverTitle="What we handle"
      relatedTitle="Services typically used"
      relatedItems={sector.relatedServices}
      processTitle="How we partner"
      mailSubject={`${sector.name} logistics enquiry`}
    />
  );
}