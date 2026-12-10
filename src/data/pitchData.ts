export type ChapterId =
  | 'opening'
  | 'founders'
  | 'team'
  | 'focus'
  | 'products'
  | 'uae-market'
  | 'rcm-cyber'
  | 'dubai-compliance'
  | 'fund-ask'
  | 'terms-legal'
  | 'closing';

export interface ChapterMeta {
  id: ChapterId;
  index: string;
  navGroup: 'Overview' | 'Team' | 'Products' | 'UAE Market' | 'Financials' | 'Terms';
  shortLabel: string;
  title: string;
  subtitle: string;
  sceneMode:
    | 'core'
    | 'founders'
    | 'layers'
    | 'exploded'
    | 'uae-bridge'
    | 'gtm'
    | 'dubai'
    | 'capital'
    | 'terms'
    | 'closing';
  cameraPreset: {
    pos: [number, number, number];
    target: [number, number, number];
  };
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'opening',
    index: '01',
    navGroup: 'Overview',
    shortLabel: 'Vision & Traction',
    title: 'StellarOne Health Technologies',
    subtitle: 'UAE Healthcare RCM Agentic AI, Cybersecurity & Proven Execution Velocity',
    sceneMode: 'core',
    cameraPreset: { pos: [0, 2.4, 9.2], target: [0, 0.4, 0] },
  },
  {
    id: 'founders',
    index: '02',
    navGroup: 'Overview',
    shortLabel: 'Founders & Directors',
    title: 'Board of Directors & Founding Leadership',
    subtitle: '50+ combined years across US/Global Healthcare RCM, Agentic AI, Operations & HR',
    sceneMode: 'founders',
    cameraPreset: { pos: [4.2, 2.8, 7.6], target: [0, 0.5, 0] },
  },
  {
    id: 'team',
    index: '03',
    navGroup: 'Team',
    shortLabel: 'Superintelligent Team',
    title: 'Our Superintelligent Team',
    subtitle: 'Core Principal Architects & Autonomous Multi-Agent Operations Workforce',
    sceneMode: 'layers',
    cameraPreset: { pos: [-4.0, 2.9, 8.0], target: [0, 0.5, 0] },
  },
  {
    id: 'focus',
    index: '04',
    navGroup: 'Overview',
    shortLabel: 'Ecosystem Layers',
    title: 'Four Ecosystem Layers, One Shared Foundation',
    subtitle: 'Cross-platform intelligence flywheel from UAE hospital RCM to merchant AI',
    sceneMode: 'layers',
    cameraPreset: { pos: [-4.6, 3.2, 8.2], target: [0, 0.4, 0] },
  },
  {
    id: 'products',
    index: '05',
    navGroup: 'Products',
    shortLabel: 'Product Suite',
    title: 'Product Portfolio & Current Deployment Stages',
    subtitle: 'Official 2026 Catalogue products, T37 Emergency PWA & addressable market valuations',
    sceneMode: 'exploded',
    cameraPreset: { pos: [0.5, 4.2, 9.8], target: [0, 0.8, 0] },
  },
  {
    id: 'uae-market',
    index: '06',
    navGroup: 'UAE Market',
    shortLabel: 'UAE RCM & ROI',
    title: 'Agentic AI for UAE Healthcare RCM Outsourcing',
    subtitle: 'Verified Market Trajectory, TAM/SAM/SOM & Transparent Dubai Clinic ROI Simulator',
    sceneMode: 'uae-bridge',
    cameraPreset: { pos: [5.5, 2.6, 6.8], target: [0.6, 0.5, 0] },
  },
  {
    id: 'rcm-cyber',
    index: '07',
    navGroup: 'UAE Market',
    shortLabel: 'RCM & Cybersecurity',
    title: 'UAE RCM & Healthcare Cybersecurity Services',
    subtitle: 'How Agentic AI is surging across UAE RCM, ADHICS V2, NESA & Competitive Positioning',
    sceneMode: 'gtm',
    cameraPreset: { pos: [-5.2, 2.4, 7.2], target: [-0.4, 0.4, 0] },
  },
  {
    id: 'dubai-compliance',
    index: '08',
    navGroup: 'UAE Market',
    shortLabel: 'Dubai Setup & Pricing',
    title: 'Dubai Registration, Compliance & Service Pricing',
    subtitle: 'Jurisdiction comparison (IFZA/Dtec, DHCC, Mainland), NABIDH/eClaimLink & AI Pricing',
    sceneMode: 'dubai',
    cameraPreset: { pos: [3.4, 4.4, 7.6], target: [0, 0.5, 0] },
  },
  {
    id: 'fund-ask',
    index: '09',
    navGroup: 'Financials',
    shortLabel: '₹1 Cr Ask & Margins',
    title: 'UAE RCM Services Investment Ask & Allocation Model',
    subtitle: 'Interactive capital simulator centered at ₹1 Cr across Dubai Expansion, Infrastructure & Reserves',
    sceneMode: 'capital',
    cameraPreset: { pos: [0, 3.6, 8.8], target: [0, 0.6, 0] },
  },
  {
    id: 'terms-legal',
    index: '10',
    navGroup: 'Terms',
    shortLabel: 'Partner vs Investor',
    title: 'Partner vs. Investor Benefits, Indicative Terms & ROI',
    subtitle: 'Market-benchmarked seed terms with citations, 10%–20% partner track & legal safeguards',
    sceneMode: 'terms',
    cameraPreset: { pos: [-3.8, 3.0, 8.0], target: [0, 0.5, 0] },
  },
  {
    id: 'closing',
    index: '11',
    navGroup: 'Terms',
    shortLabel: 'Closing',
    title: 'Partner With StellarOne Health Technologies',
    subtitle: 'Visionary healthcare RCM & enterprise AI execution ready for Dubai deployment',
    sceneMode: 'closing',
    cameraPreset: { pos: [0, 2.2, 8.4], target: [0, 0.5, 0] },
  },
];

export interface FounderProfile {
  id: string;
  name: string;
  role: string;
  experienceYears: string;
  domainFocus: string;
  bioLines: [string, string, string];
}

export interface CoreTeamMember {
  name: string;
  role: string;
  specialty: string;
}

export interface AutonomousAgentMember {
  name: string;
  division: string;
  responsibility: string;
}

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  layer:
    | 'Enterprise & Clinical AI'
    | 'Human Potential & Mind'
    | 'Physical Living Lab'
    | 'Small Business & Merchant AI'
    | 'Civic & Emergency AI';
  accentHex: string;
  overview: string;
  capabilities: string[];
  currentStage: string;
  stagePercent: number;
  marketOpportunity: string;
  roiSummary: string;
  audienceAndRegion: string;
  etaLaunch: string;
  fundAlignmentNote: string;
}

export const PORTFOLIO_CATALOGUE_PDF_URL =
  '/assets/aistudio/StellarOne_Health_Technologies___Full_Product_Portfolio_Catalogue_2_4ef6f127.pdf';

export const DATA_SOURCES = [
  {
    id: 'gvr-me-rcm',
    label: 'Grand View Research — Middle East RCM Market ($8.32B in 2024 → $21.68B by 2033, >11% CAGR)',
    url: 'https://www.grandviewresearch.com/horizon/outlook/revenue-cycle-management-market/middle-east',
  },
  {
    id: 'imarc-mea-rcm',
    label: 'IMARC Group — Middle East & Africa Healthcare RCM Market (11.15% CAGR)',
    url: 'https://www.imarcgroup.com/middle-east-africa-revenue-cycle-management-market',
  },
  {
    id: 'mohap-ai',
    label: 'UAE MoHAP & HealthTech Asia — Agentic AI targeted across 50%+ of health operational workflows (UAE AI 2031)',
    url: 'https://healthtechasia.co',
  },
  {
    id: 'doh-adhics',
    label: 'Abu Dhabi DoH — ADHICS V2 Cyber Standard (Aug 2024) & Responsible AI Framework',
    url: 'https://www.doh.gov.ae/',
  },
  {
    id: 'dha-eclaimlink',
    label: 'Dubai Health Authority (DHA) — eClaimLink Claims Portal & NABIDH HIE Standards',
    url: 'https://www.eclaimlink.ae/',
  },
  {
    id: 'uae-pdpl',
    label: 'UAE Federal Decree-Law No. 45 of 2021 — Personal Data Protection Law (Health Data Residency)',
    url: 'https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws',
  },
];

export const DEAL_TERM_SOURCES = [
  {
    label: 'Y Combinator Post-Money SAFE Standard (15%–20% discount, MFN & conversion benchmarks)',
    url: 'https://www.ycombinator.com/documents',
  },
  {
    label: 'Carta State of Pre-Seed & Seed Benchmarks (SAFE vs priced round dilution & caps)',
    url: 'https://carta.com/data/',
  },
  {
    label: '100X.VC / TreeLife — India iSAFE (CCPS) Seed Instrument Standard',
    url: 'https://treelife.in/',
  },
];

export const TRACTION_SNAPSHOT = {
  agentixMetrics: {
    status: 'Live',
    liveClients: 4,
    inPipeline: 1,
    shortlisted: 20,
    qualified: '50+',
  },
  clinicExpansionWin:
    'Signed a client group of clinics and medical centres to expand RCM, coding automation, and cybersecurity-hardened operations.',
  t37ProjectTitle: 'T37 Emergency Command Centre (PWA · Built with AI Studio)',
  t37ProjectSummary:
    'Rapidly engineered and field-deployed a mission-critical Progressive Web App (PWA) command centre using AI Studio to support the Tamil Nadu Forest Department’s search, recapture, and rehabilitation operation for tiger T37 at Vandalur Zoo (Dec 2026).',
};

export const INSTITUTIONAL_BACKING = {
  totalCreditGrantsUsd: '$150,000',
  highlights: [
    {
      label: 'Startup India · DPIIT',
      title: 'Government of India DPIIT Recognized Startup',
      detail: 'Officially recognized under Startup India (DPIIT) for healthcare technology & enterprise AI innovation.',
    },
    {
      label: 'Y Combinator',
      title: 'Shortlisted by Y Combinator',
      detail: 'Selected in Y Combinator application shortlisting, validating global product ambition and execution velocity.',
    },
    {
      label: 'IIHMR Incubation · Top Cohort (300+ Startups)',
      title: 'Shortlisted Among 300+ Startups Across India',
      detail:
        'Provides expert medical advisory from IIHMR professors & medical professionals, clinical validation, Indian Medical Association (IMA) regulations & compliance alignment, and expert healthcare community access.',
    },
    {
      label: 'IIT Madras · HTIC Incubation',
      title: 'Healthcare Technology Innovation Centre (HTIC), IIT Madras',
      detail:
        'Provides deep-tech expert guidance, specialized healthcare engineering labs, student intern talent support, and clinical technology validation.',
    },
  ],
  creditPerks: [
    {
      provider: 'Total Credit Pool',
      value: '$150,000',
      detail: 'Non-dilutive startup cloud, AI compute, and enterprise software grants',
    },
    {
      provider: 'AWS Activate',
      value: '$5,000',
      detail: 'Production cloud hosting, HIPAA/PDPL-aligned VPC infrastructure',
    },
    {
      provider: 'NVIDIA GPU Credits',
      value: 'GPU Compute',
      detail: 'Accelerated LLM inference & medical coding model training credits',
    },
    {
      provider: 'Zoho Startup Credits',
      value: 'Enterprise Suite',
      detail: 'CRM, People, Books & multi-agent automation integration stack',
    },
  ],
  communityNote:
    'Backed by additional startup accreditations, partner perks, and engineering community support from leading global technology ecosystems.',
};

export const FOUNDERS_DATA: FounderProfile[] = [
  {
    id: 'praveen',
    name: 'Praveen Jay',
    role: 'Managing Director & Co-Founder',
    experienceYears: '17 Years · Healthcare RCM & BI',
    domainFocus: 'Healthcare RCM Operations, Business Intelligence, Client Service Management & Solutioning Architecture',
    bioLines: [
      'Brings 17 years of deep operational mastery in Healthcare Revenue Cycle Management and Business Intelligence.',
      'Serves as Client Service Management & Solutioning Architect bridging enterprise billing teams and automated workflows.',
      'Leads hospital group relationships, SLA governance, and UAE healthcare RCM delivery architecture.',
    ],
  },
  {
    id: 'sarath',
    name: 'Sarathkumar',
    role: 'Director & Co-Founder',
    experienceYears: '15 Years · US Healthcare & Agentic AI',
    domainFocus: 'US Healthcare, Learning & Development, Agentic AI Architecture for Healthcare Tech & Enterprises',
    bioLines: [
      '15 years of domain experience across US Healthcare operations and enterprise Learning & Development (L&D).',
      'Principal Agentic AI Architect behind StellarOne’s multi-agent RAAVAN, OneCode, and rapid PWA deployments.',
      'Drives product engineering velocity from clinical coding pipelines to mission-critical field command centres.',
    ],
  },
  {
    id: 'vaidehi',
    name: 'Vaidehi',
    role: 'Director — StellarOne Health & Partner — agentix.one',
    experienceYears: 'Director · HR & Agentix One Partner',
    domainFocus: 'Human Resources (HR), Talent Architecture & agentix.one Commercial Partnerships',
    bioLines: [
      'Serves as Director at StellarOne Health Technologies with core leadership focus on Human Resources (HR).',
      'Co-leads agentix.one as a Partner, driving merchant onboarding, client success, and operational scaling.',
      'Oversees talent pipelines and cross-functional team readiness across India and upcoming UAE operations.',
    ],
  },
  {
    id: 'mukesh',
    name: 'Mukesh',
    role: 'Director & Co-Founder',
    experienceYears: '7 Years · Healthcare Operations',
    domainFocus: 'Healthcare Operations & Process Excellence',
    bioLines: [
      '7 years of hands-on execution in Healthcare Operations and structured Process Excellence.',
      'Designs repeatable clinical-administrative SOPs that translate directly into automated agentic workflows.',
      'Manages service delivery standards across multi-clinic medical centre expansions.',
    ],
  },
  {
    id: 'pavithra',
    name: 'Pavithra',
    role: 'Director',
    experienceYears: '7 Years · Healthcare Tech & QC',
    domainFocus: 'Learning & Development, Quality Control in Healthcare Tech & Client Services',
    bioLines: [
      '7 years in Healthcare Technology spanning Learning & Development, Quality Control, and Client Services.',
      'Governs human-in-the-loop quality benchmarks, security sign-offs, and client satisfaction metrics.',
      'Ensures zero-defect operational compliance across healthcare deployments and shared enterprise services.',
    ],
  },
];

export const CORE_HUMAN_TEAM: CoreTeamMember[] = [
  {
    name: 'Anish',
    role: 'Principal Architect',
    specialty: 'Enterprise systems architecture, multi-cloud VPCs & scalable AI infrastructure',
  },
  {
    name: 'Riyaz',
    role: 'Medical Coding — Automation & Agentix Lead',
    specialty: 'ICD-10/CPT coding automation, HITL audit pipelines & Agentix delivery leadership',
  },
  {
    name: 'Manoj',
    role: 'Agentic AI / ML Engineer',
    specialty: 'Autonomous multi-agent reasoning graphs, LLM orchestration & model evaluation',
  },
  {
    name: 'Surya',
    role: 'Operations Automation',
    specialty: 'Workflow scripting, clinic integration pipelines & operational SLA automation',
  },
  {
    name: 'Sakthi Singh',
    role: 'Business Transformation',
    specialty: 'Enterprise change management, healthcare process re-engineering & GTM enablement',
  },
];

export const SUPERINTELLIGENT_AGENTS: AutonomousAgentMember[] = [
  {
    name: 'Captain Stellar',
    division: 'Orchestration Core',
    responsibility: 'Multi-agent coordinator splitting complex cross-functional objectives across specialist bots and unifying outputs.',
  },
  {
    name: 'Code Assistant & D for Developer',
    division: 'Engineering & Web Ops',
    responsibility: 'Continuous code reviews, repository automation, and live Agentix One / Zoho CRM web platform maintenance.',
  },
  {
    name: 'CyberCop',
    division: 'Security & Posture Audit',
    responsibility: 'Automated read-only cloud & application security auditing across Azure, AWS, and production web endpoints.',
  },
  {
    name: 'Research Agent & Venture Lab',
    division: 'Intelligence & MVP Studio',
    responsibility: 'Market sizing, competitor synthesis, revenue modeling, and rapid MVP / UI prototyping.',
  },
  {
    name: 'Stellar Sales & Zoho Agent',
    division: 'Revenue & CRM Pipeline',
    responsibility: 'Lead scoring, proposal drafting, follow-up sequencing, and Zoho CRM / Zoho One synchronization.',
  },
  {
    name: 'HR-TA Agent & Mocha',
    division: 'People & Shared Services',
    responsibility: 'Talent sourcing, interview scheduling, Zoho People onboarding, and Microsoft 365 shared operations.',
  },
];

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 'raavan',
    name: 'RAAVAN',
    tagline: 'US & UAE Healthcare RCM AI Agent',
    layer: 'Enterprise & Clinical AI',
    accentHex: '#10B981',
    overview:
      'Autonomous multi-agent Revenue Cycle Management workforce built on stellaragents.in for healthcare providers, clinics, and billing teams.',
    capabilities: [
      'Claim scrubbing & pre-submission payer validation (eClaimLink / US clearinghouses)',
      'ICD-10 / CPT coding audits aligned with payer rules',
      'Payer denial root-cause analysis',
      'Formal appeal generation with mandatory Human-in-the-Loop (HITL) sign-off',
    ],
    currentStage: 'Active Commercial Benchmark · UAE Adaptation Ready',
    stagePercent: 90,
    marketOpportunity: 'Middle East RCM: $8.32B (2024) → $21.68B (2033) · UAE RCM: $528M → $880M+ (2030)',
    roiSummary:
      'PDF 20-FTE Benchmark ($30K/FTE = $600K baseline): 40% effort automated ($240K saved) + $150K denial recovery/yr vs $180K Y1 ($120K renewal) = 117% Y1 ROI · 5.5 mo payback · $750K 3-yr net gain (179% ROI)',
    audienceAndRegion: 'US & UAE hospitals, specialty physician groups, clinic chains & RCM BPOs',
    etaLaunch: 'Q2 2026 UAE Commercial Rollout',
    fundAlignmentNote: 'Core Anchor of the ₹1 Cr UAE RCM Expansion Fund.',
  },
  {
    id: 'onecode',
    name: 'OneCode',
    tagline: 'Healthcare Medical Coding Agent',
    layer: 'Enterprise & Clinical AI',
    accentHex: '#06B6D4',
    overview:
      'AI-powered medical coding automation converting clinical documentation into accurate, audit-ready codes for provider and billing teams.',
    capabilities: [
      'Automated ICD-10 / CPT code assignment',
      'Documentation-gap and compliance checks',
      'Coder review with Human-in-the-Loop (HITL) sign-off',
      'Feeds clean claims directly into RAAVAN workflows',
    ],
    currentStage: 'V1 Ready to Deploy',
    stagePercent: 92,
    marketOpportunity: 'Bundled core component of the $528M → $880M+ UAE Healthcare RCM Automation market',
    roiSummary:
      'Feeds clean, audit-ready claims directly into RAAVAN workflows (no standalone figures added beyond official product catalogue)',
    audienceAndRegion: 'Hospitals, specialty physician groups, medical billing companies & RCM BPOs (UAE & US)',
    etaLaunch: 'V1 Ready to Deploy (Bundled with RAAVAN UAE)',
    fundAlignmentNote:
      'Deployed alongside RAAVAN inside the ₹1 Cr Dubai AI & RCM fund (while PALAI remains ring-fenced separately).',
  },
  {
    id: 'agentix-one',
    name: 'Agentix One (agentix.one)',
    tagline: 'Core Business AI for Merchants & SMEs (Partner: Vaidehi)',
    layer: 'Small Business & Merchant AI',
    accentHex: '#14B8A6',
    overview:
      'AI agents and custom integration services led with Director & Partner Vaidehi, helping clinics, SMEs, and merchant shops automate daily workflows.',
    capabilities: [
      'Autonomous customer triage, appointment booking & invoicing workflows',
      'Custom system & Zoho CRM integration services',
      'Guided onboarding with subscription + setup commercial model',
      'Cross-sell vehicle for Dubai clinics, pharmacies & SMEs',
    ],
    currentStage: 'Live · 4 Current Clients · 1 Pipeline · 20 Shortlisted · 50+ Qualified',
    stagePercent: 95,
    marketOpportunity: '$18B+ MENA & India SMB AI Automation & Managed Services Market',
    roiSummary: 'Subscription + setup model with rapid SMB operational leverage',
    audienceAndRegion: 'Clinics, medical centres, retail & service merchants · India & UAE',
    etaLaunch: 'Live Now (UAE Merchant Pack Q2 2026)',
    fundAlignmentNote: 'Co-deployed in Dubai as rapid-cashflow SME & clinic front-office AI.',
  },
  {
    id: 't37-command',
    name: 'T37 Emergency Command Centre (PWA)',
    tagline: 'Rapid Field-Command PWA · Vandalur Zoo Tiger Rescue (Dec 2026)',
    layer: 'Civic & Emergency AI',
    accentHex: '#F59E0B',
    overview:
      'Mission-critical Progressive Web App (PWA) command centre built rapidly using AI Studio to support the Tamil Nadu Forest Department’s search, recapture, and rehabilitation operation for tiger T37 at Vandalur Zoo.',
    capabilities: [
      'Real-time multi-agency field search coordination across 92-hectare rescue perimeter',
      'Offline-resilient PWA architecture for dense forest & low-connectivity zones',
      'Thermal-drone, camera-trap & veterinary team tracking workflows',
      'Demonstrates sub-week mission-critical AI Studio engineering velocity',
    ],
    currentStage: 'Live Field-Deployed Case Study (December 2026)',
    stagePercent: 100,
    marketOpportunity: 'Proves extreme rapid-response engineering capability for enterprise & government SLAs',
    roiSummary: 'Delivered immediate digital command readiness for high-stakes multi-agency operations',
    audienceAndRegion: 'Tamil Nadu Forest Department · Arignar Anna Zoological Park (Vandalur)',
    etaLaunch: 'Deployed Dec 2026',
    fundAlignmentNote: 'Execution proof point demonstrating AI Studio speed and field reliability.',
  },
  {
    id: 'easymed',
    name: 'Easy Med',
    tagline: 'AI Telehealth & Digital Care App',
    layer: 'Enterprise & Clinical AI',
    accentHex: '#38BDF8',
    overview:
      'AI-assisted telehealth and primary care platform connecting patients with qualified doctors for seamless remote consultations.',
    capabilities: [
      'Intelligent symptom intake',
      'Structured clinical summaries & e-prescriptions',
      'Multilingual voice / chat navigation',
      'Consent-led digital health record continuity',
    ],
    currentStage: 'Under Development',
    stagePercent: 55,
    marketOpportunity: '$3.5B+ GCC & India Digital Outpatient & Telehealth Care Market',
    roiSummary: 'Streamlines remote clinical intake and post-visit continuity',
    audienceAndRegion: 'Patients, rural & urban clinics, tele-consultation networks · iOS, Android & Web',
    etaLaunch: 'Under Development [Target ETA To Be Confirmed]',
    fundAlignmentNote: 'Phase-2 UAE clinical expansion subject to DHA telehealth permit.',
  },
  {
    id: 'oneup',
    name: 'OneUp',
    tagline: '8D Wellness & Personal Wellness Coach',
    layer: 'Human Potential & Mind',
    accentHex: '#22C55E',
    overview:
      'Holistic life-optimization coach mapping daily habits across 8 Wellness Dimensions (Physical, Mental, Emotional, Social, Environmental, Occupational, Intellectual, Spiritual).',
    capabilities: [
      'Tailored micro-routines across 8 Wellness Dimensions',
      'Longitudinal progress scoring & integrative lifestyle nudges',
      'Mobile App + B2B corporate wellness cohort dashboard',
    ],
    currentStage: 'Soon to be on Play Store & App Store',
    stagePercent: 85,
    marketOpportunity: '$65B+ Corporate & Preventive Digital Wellness Market',
    roiSummary: 'Recurring B2C & corporate wellness cohort SaaS subscriptions',
    audienceAndRegion: 'Working professionals, corporate wellness cohorts & preventive health seekers',
    etaLaunch: 'Imminent Play Store & App Store Release',
    fundAlignmentNote: 'Independent wellness app; cross-marketed to UAE corporate cohorts.',
  },
  {
    id: 'onehd',
    name: 'OneHD',
    tagline: 'ADHD Amplifier App',
    layer: 'Human Potential & Mind',
    accentHex: '#A855F7',
    overview:
      'Neuro-affirming productivity and executive-function amplifier designed specifically for ADHD minds.',
    capabilities: [
      'Dopamine-friendly micro-sprints & visual time-anchoring',
      'Low-friction focus timers & energy-matched task sequencing',
      'Cross-platform iOS, Android & Desktop architecture',
    ],
    currentStage: 'Prototype',
    stagePercent: 45,
    marketOpportunity: '$4.8B+ Neurodiversity & Cognitive Productivity Software Market',
    roiSummary: 'High-retention consumer productivity subscription model',
    audienceAndRegion: 'Neurodivergent professionals, creators, students & adults · Global',
    etaLaunch: 'Prototype Stage [ETA To Be Confirmed]',
    fundAlignmentNote: 'Built on shared behavioral coaching engine; outside UAE RCM capex.',
  },
  {
    id: 'oneed',
    name: 'OneEd',
    tagline: 'Student Mental Wellness Intelligence & Academic AI',
    layer: 'Human Potential & Mind',
    accentHex: '#0EA5E9',
    overview:
      'Adaptive academic companion and early-warning emotional wellness platform combining AI study scaffolding with burnout detection.',
    capabilities: [
      'Personalized AI study scaffolding & exam-stress pacing',
      'Confidential mood check-ins & early burnout detection',
      'Guided escalation pathways to institutional counselors',
    ],
    currentStage: 'Prototype / Institutional Discovery',
    stagePercent: 50,
    marketOpportunity: '$12B+ EdTech & Student Behavioral Health Market',
    roiSummary: 'B2B institutional & B2C annual licensing',
    audienceAndRegion: 'Schools, colleges, universities, coaching institutes & counseling cells',
    etaLaunch: '[ETA To Be Confirmed]',
    fundAlignmentNote: 'Shared behavioral engine; separate from ₹1 Cr UAE RCM budget.',
  },
  {
    id: 'ones',
    name: 'OneS',
    tagline: 'Sexual Compatibility Calibration & SexEd App',
    layer: 'Human Potential & Mind',
    accentHex: '#EC4899',
    overview:
      'Science-backed, judgment-free intimate wellness and relationship education platform with consent-first communication frameworks.',
    capabilities: [
      'Structured compatibility calibration assessments',
      'Consent-first communication frameworks',
      'Medically reviewed sexual health education (Privacy-first mobile app)',
    ],
    currentStage: 'Design & Content Curation',
    stagePercent: 40,
    marketOpportunity: '$3.2B+ Intimate Wellness & Relationship Literacy Digital Market',
    roiSummary: 'Privacy-first freemium & couple subscription model',
    audienceAndRegion: 'Adults & couples seeking evidence-based relationship literacy',
    etaLaunch: '[ETA To Be Confirmed]',
    fundAlignmentNote: 'Separate consumer wellness track; outside ₹1 Cr UAE RCM scope.',
  },
  {
    id: 'palai',
    name: 'PALAI (பாலை)',
    tagline: 'Phygital Sanctuary & Integrative Rehabilitation Blueprint',
    layer: 'Physical Living Lab',
    accentHex: '#84CC16',
    overview:
      'Flagship phygital sanctuary planned at Malaikodi foothills in Ussoor, Vellore (~0.55 acre concept footprint) uniting Tamil Siddha medicine with AI care continuity.',
    capabilities: [
      'Qualified Siddha (Naatu Vaithiyam), Varma Kalai & native Mooligai herbal gardens',
      'Bilingual kiosks, QR botanical traceability & OneUp / Easy Med tele-follow-up',
      '280 km value-engineered regional craft & rammed-earth supply chain',
    ],
    currentStage: 'In talks with the Tamil Nadu Government',
    stagePercent: 60,
    marketOpportunity: '$180B+ Global Wellness Tourism & Medical Rehabilitation Sector',
    roiSummary: 'Hybrid revenue: residential suites, day programmes, OPD rehab & digital subscriptions',
    audienceAndRegion: 'Preventive wellness seekers, chronic rehab guests · India & GCC Inbound',
    etaLaunch: 'Govt Talks Active · Phased Sanctuary Rollout',
    fundAlignmentNote:
      'Kept strictly separate from the ₹1 Cr Dubai RCM AI fund; positioned for cross-referred UAE medical tourism.',
  },
];

export const UAE_RCM_MARKET_SERIES = [
  { year: '2021', middleEastUsdB: 6.1, uaeRcmUsdM: 310, phase: 'Historical' },
  { year: '2022', middleEastUsdB: 6.8, uaeRcmUsdM: 345, phase: 'Historical' },
  { year: '2023', middleEastUsdB: 7.5, uaeRcmUsdM: 382, phase: 'Historical' },
  { year: '2024', middleEastUsdB: 8.32, uaeRcmUsdM: 425, phase: 'Historical' },
  { year: '2025', middleEastUsdB: 9.25, uaeRcmUsdM: 474, phase: 'Baseline' },
  { year: '2026', middleEastUsdB: 10.3, uaeRcmUsdM: 528, phase: 'Current' },
  { year: '2027', middleEastUsdB: 11.45, uaeRcmUsdM: 589, phase: 'Projected' },
  { year: '2028', middleEastUsdB: 12.74, uaeRcmUsdM: 657, phase: 'Projected' },
  { year: '2029', middleEastUsdB: 14.18, uaeRcmUsdM: 733, phase: 'Projected' },
  { year: '2030', middleEastUsdB: 15.8, uaeRcmUsdM: 880, phase: 'Projected' },
];

export const DUBAI_JURISDICTIONS = [
  {
    name: 'General Free Zone (IFZA / Dtec)',
    recommended: true,
    fitFor: 'B2B Healthcare RCM SaaS, Agentic AI (RAAVAN / OneCode / Agentix One) & Cybersecurity Services',
    registrationFeeAed: 'AED 3,000 – 5,000',
    annualLicenseAed: 'AED 11,500 – 25,000',
    officeDeskAed: 'AED 5,000 – 15,000 (Flexi-desk)',
    visaSetupAed: 'AED 3,000 – 5,000',
    totalYear1Aed: 'AED 22,500 – 40,000',
    totalYear1Inr: '₹5.1L – ₹9.1L',
    regulatoryNote: '100% foreign ownership, fastest 5–10 day incorporation. Ideal Phase-1 vehicle for B2B UAE RCM AI services.',
  },
  {
    name: 'Dubai Healthcare City (DHCC)',
    recommended: false,
    fitFor: 'Dedicated healthcare ecosystem prestige, clinical research partnerships, hospital proximity',
    registrationFeeAed: 'AED 5,050',
    annualLicenseAed: 'AED 15,000 – 16,550',
    officeDeskAed: 'AED 12,000 – 35,000+',
    visaSetupAed: 'AED 3,500 – 5,500',
    totalYear1Aed: 'AED 35,550 – 62,000+',
    totalYear1Inr: '₹8.1L – ₹14.1L+',
    regulatoryNote: 'Governed by DHCA/DHCR. Requires CPQ non-clinical or clinical operational permit if touching patient EMRs.',
  },
  {
    name: 'Dubai Mainland (DET + DHA)',
    recommended: false,
    fitFor: 'Direct contracting with UAE public/government hospitals & regulated Telehealth/SaMD deployment',
    registrationFeeAed: 'AED 3,000 – 7,000',
    annualLicenseAed: 'AED 15,000 – 30,000',
    officeDeskAed: 'AED 20,000+ (Ejari mandatory)',
    visaSetupAed: 'AED 4,000 – 6,000',
    totalYear1Aed: 'AED 45,000 – 75,000+',
    totalYear1Inr: '₹10.3L – ₹17.1L+',
    regulatoryNote: 'Mandatory DHA Health Regulation Sector approval for clinical software/telehealth (Easy Med Phase-2 expansion).',
  },
];

export const UAE_COMPLIANCE_PILLARS = [
  {
    authority: 'UAE PDPL (Federal Decree-Law No. 45 of 2021)',
    requirement: 'Health Data Classification & Residency',
    scope: 'Health records are Sensitive Personal Data. Explicit patient consent + UAE-hosted VPC (AWS me-central-1 UAE / Azure UAE North) prevents cross-border penalty exposure.',
    estCostAed: 'AED 8,000 – 18,000/yr (UAE Cloud VPC + DPO review)',
  },
  {
    authority: 'DoH ADHICS V2 & NESA Information Assurance',
    requirement: 'Healthcare Cybersecurity & Responsible AI',
    scope: 'ADHICS V2 (effective Aug 2024) mandates continuous risk posture, MFA, audit logging & HITL AI governance for entities handling PHI and hospital billing streams.',
    estCostAed: 'AED 10,000 – 18,000 (Zero-trust hardening & CyberCop audit)',
  },
  {
    authority: 'DHA eClaimLink & NABIDH (Dubai)',
    requirement: 'Electronic Claims & HIE Interoperability',
    scope: 'Mandatory schema validation for Dubai claims (eClaimLink) and clinical record exchange (NABIDH). RAAVAN + OneCode pre-scrubbing plugs directly into clinic EMR exports.',
    estCostAed: 'AED 10,000 – 20,000 (API middleware & certification)',
  },
  {
    authority: 'MOHAP SaMD Boundary Governance',
    requirement: 'Administrative AI vs. Medical Device Line',
    scope: 'Positioning RAAVAN & OneCode strictly as Revenue Cycle & Coding Co-pilots with HITL sign-off avoids prolonged SaMD clinical device registration delays.',
    estCostAed: 'AED 5,000 – 10,000 (Legal scope attestation)',
  },
];

export const UAE_SERVICE_PRICING = [
  {
    service: 'RAAVAN UAE RCM Core',
    target: 'Single-site Polyclinics & Dental/Derma Centers (5–20 doctors)',
    setupFee: 'AED 7,500 (₹1.7L)',
    monthlyFee: 'AED 4,500 – 7,500 / mo (₹1.0L – ₹1.7L)',
    margin: '74% Gross Margin',
  },
  {
    service: 'RAAVAN + OneCode Enterprise',
    target: 'Multi-specialty Hospital Groups & RCM BPOs',
    setupFee: 'AED 22,000 (₹5.0L)',
    monthlyFee: 'AED 14,000 – 28,000 / mo or 1.8%–2.5% recovery share',
    margin: '71% Gross Margin',
  },
  {
    service: 'UAE Healthcare Cybersecurity & ADHICS/PDPL Readiness',
    target: 'Dubai/Abu Dhabi Clinics & Health-Tech Operators',
    setupFee: 'AED 12,000 – 25,000',
    monthlyFee: 'AED 3,500 – 6,500 / mo continuous posture & SOC',
    margin: '70% Gross Margin',
  },
  {
    service: 'Agentix One UAE Business Pack',
    target: 'SME Clinics, Pharmacies, Retail & Service Merchants',
    setupFee: 'AED 3,500 (₹80K)',
    monthlyFee: 'AED 1,499 – 3,200 / mo (₹34K – ₹73K)',
    margin: '78% Gross Margin',
  },
];

export const COMPETITOR_MATRIX = [
  {
    capability: 'Autonomous Multi-Agent Claim Scrubbing',
    stellarOne: 'Full multi-agent graph (RAAVAN + OneCode)',
    legacyBpo: 'Manual human queues',
    erpAddons: 'Static rule templates',
    genericAi: 'Single-prompt chat wrapper',
  },
  {
    capability: 'UAE eClaimLink + ADHICS V2 / PDPL Hardening',
    stellarOne: 'Native schema engine + CyberCop security checks',
    legacyBpo: 'High coder attrition & manual risk',
    erpAddons: 'Slow vendor patch cycles',
    genericAi: 'No payer or UAE cyber compliance context',
  },
  {
    capability: 'Denial Root-Cause & Appeal Drafting',
    stellarOne: 'Automated appeal with HITL sign-off',
    legacyBpo: 'Reactive, 15–30 day lag',
    erpAddons: 'Reporting only, no drafting',
    genericAi: 'Hallucination risk without citations',
  },
  {
    capability: 'Payback Period & Cost Efficiency',
    stellarOne: '5.5 months · 117% Year-1 ROI (PDF Benchmark)',
    legacyBpo: 'High fixed FTE payroll',
    erpAddons: '12–18 mo heavy IT capex',
    genericAi: 'Unproven enterprise ROI',
  },
  {
    capability: 'Adjacent SME Cross-Sell (agentix.one)',
    stellarOne: 'Live front-desk & merchant AI included',
    legacyBpo: 'None',
    erpAddons: 'None',
    genericAi: 'Fragmented point tools',
  },
];

export const FINANCIAL_PROJECTIONS_BASE = [
  {
    period: 'Months 1–6 (UAE Setup & Anchor Pilots)',
    uaeClinics: 4,
    agentixMerchants: 8,
    revenueInrL: 16,
    opCostInrL: 24,
    grossMarginPct: 68,
  },
  {
    period: 'Months 7–12 (RCM Commercial Scaling)',
    uaeClinics: 14,
    agentixMerchants: 24,
    revenueInrL: 64,
    opCostInrL: 38,
    grossMarginPct: 72,
  },
  {
    period: 'Year 2 (Multi-Emirate & BPO Channel)',
    uaeClinics: 38,
    agentixMerchants: 65,
    revenueInrL: 215,
    opCostInrL: 118,
    grossMarginPct: 75,
  },
  {
    period: 'Year 3 (GCC Hub & Enterprise Scale)',
    uaeClinics: 82,
    agentixMerchants: 140,
    revenueInrL: 490,
    opCostInrL: 255,
    grossMarginPct: 77,
  },
];

export const formatInrLakhs = (lakhs: number): string => {
  if (lakhs < 100) return `₹${lakhs}L`;
  const cr = Number((lakhs / 100).toFixed(2));
  return `₹${cr} Cr`;
};

export const PARTNER_VS_INVESTOR_ROWS = [
  {
    dimension: 'Primary Capital / Contribution',
    investor: 'Financial Capital (₹50L–₹2 Cr, centered at ₹1 Cr Seed)',
    partner: 'UAE Clinic/Hospital Introductions, Regional Channel Ops & Co-Deployment',
  },
  {
    dimension: 'Agreement Structure',
    investor: 'iSAFE (CCPS) or Priced Seed Equity (Indicative Standard)',
    partner: 'Strategic UAE Channel & Revenue-Share Agreement (10%–20% Subject to Partnering)',
  },
  {
    dimension: 'Primary Benefit Mechanism',
    investor: '20% Conversion Discount · MFN Protection · Series A Pro-Rata Rights',
    partner: '10%–20% Recurring Net-Margin Share on Sourced UAE RCM & Cyber Contracts',
  },
  {
    dimension: 'Cash-Flow / ROI Timeline',
    investor: '14–20 mo operational break-even; 3.5x–6x target multiple at 36–48 mo',
    partner: 'Quarterly cash-flow distributions starting once UAE retainers go live',
  },
  {
    dimension: 'Governance & IP Protection',
    investor: '1x Non-Participating Liquidation Pref · 4-Yr Founder Vesting (1-Yr Cliff)',
    partner: 'Source IP retained by StellarOne; mutually agreed territory SLA milestones',
  },
];

export const INDICATIVE_INVESTOR_BENCHMARKS = [
  {
    term: 'Instrument & Legal Form',
    benchmark: 'iSAFE (structured as CCPS) or Post-Money SAFE',
    source: '100X.VC / Y Combinator Standard',
  },
  {
    term: 'Conversion Discount Rate',
    benchmark: '15% – 20% discount to next priced round (Indicative)',
    source: 'YC SAFE & Carta Seed Benchmarks',
  },
  {
    term: 'Indicative Seed Valuation Cap',
    benchmark: '₹12 Cr – ₹18 Cr ($1.4M – $2.1M) for ₹1 Cr Bridge (Indicative)',
    source: 'Carta Pre-Seed/Seed AI SaaS Benchmarks',
  },
  {
    term: 'Liquidation Preference',
    benchmark: '1x Non-Participating Preference',
    source: 'Standard Institutional Seed Term Sheet',
  },
  {
    term: 'Founder Vesting & Governance',
    benchmark: '4-Year Vesting with 1-Year Cliff + Quarterly MIS Reporting',
    source: 'NVCA / Carta Seed Standards',
  },
];
