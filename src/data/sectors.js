/** Industry sectors — cards, home grid, and detail pages. */

const base = (slug, name, titleLines, image, imageAlt, tagline, relatedServices, extra = {}) => ({
  slug,
  name,
  titleLines,
  image: `/assets/sectors/${image}`,
  imageAlt,
  tagline,
  relatedServices,
  summary: extra.summary ?? [
    `Navixpress supports ${name.toLowerCase()} supply chains with integrated air, ocean, land, customs, and warehousing — coordinated from Mumbai and Pune with full shipment visibility.`,
    'Our team aligns lane design, documentation, and contingency planning with sector regulations and your delivery commitments, with transparent quotations and no hidden costs.',
  ],
  capabilities: extra.capabilities ?? [
    { title: 'Compliance-first moves', text: 'Documentation and clearance aligned with sector regulators and customer audits.' },
    { title: 'Multimodal design', text: 'Air, ocean, and inland options matched to cost, shelf-life, and project timelines.' },
    { title: 'Visibility', text: 'Milestone tracking from pickup through delivery with proactive exception management.' },
    { title: 'One window', text: 'Single operations contact across carriers, customs, and last-mile partners.' },
  ],
  includes: extra.includes ?? [
    'Lane and carrier selection with clear transit-time options',
    'Export/import documentation support and inspection coordination',
    'Insurance and risk guidance on request',
    'Door-to-door and project logistics for oversized or urgent cargo',
    'After-delivery document pack for finance and audit teams',
  ],
  process: extra.process ?? [
    'Discovery — volumes, lanes, Incoterms, and compliance constraints',
    'Solution design — mode mix, cut-offs, and redundancy for exigencies',
    'Execution — booking, clearance, and inland moves under one timeline',
    'Tracking — live updates through key customs and transport events',
    'Review — performance feedback and continuous lane optimization',
  ],
});

export const SECTORS = [
  base(
    'food-beverage',
    'Food & Beverage',
    ['Food &', 'Beverage'],
    'food-beverage.webp',
    'Food products in a distribution warehouse',
    'Temperature-aware, audit-ready logistics for perishable and packaged food supply chains.',
    ['Ocean Freight', 'Air Freight', 'Cold chain partners', 'Customs Brokerage', 'Warehousing'],
    {
      summary: [
        'Food and beverage shippers rely on Navixpress for shelf-life sensitive routing, hygienic handling instructions, and coordination with FSSAI and customs requirements on import and export lanes.',
        'We connect production sites and distribution centres across India to global suppliers and buyers with redundancies built into the plan when sailings or flights slip.',
      ],
      capabilities: [
        { title: 'Shelf-life planning', text: 'Mode and routing choices based on expiry, promotion windows, and retailer slotting.' },
        { title: 'Cold chain', text: 'Reefer ocean/air and qualified partners for chilled and frozen lines.' },
        { title: 'Regulatory liaison', text: 'Support around FSSAI, labeling, and sample inspections where required.' },
        { title: 'Retail-ready', text: 'Warehousing, relabeling, and dispatch aligned with modern trade formats.' },
      ],
      includes: [
        'FSSAI and customs pre-checks on documents',
        'Reefer booking and plug-in monitoring coordination',
        'Palletization and SKU-level dispatch from warehouse',
        'Express air for short shelf-life or stock-out recovery',
        'Recall or hold instructions executed at warehouse when needed',
      ],
    },
  ),
  base(
    'energy',
    'Conventional and Non-Conventional Energy',
    ['Conventional', 'and non-conventional', 'energy'],
    'energy.jpg',
    'Wind turbines and energy infrastructure',
    'Heavy and project-oriented freight for power generation, renewables, and energy infrastructure.',
    ['Project Logistics', 'Ocean Freight', 'Inland Transportation', 'Customs Brokerage'],
    {
      capabilities: [
        { title: 'Project cargo', text: 'Oversized turbines, transformers, and modules with survey-led routing.' },
        { title: 'Port-to-site', text: 'Coordination of barges, special trailers, and escorts where mandated.' },
        { title: 'Import cycles', text: 'Repeatable processes for EPZ and project sites with bonded storage options.' },
        { title: 'Safety', text: 'Method statements and lifting plans aligned with EHS expectations.' },
      ],
    },
  ),
  base(
    'health-care',
    'Health Care',
    ['Health', 'care'],
    'health-care.jpg',
    'Medical supplies in a clinical logistics setting',
    'Careful handling for devices, consumables, and hospital supply programs with time-definite delivery.',
    ['Air Freight', 'Door-To-Door Delivery', 'Customs Brokerage'],
    {
      capabilities: [
        { title: 'Urgent lanes', text: 'Air charters and next-flight solutions for critical spares and implants.' },
        { title: 'Device compliance', text: 'Import documentation aligned with medical device regulations.' },
        { title: 'Hospital programmes', text: 'Scheduled replenishment to hospital clusters and distributors.' },
        { title: 'Traceability', text: 'Lot/serial capture on request for high-value consumables.' },
      ],
    },
  ),
  base(
    'chemicals',
    'Chemicals',
    ['Chemicals'],
    'chemicals.jpg',
    'Industrial chemical storage and transport',
    'DG-aware logistics planning for industrial, specialty, and bulk chemical movements.',
    ['Ocean Freight', 'Customs Brokerage', 'Inland Transportation'],
    {
      capabilities: [
        { title: 'DG screening', text: 'UN classification support and carrier acceptance before booking.' },
        { title: 'Tank & drum', text: 'FCL, ISO tank coordination, and drummed cargo handling.' },
        { title: 'Plant inbound', text: 'Scheduled raw material deliveries aligned with production windows.' },
        { title: 'Export documentation', text: 'SDS, licensing, and sample clearance with authorities.' },
      ],
    },
  ),
  base(
    'oil-and-gas',
    'Oil and Gas',
    ['Oil', 'and gas'],
    'oil-and-gas.jpg',
    'Oil and gas field equipment and pipelines',
    'Upstream and downstream freight for equipment, spares, and project modules.',
    ['Project Logistics', 'Air Freight', 'Ocean Freight', 'Customs Brokerage'],
    {
      capabilities: [
        { title: 'Offshore spares', text: 'Fast air and consolidated ocean for rig and platform replenishment.' },
        { title: 'Heavy modules', text: 'Engineered moves for compressors, separators, and structural steel.' },
        { title: 'Remote sites', text: 'Last-mile planning to yards, refineries, and pipeline corridors.' },
        { title: 'Temporary import', text: 'Customs strategies for equipment cycles and re-export.' },
      ],
    },
  ),
  base(
    'textiles',
    'Textiles',
    ['Textiles'],
    'textiles.jpg',
    'Textile rolls and fabrics in a factory',
    'Seasonal fashion and industrial textile flows with reliable sailing and air programs.',
    ['Ocean Freight', 'Air Freight', 'Warehousing', 'Door-To-Door Delivery'],
    {
      capabilities: [
        { title: 'Seasonal capacity', text: 'Block space and LCL programs ahead of retail seasons.' },
        { title: 'Sample & couture', text: 'Express air for approvals and showrooms.' },
        { title: 'Vendor consolidation', text: 'CFS merge for multiple suppliers into one consignee.' },
        { title: 'Value-added WH', text: 'Inspection, labeling, and retail packing before dispatch.' },
      ],
    },
  ),
  base(
    'automotive',
    'Automotive',
    ['Automotive'],
    'automotive.jpg',
    'Automotive parts and assembly supply chain',
    'JIT-minded transport for OEM, tier-1, and aftermarket parts across global lanes.',
    ['Air Freight', 'Ocean Freight', 'Inland Transportation', 'Warehousing'],
    {
      capabilities: [
        { title: 'Line stoppage recovery', text: 'AOG-style air for critical production parts.' },
        { title: 'Container programs', text: 'Returnable rack and container management with partners.' },
        { title: 'CKD/SKD', text: 'Knocked-down kits with sequencing for plant delivery.' },
        { title: 'Aftermarket', text: 'Distribution centre replenishment across India.' },
      ],
    },
  ),
  base(
    'engineering',
    'Engineering',
    ['Engineering'],
    'engineering.jpg',
    'Industrial engineering machinery and components',
    'Capital goods and precision engineering cargo with export packaging and project discipline.',
    ['Project Logistics', 'Ocean Freight', 'Customs Brokerage'],
    {
      capabilities: [
        { title: 'Factory moves', text: 'Crating, vacuum packing, and export marking supervision.' },
        { title: 'Trade fair', text: 'Temporary export/import for exhibitions and demos.' },
        { title: 'Precision handling', text: 'Tilt, shock, and climate instructions passed to carriers.' },
        { title: 'Site erection', text: 'Phased deliveries matched to installation schedules.' },
      ],
    },
  ),
  base(
    'packages-express',
    'Packages/Express',
    ['Packages', '& express'],
    'packages-express.jpg',
    'Courier parcels and express shipments',
    'High-velocity parcel, courier, and e-commerce style movements with predictable cut-offs.',
    ['Air Freight', 'Door-To-Door Delivery', 'Customs Brokerage'],
    {
      capabilities: [
        { title: 'Express integration', text: 'Handoffs to courier partners for last-mile SLAs.' },
        { title: 'E-commerce', text: 'B2C and B2B parcel programs with returns flows on request.' },
        { title: 'Clearance speed', text: 'Low-value and document shipments cleared with pre-alerts.' },
        { title: 'Peak planning', text: 'Seasonal scale-up for festivals and sale events.' },
      ],
    },
  ),
  base(
    'pharmaceutical',
    'Pharmaceutical',
    ['Pharma-', 'ceutical'],
    'pharmaceutical.jpg',
    'Pharmaceutical manufacturing and distribution',
    'GDP-minded logistics for APIs, formulations, and clinical supplies.',
    ['Air Freight', 'Customs Brokerage', 'Door-To-Door Delivery', 'Warehousing'],
    {
      capabilities: [
        { title: 'Temperature control', text: 'Qualified reefer and active container options.' },
        { title: 'Regulatory', text: 'Import licenses, test reports, and inspection coordination.' },
        { title: 'Clinical trials', text: 'Time-critical investigational product movements.' },
        { title: 'Serialisation', text: 'Documentation support for track-and-trace programs.' },
      ],
    },
  ),
  base(
    'heavy-industries',
    'Heavy Industries',
    ['Heavy', 'industries'],
    'heavy-industries.jpg',
    'Heavy industrial equipment on low-bed trailer',
    'Foundry, steel, and large fabrication moves with engineered handling.',
    ['Project Logistics', 'Inland Transportation', 'Ocean Freight'],
    {
      capabilities: [
        { title: 'ODC transport', text: 'Permits, escorts, and route surveys for oversized loads.' },
        { title: 'Port handling', text: 'Heavy lift vessel and berth coordination.' },
        { title: 'Staging yards', text: 'Warehouse buffer before phased site delivery.' },
        { title: 'Lift planning', text: 'Third-party rigging and crane hire orchestration.' },
      ],
    },
  ),
  base(
    'agriculture',
    'Agriculture Industry',
    ['Agriculture', 'industry'],
    'agriculture.jpg',
    'Agricultural produce and farm equipment logistics',
    'Farm inputs, produce, and machinery flows aligned with harvest and planting seasons.',
    ['Ocean Freight', 'Inland Transportation', 'Warehousing', 'Customs Brokerage'],
    {
      capabilities: [
        { title: 'Harvest windows', text: 'Capacity planned around crop cycles and mandi schedules.' },
        { title: 'Inputs inbound', text: 'Fertiliser, seed, and equipment imports to hinterland.' },
        { title: 'Export produce', text: 'Cold chain and phyto inspection coordination.' },
        { title: 'Rural last mile', text: 'Road legs to co-ops and processing plants.' },
      ],
    },
  ),
];

export function getSectorBySlug(slug) {
  return SECTORS.find((s) => s.slug === slug) ?? null;
}

export function sectorHref(slug) {
  return `#/sectors/${slug}`;
}