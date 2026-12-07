/** Core Navixpress service catalog — single source for cards, footer links, and detail pages. */

export const SERVICES = [
  {
    slug: 'air-freight',
    name: 'Air Freight',
    titleLines: ['Air', 'Freight'],
    cardText:
      'Air Freight — customized global air movement as part of our integrated logistics network.',
    tagline: 'Time-critical air cargo with end-to-end coordination and live status updates.',
    image: '/assets/services/air-freight.jpg',
    imageAlt: 'Cargo aircraft being loaded at an airport apron',
    summary: [
      'Navixpress air freight connects your shipments to global airline networks through one accountable team in Mumbai and Pune. We book, hand over, track, and document every movement so you have a single window from pickup through delivery.',
      'Whether you are moving samples, spares, or production inventory, we align service level, routing, and documentation with your timeline and compliance needs — including coordination with customs and inland legs where required.',
    ],
    capabilities: [
      {
        title: 'Express & priority',
        text: 'Next-flight-out and time-definite options for urgent manufacturing, project, and aftermarket needs.',
      },
      {
        title: 'Consolidation',
        text: 'Merge smaller consignments to optimize cost while maintaining predictable departure windows.',
      },
      {
        title: 'Door connections',
        text: 'Pickup and delivery linked with our inland fleet and partner network across India.',
      },
      {
        title: 'Documentation',
        text: 'AWB, commercial invoice support, packing lists, and export/import paperwork aligned with lane requirements.',
      },
    ],
    includes: [
      'Carrier selection based on transit time, cost, and aircraft capacity',
      'Booking, handover, and proof of delivery coordination',
      'Shipment tracking with proactive milestone updates',
      'Dangerous goods screening guidance and specialist routing where applicable',
      'Insurance arrangement on request',
      'Integration with customs brokerage and warehousing services',
    ],
    process: [
      'Requirement review — commodity, dimensions, Incoterms, and delivery date',
      'Quotation with transparent charges (no hidden costs per our customer commitments)',
      'Pickup, export clearance if required, and airline handover',
      'In-flight tracking and destination arrival management',
      'Import clearance coordination and final delivery',
    ],
    idealFor: [
      'Electronics & semiconductors',
      'Automotive components',
      'Pharmaceuticals & healthcare',
      'Fashion & retail replenishment',
      'Machine spares and project urgency',
    ],
  },
  {
    slug: 'ocean-freight',
    name: 'Ocean Freight',
    titleLines: ['Ocean', 'Freight'],
    cardText:
      'Ocean Freight — sea freight solutions across trade lanes with service excellence at the core.',
    tagline: 'FCL and LCL sailings on major trade lanes with carrier choice matched to your schedule and budget.',
    image: '/assets/services/ocean-freight.jpg',
    imageAlt: 'Container vessel at sea loaded with shipping containers',
    summary: [
      'Ocean freight remains the backbone of global trade for Navixpress customers moving full containers or consolidated LCL cargo. We negotiate space with reputable carriers and manage the documentation chain from origin port to destination.',
      'Our operations team monitors sailing schedules, rollovers, and port congestion so you receive practical options — not just the cheapest quote — with clarity on transit time and cut-offs.',
    ],
    capabilities: [
      {
        title: 'FCL & LCL',
        text: 'Full container loads and less-than-container consolidation for flexible shipment sizes.',
      },
      {
        title: 'Trade lanes',
        text: 'Export and import coverage linking Indian ports with Asia, Europe, Americas, and Middle East hubs.',
      },
      {
        title: 'Equipment types',
        text: 'Dry, high-cube, open-top, flat-rack, and reefer coordination through partner carriers.',
      },
      {
        title: 'Port liaison',
        text: 'Coordination with terminals, CFS, and stevedores for smooth handover and release.',
      },
    ],
    includes: [
      'Carrier booking and bill of lading management',
      'Container tracking from gate-in to gate-out',
      'VGM and shipping instruction support',
      'Import DO and delivery order facilitation',
      'Demurrage/detention visibility and escalation',
      'Links to customs brokerage and inland haulage',
    ],
    process: [
      'Lane and equipment planning with cut-off calendar',
      'Booking confirmation and shipper instructions',
      'Container pickup/stuffing or CFS receipt for LCL',
      'Export customs and port gate-in',
      'Vessel sailing, transhipment updates, and arrival notice',
      'Import clearance, destuffing, and last-mile delivery',
    ],
    idealFor: [
      'Steel, metals & industrial raw materials',
      'Project & heavy machinery',
      'Consumer goods & retail',
      'Food ingredients (non-reefer and reefer)',
      'Chemicals & classified cargo (subject to approval)',
    ],
  },
  {
    slug: 'warehousing',
    name: 'Warehousing',
    titleLines: ['Ware-', 'housing'],
    cardText:
      'Warehousing — storage and handling aligned with your wider supply chain needs.',
    tagline: 'Storage, inventory control, and value-added handling that plugs directly into transport and clearance.',
    image: '/assets/services/warehousing.webp',
    imageAlt: 'Modern warehouse aisle with pallet racking and forklifts',
    summary: [
      'Navixpress warehousing supports importers, exporters, and domestic distributors who need secure storage tied to dependable logistics execution. Facilities are operated with clear SOPs for receipt, put-away, picking, and dispatch.',
      'We align warehouse activity with your transport schedule and documentation so goods do not sit idle waiting for paperwork or trucks — supporting our commitment to full shipment visibility from pickup to delivery.',
    ],
    capabilities: [
      {
        title: 'Inbound & outbound',
        text: 'GRN, QC checkpoints on request, labeling, and dispatch aligned with delivery notes.',
      },
      {
        title: 'Inventory visibility',
        text: 'Stock status reports and cycle-count support for better planning.',
      },
      {
        title: 'Value-added services',
        text: 'Repacking, palletization, kitting, and labeling for retail or project sites.',
      },
      {
        title: 'Bonded & general',
        text: 'Solutions coordinated with customs for cargo awaiting clearance or re-export.',
      },
    ],
    includes: [
      'Secure storage with defined handling procedures',
      'Forklift and manpower for loading/unloading',
      'WMS or structured manual tracking (site-dependent)',
      'Integration with air, ocean, and road movements',
      'Temperature-sensitive advice and partner cold storage where required',
      'Documentation support for exits and audit trails',
    ],
    process: [
      'Site and commodity assessment',
      'Inbound ASN and slot booking',
      'Receipt, inspection, and put-away',
      'Storage with periodic status updates',
      'Pick, pack, and dispatch per your order',
      'Handover to Navixpress transport or your nominated carrier',
    ],
    idealFor: [
      'Import staging before nationwide distribution',
      'Manufacturing spares and MRO inventory',
      'Retail consolidation and labeling',
      'Project cargo buffer storage',
      'Export stuffing preparation',
    ],
  },
  {
    slug: 'customs-brokerage',
    name: 'Customs Brokerage',
    titleLines: ['Customs', 'Brokerage'],
    cardText:
      'Customs Brokerage — clearance support through transport, delivery and after-delivery documents.',
    tagline: 'Licensed brokerage for classification, duties, and inspections so goods clear correctly the first time.',
    image: '/assets/services/customs-brokerage.jpg',
    imageAlt: 'Customs documentation and shipping paperwork on a desk',
    summary: [
      'Customs clearance is where shipments win or lose time. Navixpress brokerage team works alongside transport planners to prepare filings, manage assessments, and coordinate examinations with government authorities.',
      'We engage with government initiatives and personnel for safe goods and payment transitions, reflecting our commitment to compliant, transparent logistics — with no hidden costs in quotations.',
    ],
    capabilities: [
      {
        title: 'Import & export',
        text: 'Bill of entry and shipping bill processing for sea, air, and land modes.',
      },
      {
        title: 'Classification',
        text: 'HS code determination and duty optimization within legal frameworks.',
      },
      {
        title: 'Licenses & compliance',
        text: 'Advocacy for FSSAI, BIS, and other agency requirements where applicable.',
      },
      {
        title: 'Post-clearance',
        text: 'Delivery orders, e-SANCHIT, and record retention for audit readiness.',
      },
    ],
    includes: [
      'Document checklist and pre-alert review',
      'Duty and tax computation before filing',
      'Customs examination and sample coordination',
      'Container de-stuffing supervision on request',
      'Refund and drawback guidance where eligible',
      'End-to-end status updates through clearance milestones',
    ],
    process: [
      'Pre-clearance document collection and validation',
      'Classification and duty assessment',
      'Filing and payment facilitation',
      'Examination or green channel processing',
      'Out of charge and delivery order release',
      'Handover to inland transport or warehouse',
    ],
    idealFor: [
      'Importers across regulated sectors',
      'Exporters seeking predictable cut-off compliance',
      'Project cargo with split bills and licenses',
      'FTWZ and SEZ movements (case-by-case)',
      'Airline and vessel line tight connections',
    ],
  },
  {
    slug: 'inland-transportation',
    name: 'Inland Transportation',
    titleLines: ['Inland', 'Transportation'],
    cardText:
      'Inland Transportation — land transportation connecting ports, airports and destinations.',
    tagline: 'FTL and LTL road solutions linking gateways to factories, warehouses, and project sites.',
    image: '/assets/services/inland-transportation.jpg',
    imageAlt: 'Heavy truck carrying cargo on a highway',
    summary: [
      'Inland transportation closes the gap between ports, airports, ICDs, and your door. Navixpress schedules fleet and approved partners with route planning suited to cargo weight, dimensions, and delivery windows.',
      'We maintain communication through pickup, transit, and POD so inland legs are never a black box — consistent with our 24/7 tracking commitment on integrated moves.',
    ],
    capabilities: [
      {
        title: 'Port & airport transfers',
        text: 'Container drayage, LCL cartage, and air cargo city transfers.',
      },
      {
        title: 'Nationwide reach',
        text: 'Coverage across key industrial corridors from Maharashtra hubs.',
      },
      {
        title: 'Equipment matching',
        text: 'Trailers, closed body, and specialized options for ODC subject to survey.',
      },
      {
        title: 'Multimodal handoffs',
        text: 'Seamless links with ocean, air, and customs teams on one timeline.',
      },
    ],
    includes: [
      'Vehicle placement and driver briefing',
      'Route and transit-time estimates',
      'E-way bill and statutory support where required',
      'GPS or checkpoint updates (lane-dependent)',
      'Proof of delivery and exception reporting',
      'Detention and demurrage alignment with port schedules',
    ],
    process: [
      'Load details and delivery slot confirmation',
      'Vehicle dispatch and pickup',
      'In-transit monitoring',
      'Destination unloading and POD capture',
      'Documentation handover for billing and compliance',
    ],
    idealFor: [
      'Import container destuffing runs',
      'Export factory stuffing',
      'Domestic distribution from Pune/Mumbai',
      'Airport linehaul',
      'Warehouse transfers',
    ],
  },
  {
    slug: 'door-to-door-delivery',
    name: 'Door-To-Door Delivery',
    titleLines: ['Door-To-', 'Door Delivery'],
    cardText:
      'Door-To-Door Delivery — one window coordination from origin through final delivery.',
    tagline: 'Single point of contact for pickup, international movement, clearance, and final delivery.',
    image: '/assets/services/door-to-door.jpg',
    imageAlt: 'Logistics courier handing a package at a business entrance',
    summary: [
      'Door-to-door service embodies Navixpress philosophy of “One window Solution to customer.” We orchestrate sellers, carriers, customs, and last-mile providers so you deal with one team throughout.',
      'From first pickup to proof of delivery, milestones are tracked and communicated — reducing the coordination load on your staff and minimizing risk of handoff delays.',
    ],
    capabilities: [
      {
        title: 'Origin services',
        text: 'Pickup, packing advice, and export formalities at shipper premises.',
      },
      {
        title: 'International leg',
        text: 'Air or ocean segment managed under one master booking strategy.',
      },
      {
        title: 'Destination delivery',
        text: 'Clearance plus delivery to consignee site or nominated warehouse.',
      },
      {
        title: 'Commercial terms',
        text: 'Support for EXW, FOB, CIF, DAP, DDP and other Incoterms on request.',
      },
    ],
    includes: [
      'Consolidated quotation across all legs',
      'Centralized tracking reference',
      'Exception management with escalation paths',
      'Insurance and risk advice',
      'Dedicated operations contact',
      'After-delivery document package',
    ],
    process: [
      'Scope definition and Incoterm alignment',
      'Pickup scheduling at origin',
      'Main carriage and customs as required',
      'Destination handling and delivery appointment',
      'POD and billing closure with transparent charges',
    ],
    idealFor: [
      'SME exporters new to international trade',
      'Importers without in-house logistics teams',
      'Time-sensitive spare parts programs',
      'Sample and prototype shipments',
      'Integrated supply chain programs',
    ],
  },
  {
    slug: 'project-logistics',
    name: 'Project Logistics',
    titleLines: ['Project', 'Logistics'],
    cardText:
      'Project Logistics — engineered moves for oversized and complex cargo requirements.',
    tagline: 'Survey-led planning for heavy, out-of-gauge, and multi-modal project cargo.',
    image: '/assets/services/project-logistics.jpg',
    imageAlt: 'Heavy industrial equipment being lifted for transport',
    summary: [
      'Project logistics demands engineering discipline: route surveys, permit planning, lifting studies, and sequenced deliveries to site. Navixpress assembles specialist carriers, riggers, and authorities for factory-to-foundation moves.',
      'We support power, infrastructure, oil & gas, and manufacturing projects with the same customer-first accountability as standard freight — including on-time delivery commitments where milestones are contract-critical.',
    ],
    capabilities: [
      {
        title: 'Route & site surveys',
        text: 'Bridge, turning radius, and clearance checks before commitment.',
      },
      {
        title: 'Permits & escorts',
        text: 'State and local approvals coordinated with police and highway authorities.',
      },
      {
        title: 'Multi-modal moves',
        text: 'Combination of road, barge, rail, and ocean for indivisible units.',
      },
      {
        title: 'On-site supervision',
        text: 'Navixpress presence during critical lifts and installations on request.',
      },
    ],
    includes: [
      'Detailed method statements and risk assessments',
      'Specialized trailers, modular hydraulic, and crane hire coordination',
      'Customs and temporary import for project equipment',
      'Warehouse staging and just-in-time site delivery',
      'Progress reporting aligned with project schedules',
      'Insurance and liability frameworks for high-value cargo',
    ],
    process: [
      'Technical data collection — weight, COG, drawings',
      'Feasibility and routing study with costed options',
      'Permit acquisition and carrier nomination',
      'Execution with live updates and safety checks',
      'Site delivery, positioning, and demobilization',
    ],
    idealFor: [
      'Wind and power generation equipment',
      'Industrial plant relocations',
      'Oil & gas modules',
      'Construction machinery',
      'Infrastructure beams and prefabricated units',
    ],
  },
];

export function getServiceBySlug(slug) {
  return SERVICES.find((s) => s.slug === slug) ?? null;
}

export function serviceHref(slug) {
  return `#/services/${slug}`;
}