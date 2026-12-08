/**
 * Authentic portfolio works for Mr. Jay Karetiya:
 * - Diamond Market Operations across Bhavnagar, Jasdan, Amreli & Surat (1 Year)
 * - Civil Engineering Field, CAD & LDCE 2026 Academic Work (1 Year + B.E. Civil)
 */

export const PROJECT_CATEGORIES = [
  "All",
  "Diamond Market",
  "Civil Engineering",
  "Academic / CAD",
];

export const projectsData = [
  {
    id: "proj-01",
    slug: "saurashtra-surat-diamond-assortment",
    title: "Polished Diamond Assortment & 4Cs Grading",
    category: "Diamond Market",
    location: "Bhavnagar · Jasdan · Amreli · Surat",
    year: "2025",
    area: "Saurashtra & Surat Belt",
    role: "Diamond Quality & Assortment Partner",
    client: "Family Diamond Business (with Mr. Ashokbhai Karetiya)",
    duration: "1 Year",
    palette: { accent: "#FF5A00", secondary: "#2563EB" },
    coverImage: "/images/projects/diamond-grading-cover.jpg",
    images: [
      "/images/projects/diamond-grading-1.jpg",
      "/images/projects/diamond-grading-2.jpg",
    ],
    description:
      "Operated separately from his civil engineering career alongside his father, Mr. Ashokbhai Karetiya—handling 10x loupe clarity inspection, symmetry checks, and 4Cs grading across Bhavnagar, Jasdan, Amreli, and Surat diamond markets.",
    challenges:
      "Parcels sourced from multiple regional cutting centers showed subtle shade, fluorescence, and make variances that directly impacted lot pricing.",
    solution:
      "Standardized sieve-size sorting, 10x loupe inclusion grading, and cross-checked carat weight sheets before presenting lots to Surat and Saurashtra buyers.",
    result:
      "Built strong buyer confidence with consistent parcel quality and accurate lot-level valuation across regional hubs.",
    tech: ["4Cs Grading", "10x Loupe QA", "Sieve Assortment", "Lot Valuation"],
  },
  {
    id: "proj-02",
    slug: "bhavnagar-surat-diamond-trade-operations",
    title: "Multi-Market Diamond Trade & Inventory Ops",
    category: "Diamond Market",
    location: "Surat · Bhavnagar · Amreli · Jasdan",
    year: "2025",
    area: "B2B Wholesale & Memo Ops",
    role: "Diamond Business & Operations Partner",
    client: "Family Diamond Business (with Mr. Ashokbhai Karetiya)",
    duration: "1 Year",
    palette: { accent: "#2563EB", secondary: "#FF5A00" },
    coverImage: "/images/projects/diamond-ops-cover.jpg",
    images: [
      "/images/projects/diamond-ops-1.jpg",
      "/images/projects/diamond-ops-2.jpg",
    ],
    description:
      "Partnering with his father, Mr. Ashokbhai Karetiya, in their independent diamond trading business—managing parcel stock ledgers, jangad/memo tracking, price-per-carat rate sheets, and B2B buyer coordination across Bhavnagar, Jasdan, Amreli, and Surat.",
    challenges:
      "Coordinating physical parcel movement and approval timelines across four busy diamond centers demanded airtight tracking and transparent communication.",
    solution:
      "Maintained disciplined daily carat-weight logs, timely memo follow-ups, and clear pricing sheets for repeat trade partners.",
    result:
      "Zero inventory discrepancy across 12 months of active trading and trusted long-term market relationships.",
    tech: ["Jangad / Memo Ops", "Vault Inventory", "Rate Analysis", "B2B Trade"],
  },
  {
    id: "proj-03",
    slug: "ahmedabad-rcc-site-supervision-bbs",
    title: "Residential RCC Site Supervision & BBS",
    category: "Civil Engineering",
    location: "Ahmedabad, Gujarat",
    year: "2025",
    area: "G+4 RCC Frame Building",
    role: "Junior Site & Estimation Engineer",
    client: "Residential Building Site",
    duration: "1 Year",
    palette: { accent: "#FF5A00", secondary: "#2563EB" },
    coverImage: "/images/projects/civil-site-cover.jpg",
    images: [
      "/images/projects/civil-site-1.jpg",
      "/images/projects/civil-site-2.jpg",
    ],
    description:
      "Hands-on civil site supervision covering column center-line layout, footing & slab reinforcement checks, Bar Bending Schedules (BBS), and concrete slump/cube testing.",
    challenges:
      "Preventing rebar cover errors, lap-length mistakes, and material wastage during fast-paced slab concreting cycles.",
    solution:
      "Prepared detailed BBS cutting sheets ahead of steel binding, verified cover blocks and shuttering plumb before pours, and logged daily material consumption.",
    result:
      "Clean reinforcement execution compliant with IS 456:2000 and accurate steel reconciliation on site.",
    tech: ["AutoCAD", "BBS & BOQ", "IS 456:2000", "Site QA"],
  },
  {
    id: "proj-04",
    slug: "ldce-2026-structural-cad-boq-project",
    title: "Multi-Story RCC Design & Estimation (LDCE '26)",
    category: "Academic / CAD",
    location: "L.D. College of Engineering, Ahmedabad",
    year: "2026",
    area: "G+5 Seismic Frame Study",
    role: "B.E. Civil Engineering Graduate",
    client: "LDCE Final-Year Engineering Work",
    duration: "Academic Capstone",
    palette: { accent: "#2563EB", secondary: "#FF5A00" },
    coverImage: "/images/projects/ldce-cad-cover.jpg",
    images: [
      "/images/projects/ldce-cad-1.jpg",
      "/images/projects/ldce-cad-2.jpg",
    ],
    description:
      "Complete structural modeling, seismic lateral-load analysis, AutoCAD working drawings, and detailed quantity estimation (BOQ) for a G+5 RCC building in Seismic Zone III.",
    challenges:
      "Balancing column sizing and reinforcement percentages to meet both IS 1893 seismic drift criteria and practical construction cost.",
    solution:
      "Analyzed gravity and earthquake load combinations in STAAD.Pro / ETABS, drafted structural layouts in AutoCAD, and compiled an item-wise Excel BOQ.",
    result:
      "Successfully completed B.E. Civil Engineering (Class of 2026) at L.D. College of Engineering with strong structural & estimation command.",
    tech: ["STAAD.Pro", "ETABS", "AutoCAD", "Excel BOQ", "IS 1893"],
  },
];

export default projectsData;
