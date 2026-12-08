/**
 * Two distinct service tracks for Mr. Jay Karetiya:
 * - Track 1 (01-03): Civil Engineering (LDCE '26 + 1 Yr Site/CAD)
 * - Track 2 (04-06): Family Diamond Business with father Mr. Ashokbhai Karetiya
 */

export const servicesData = [
  {
    id: "cad-structural-drafting",
    number: "01",
    track: "CIVIL ENGINEERING",
    title: "AutoCAD & Structural Drafting",
    tagline: "Clear working drawings & frame modeling.",
    description:
      "2D AutoCAD working drawings, foundation/column layouts, and foundational RCC frame analysis in STAAD.Pro & ETABS aligned with IS 456.",
    deliverables: [
      "Center-line, footing, column & slab working drawings",
      "Basic STAAD.Pro / ETABS gravity & seismic frame checks",
      "Bar Bending Schedules (BBS) for clean site steel cutting",
      "As-built layout updates and drawing revisions",
    ],
    tools: ["AutoCAD", "STAAD.Pro", "ETABS", "IS 456"],
    iconKey: "structure",
  },
  {
    id: "site-supervision",
    number: "02",
    track: "CIVIL ENGINEERING",
    title: "Site Supervision & QA",
    tagline: "Disciplined field inspection & concrete checks.",
    description:
      "On-site supervision covering layout marking, reinforcement cover & spacing checks, shuttering level verification, and concrete cube/slump testing.",
    deliverables: [
      "Pre-pour rebar cover, spacing & tie-wire inspection",
      "Concrete slump checks & 7/28-day cube sampling logs",
      "Daily site labor & progress reporting",
      "Brickwork, plaster plumb & curing verification",
    ],
    tools: ["Site QA Logs", "AutoCAD", "Leveling", "IS Codes"],
    iconKey: "supervision",
  },
  {
    id: "boq-estimation",
    number: "03",
    track: "CIVIL ENGINEERING",
    title: "BOQ & Quantity Estimation",
    tagline: "Accurate material take-offs & cost tracking.",
    description:
      "Practical quantity surveying, cement/steel consumption estimation, and measurement verification to keep residential and commercial site budgets clear.",
    deliverables: [
      "Item-wise quantity take-offs from CAD drawings",
      "Cement, steel & aggregate requirement sheets",
      "Contractor measurement book verification",
      "MS Project / Excel milestone tracking",
    ],
    tools: ["Excel BOQ", "MS Project", "AutoCAD", "BBS"],
    iconKey: "estimation",
  },
  {
    id: "diamond-assortment",
    number: "04",
    track: "FAMILY DIAMOND BUSINESS",
    title: "Diamond Assortment & 4Cs QA",
    tagline: "Separate family venture with Mr. Ashokbhai Karetiya.",
    description:
      "Hands-on diamond grading alongside his father, Mr. Ashokbhai Karetiya—covering 10x loupe clarity/cut inspection, shade matching, and sieve sorting.",
    deliverables: [
      "4Cs quality checking (Carat, Cut, Color, Clarity)",
      "10x loupe inclusion & symmetry inspection",
      "Sieve-wise parcel sorting and shade matching",
      "Clean lot-by-lot grading sheets",
    ],
    tools: ["4Cs Grading", "10x Loupe", "Sieve Set", "Lot QA"],
    iconKey: "diamond",
  },
  {
    id: "diamond-market-trade",
    number: "05",
    track: "FAMILY DIAMOND BUSINESS",
    title: "Bhavnagar–Surat Diamond Trade",
    tagline: "Bhavnagar, Jasdan, Amreli & Surat diamond markets.",
    description:
      "Active wholesale diamond operations with Mr. Ashokbhai Karetiya across the Saurashtra (Bhavnagar, Jasdan, Amreli) and Surat diamond markets.",
    deliverables: [
      "Multi-city parcel operations (Bhavnagar, Jasdan, Amreli, Surat)",
      "Per-carat pricing & lot valuation sheets",
      "Direct wholesale buyer & broker coordination",
      "Transparent B2B deal execution",
    ],
    tools: ["Bhavnagar", "Jasdan", "Amreli", "Surat"],
    iconKey: "trade",
  },
  {
    id: "inventory-vault-ops",
    number: "06",
    track: "FAMILY DIAMOND BUSINESS",
    title: "Jangad & Vault Inventory Ops",
    tagline: "Strict carat-level stock & memo accountability.",
    description:
      "Disciplined tracking of jangad/memo movements, daily vault stock ledgers, and timely payment reconciliation across regional diamond trade desks.",
    deliverables: [
      "Daily carat-weight stock & vault reconciliation",
      "Jangad / memo issuance & return SLA tracking",
      "Clear buyer/broker invoice documentation",
      "Trust-first family trade continuity",
    ],
    tools: ["Jangad Control", "Vault Ledger", "Valuation", "B2B Trust"],
    iconKey: "planning",
  },
];

export const whyChooseMeData = [
  {
    id: "ldce-foundation",
    code: "CIVIL // 01",
    title: "LDCE 2026 Civil Engineer",
    description:
      "B.E. Civil Engineering from L.D. College of Engineering paired with 1 year of hands-on site & CAD experience.",
    iconKey: "safety",
  },
  {
    id: "is-compliance",
    code: "CIVIL // 02",
    title: "IS-Code Site Discipline",
    description:
      "Dedicated Civil Engineering focus on clean AutoCAD drawings, accurate BBS, and zero-shortcut site QA.",
    iconKey: "compliance",
  },
  {
    id: "diamond-heritage",
    code: "DIAMOND // 01",
    title: "Family Diamond Business",
    description:
      "Separate venture partnered with his father, Mr. Ashokbhai Karetiya, built on long-standing trade integrity.",
    iconKey: "timeline",
  },
  {
    id: "four-markets",
    code: "DIAMOND // 02",
    title: "4-Hub Gujarat Network",
    description:
      "Active across the Bhavnagar, Jasdan, Amreli, and Surat diamond markets with strict 4Cs grading standards.",
    iconKey: "costing",
  },
];

export default servicesData;
