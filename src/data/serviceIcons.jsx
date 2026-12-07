/** SVG icons for service cards — keyed by service slug. */
export const SERVICE_ICONS = {
  'air-freight': <path d="M4 22l8 1 7-6-9-9 3-1 13 7 6-5c2-1 4 0 3 2l-5 6 3 14-2 2-8-10-6 5 1 6-2 1-4-7-7-4z" />,
  'ocean-freight': (
    <>
      <path d="M4 24h30l-4 8H8z" />
      <path d="M9 24V14h18v10M14 14V8h8v6M4 35c2 0 3-1 5-1s3 1 5 1 3-1 5-1 3 1 5 1 3-1 5-1 3 1 5 1" />
    </>
  ),
  warehousing: (
    <>
      <path d="M3 15L19 5l16 10v19H3z" />
      <path d="M9 34V20h20v14M9 25h20M9 30h20" />
    </>
  ),
  'customs-brokerage': (
    <>
      <path d="M9 4h14l7 7v23H9z" />
      <path d="M23 4v7h7M14 22l4 4 7-8" />
    </>
  ),
  'inland-transportation': (
    <>
      <path d="M6 28h22v4H6zM8 28v-8h16v8M12 20V14h8v6" />
      <circle cx="11" cy="32" r="2" />
      <circle cx="23" cy="32" r="2" />
    </>
  ),
  'door-to-door-delivery': (
    <>
      <path d="M6 10h12v18H6z" />
      <path d="M18 16h10v12H18zM10 28v6M22 28v6" />
    </>
  ),
  'project-logistics': (
    <>
      <path d="M19 3v8M15 11h8M19 11v5a3 3 0 1 1-3 3" />
      <path d="M8 24h22v10H8zM8 24l4-3h14l4 3" />
    </>
  ),
};