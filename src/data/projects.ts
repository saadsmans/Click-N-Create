export interface ProjectCraftFeature {
  title: string;
  detail: string;
}

export interface ProjectPageSection {
  pageNumber: string;
  pageName: string;
  routeLabel: string;
  summary: string;
  dataAndFeatures: string[];
  interactiveElements: string[];
  userOutcome: string;
}

export interface ProjectDesignSystem {
  palette: string;
  typography: string;
  themeModes: string;
  responsiveness: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface BuiltWorkItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  clientName: string;
  clientRole: string;
  category: string;
  year: string;
  themeStyle: string;
  frontImage: string;
  imageAlt: string;
  liveUrl?: string;
  briefDescription: string;
  summary: string;
  overview: string;
  keyFeaturesCraft: ProjectCraftFeature[];
  pagesBreakdown: ProjectPageSection[];
  highlights: string[];
  metrics: ProjectMetric[];
  techStack: string[];
  designSystem: ProjectDesignSystem;
  architectureNotes: string[];
  deliverables: string[];
  accentColor: string;
}

export interface PortfolioProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  metric: string;
  briefDescription: string;
  description: string;
  tags: string[];
  image?: string;
  liveUrl?: string;
}

export interface CaseStudyDetailItem {
  id: string;
  aliases: string[];
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  clientName: string;
  clientRole: string;
  category: string;
  year: string;
  themeStyle: string;
  frontImage?: string;
  imageAlt?: string;
  liveUrl?: string;
  briefDescription: string;
  summary: string;
  overview: string;
  keyFeaturesCraft: ProjectCraftFeature[];
  pagesBreakdown: ProjectPageSection[];
  metrics: ProjectMetric[];
  techStack: string[];
  designSystem: ProjectDesignSystem;
  architectureNotes: string[];
  deliverables: string[];
  accentColor: string;
}

/**
 * Signature live websites & flagship platforms designed & developed by Saad M (Click N Create),
 * complete with real front-page design previews, brief listing copy, and full page-wise data.
 */
export const MY_WORKS: BuiltWorkItem[] = [
  {
    id: 'meridian-travel-planner',
    slug: 'meridian-travel-planner',
    number: '01',
    title: 'Meridian — Luxury Global Travel & Itinerary Planner',
    shortTitle: 'Meridian Travel Planner',
    clientName: 'Meridian',
    clientRole: 'Luxury Editorial Travel Atelier · Global Multi-Country Planner',
    category: 'Editorial Travel Platform & Interactive Planner',
    year: '2026',
    themeStyle: 'Midnight-Obsidian & Warm Alabaster Dual UI',
    frontImage: '/images/work-meridian-front.png',
    imageAlt:
      'Front design screenshot of Meridian — Luxury Global Travel & Itinerary Planner built by Saad M',
    liveUrl: 'https://meridianplanner.vercel.app',
    briefDescription:
      'A refined luxury editorial travel platform covering 140 countries across seven continents with 2026 cost intelligence, a 7-step multi-country itinerary wizard, 3-country compare studio, and print-ready dossiers—running privately with zero sign-up.',
    summary:
      'A refined editorial travel planning platform covering 140 countries across seven continents, pairing bespoke luxury typography with real-world 2026 cost intelligence. Built for effortless multi-country trip design, it features an interactive 7-step itinerary wizard, side-by-side country comparison studio, 8-category budget splitter, and print-ready travel dossiers—all running privately in the browser with zero sign-up required.',
    overview:
      'Meridian is a luxury editorial travel atelier designed to turn complex multi-country trip planning into a calm, intuitive experience. Covering 140 whole countries and 12 curated multi-country route presets, the platform combines curated destination dossiers, scenic rail guides, and a 12-month seasonal calendar with an interactive itinerary builder.',
    keyFeaturesCraft: [
      {
        title: '140-Country Global Directory & 2026 Cost Intelligence',
        detail:
          'Researched 2026 daily budgets across budget, moderate, premium, and luxury tiers, live multi-currency conversion, and nationwide regional guides.',
      },
      {
        title: 'Interactive Multi-Country Planner & 7-Step Wizard',
        detail:
          'Chain multiple countries into a balanced day-by-day itinerary with customizable pace, traveler mix, and interests.',
      },
      {
        title: 'Compare Studio & Group Budget Splitter',
        detail:
          'Compare up to three countries side-by-side on daily spend, best travel windows, and highlights, then split 8-category trip expenses equally or by adult/child weighting.',
      },
      {
        title: 'Private & Portable by Design',
        detail:
          'Instant local persistence for saved trips, favorites, packing checklists, and booking references, complete with portable JSON backup/import and dedicated print-ready itinerary sheets.',
      },
      {
        title: 'Editorial UI & Mobile Optimization',
        detail:
          'High-contrast midnight-obsidian and warm alabaster dual themes, art-directed responsive desktop and mobile hero imagery, Playfair Display luxury typography, and keyboard-first quick search (⌘K).',
      },
    ],
    pagesBreakdown: [
      {
        pageNumber: '01',
        pageName: 'Home & Editorial Atelier Landing',
        routeLabel: '/ (Home)',
        summary:
          'Art-directed luxury entry screen introducing Meridian’s editorial tone, verified 2026 travel metrics, and direct entry points into the planner and 140-country explorer.',
        dataAndFeatures: [
          'Bespoke Playfair Display editorial headline (“The World, Composed Like a Private Masterpiece”) paired with art-directed desktop and mobile hero photography.',
          'Verified platform capability strip highlighting 140 Whole Countries, 2026 Verified Cost Index, 180+ Scenic Rail Routes, and Private Zero-Login Dossiers.',
          'Top navigation bar with direct links to Explore, Plan, Compare, Inspiration, Dashboard, plus global ⌘K search trigger, live currency selector (USD / multi-currency), dark/light theme toggle, and Start Planning CTA.',
        ],
        interactiveElements: [
          'Instant Search (⌘K) command modal accessible from any page',
          'Live multi-currency switcher updating costs platform-wide',
          'Midnight-obsidian and warm alabaster dual theme switcher',
        ],
        userOutcome:
          'Establishes immediate luxury editorial authority and lets travelers jump directly into building a trip or browsing destinations with zero account wall.',
      },
      {
        pageNumber: '02',
        pageName: 'Explore — 140-Country Global Directory & Dossiers',
        routeLabel: '/explore',
        summary:
          'Comprehensive global catalog covering 140 whole countries across all seven continents with researched 2026 daily cost intelligence and nationwide regional guides.',
        dataAndFeatures: [
          'Full 140-country coverage filterable by continent, travel style, daily budget tier, climate, and ideal travel months.',
          'Researched 2026 daily budget breakdowns across four tiers: Budget, Moderate, Premium, and Luxury—recalculated live in the user’s selected currency.',
          'Dedicated country dossiers covering regional circuits, cultural etiquette, visa/entry highlights, signature experiences, and recommended trip lengths.',
        ],
        interactiveElements: [
          'Continent & budget-tier multi-filter controls',
          'One-click Save to Favorites & Add to Compare Studio actions',
          'Direct launch into the itinerary wizard pre-seeded with the chosen country',
        ],
        userOutcome:
          'Replaces dozens of scattered travel blogs and spreadsheets with a unified, cost-verified 2026 global reference.',
      },
      {
        pageNumber: '03',
        pageName: 'Plan — Interactive 7-Step Multi-Country Itinerary Wizard',
        routeLabel: '/plan',
        summary:
          'Guided multi-country trip architect that chains destinations into a balanced day-by-day itinerary tailored to pace, traveler mix, and personal interests.',
        dataAndFeatures: [
          'Structured 7-step flow covering multi-country selection, travel dates & duration, traveler group composition (adults/children), daily pace (relaxed, balanced, ambitious), budget tier, interest themes, and review.',
          'Automatic day-by-day itinerary composition with transit logic, regional allocation, and real-time 2026 cost projections.',
          'Editable day blocks so travelers can adjust stays, add custom notes, and save directly into their private dashboard.',
        ],
        interactiveElements: [
          'Step-by-step wizard progress bar with non-destructive back/forward navigation',
          'Multi-country chaining with customizable night splits',
          'Live cost recalculation as pace, tier, or group size changes',
        ],
        userOutcome:
          'Turns hours of complex multi-country scheduling into a calm, structured 5-minute planning flow.',
      },
      {
        pageNumber: '04',
        pageName: 'Compare Studio & 8-Category Group Budget Splitter',
        routeLabel: '/compare',
        summary:
          'Side-by-side analytical workspace comparing up to three countries simultaneously alongside an 8-category group expense calculator.',
        dataAndFeatures: [
          '3-country side-by-side matrix comparing 2026 daily spend across all four tiers, optimal seasonal windows, highlights, and regional character.',
          '8-category Group Budget Splitter covering accommodation, dining, local transport, intercity/rail transit, experiences, flights, shopping/misc, and contingency.',
          'Supports both equal group splitting and weighted adult/child cost allocation with real-time per-person and total trip outputs.',
        ],
        interactiveElements: [
          'Dynamic country slot pickers (up to 3 simultaneous comparisons)',
          'Interactive 8-category spend sliders and numeric overrides',
          'Equal vs. adult/child weighted split toggle',
        ],
        userOutcome:
          'Helps couples, families, and friend groups decide between competing destinations using real 2026 numbers rather than guesswork.',
      },
      {
        pageNumber: '05',
        pageName: 'Inspiration — Route Presets, Scenic Rail & 12-Month Calendar',
        routeLabel: '/inspiration',
        summary:
          'Curated editorial discovery hub housing 12 multi-country route presets, 180+ scenic rail guides, and a 12-month seasonal travel calendar.',
        dataAndFeatures: [
          '12 curated multi-country route presets engineered for realistic overland and regional pacing across Europe, Asia, the Americas, Africa, and Oceania.',
          '180+ scenic rail guides detailing iconic train journeys, route corridors, and rail-friendly destination pairings.',
          '12-month seasonal calendar pinpointing peak, shoulder, and off-season windows across all 140 destinations.',
        ],
        interactiveElements: [
          'Month-by-month seasonal filter strip (Jan–Dec)',
          'One-click “Load Route Preset into Planner” workflow',
          'Scenic rail corridor discovery cards',
        ],
        userOutcome:
          'Sparks trip ideas grounded in seasonal reality and seamless overland rail logistics.',
      },
      {
        pageNumber: '06',
        pageName: 'Dashboard — Private Local Persistence, JSON Backup & Print Dossiers',
        routeLabel: '/dashboard',
        summary:
          'Zero-login personal workspace storing saved itineraries, favorite destinations, packing checklists, booking references, and print-ready sheets completely locally.',
        dataAndFeatures: [
          'Instant browser-local persistence with zero account creation, tracking cookies, or server-side personal data lock-in.',
          'Unified workspace for saved multi-country trips, favorited countries, interactive packing checklists, and structured booking reference logs.',
          'Portable JSON export/import backup so travelers can transfer or archive their entire travel library across devices.',
          'Dedicated print-ready travel dossier layout formatted cleanly for PDF export or physical trip binders.',
        ],
        interactiveElements: [
          'One-click JSON Backup Export & File Import',
          'Dedicated Print / Save-as-PDF Itinerary Dossier renderer',
          'Checkable packing lists & editable booking reference tracker',
        ],
        userOutcome:
          'Delivers complete privacy, instant offline-ready portability, and magazine-grade printable trip dossiers.',
      },
    ],
    highlights: [
      '140-country global directory across 7 continents with 12 curated multi-country route presets & 2026 cost tiers',
      'Interactive 7-step multi-country itinerary wizard with customizable pace, traveler mix, and scenic rail guides',
      'Side-by-side 3-country Compare Studio & 8-category Group Budget Splitter with adult/child weighting',
      'Zero sign-up private browser persistence with portable JSON backup/import & print-ready travel dossiers',
      'Midnight-obsidian & warm alabaster dual themes, Playfair Display typography, and keyboard-first quick search (⌘K)',
    ],
    metrics: [
      { label: 'Global Directory', value: '140 Countries' },
      { label: 'Trip Engine', value: '7-Step Wizard' },
      { label: 'Rail Guides', value: '180+ Routes' },
      { label: 'Cost Engine', value: '2026 Live Tiers' },
    ],
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Playfair Display',
      '2026 Cost Intelligence',
      '⌘K Quick Search',
      'Local Persistence & JSON I/O',
      'Print-Ready Dossiers',
    ],
    designSystem: {
      palette: 'Midnight-obsidian canvas (#0B0D12), warm alabaster light mode (#F8F5EF), champagne gold editorial accents (#D4AF37).',
      typography: 'Playfair Display luxury editorial serif paired with crisp geometric sans-serif and tabular numerals for budgets.',
      themeModes: 'Full dual-theme architecture (Midnight Obsidian Dark & Warm Alabaster Light) with high-contrast WCAG AA legibility.',
      responsiveness: 'Art-directed separate desktop and mobile hero framing, fluid editorial grids, and dedicated @media print dossier styling.',
    },
    architectureNotes: [
      '100% client-side privacy architecture with structured local storage schema and versioned JSON backup/import.',
      'Real-time multi-currency conversion layer driving all 140 destination budgets, Compare Studio outputs, and 8-category group splits.',
      'Keyboard-first global command palette (⌘K / Ctrl+K) indexing countries, routes, and planning tools in milliseconds.',
      'Print-specific stylesheet transforming interactive itineraries into clean, ink-friendly travel dossiers.',
    ],
    deliverables: [
      '140-Country 2026 Cost Dataset & Dossier UI',
      '7-Step Interactive Multi-Country Itinerary Wizard',
      '3-Country Compare Studio & 8-Category Group Budget Splitter',
      '12 Curated Route Presets, 180+ Rail Guides & 12-Month Calendar',
      'Private Dashboard with JSON Export/Import & Print Dossiers',
      'Live Vercel Production Deployment (meridianplanner.vercel.app)',
    ],
    accentColor: '#D4AF37',
  },
  {
    id: 'hammad-patel-portfolio',
    slug: 'hammad-patel-portfolio',
    number: '02',
    title: 'Hammad Patel — ECE Engineering Portfolio & Live Signal Lab',
    shortTitle: 'Hammad Patel ECE Portfolio',
    clientName: 'Hammad Patel',
    clientRole: 'Final-Year ECE Student · GEC Bharuch (Batch 2023–2027)',
    category: 'Engineering Portfolio & Interactive Lab',
    year: '2026',
    themeStyle: 'Dark Cyber Telemetry UI',
    frontImage: '/images/work-hammad-front.png',
    imageAlt:
      'Front design screenshot of Hammad Patel Electronics & Communication Engineering Portfolio website built by Saad M',
    liveUrl: 'https://hammadpatel.vercel.app',
    briefDescription:
      'A dark-mode cyber telemetry portfolio engineered for final-year ECE undergraduate Hammad Patel (GEC Bharuch), featuring a built-in Live Signal Lab, IIT Bombay CircuitJS & eSim showcase, and instant PDF CV download.',
    summary:
      'A futuristic dark-mode engineering portfolio built for Hammad Patel, an Electronics & Communication Engineering undergraduate at Government Engineering College, Bharuch. Engineered with an interactive Live Signal Lab, glowing cyan telemetry aesthetics, IIT Bombay Spoken Tutorial CircuitJS & eSim SPICE internship showcase, and one-click PDF CV download.',
    overview:
      'Built to position a final-year Electronics & Communication Engineering candidate ahead of core hardware, RF, VLSI, and embedded systems recruiters, this bespoke portfolio transforms academic coursework and simulation labs into an interactive technical showcase. Every page blends dark oscilloscope telemetry aesthetics with structured recruiter-first navigation and instant verification of academic credentials.',
    keyFeaturesCraft: [
      {
        title: 'Dark Oscilloscope & Cyber Telemetry Interface',
        detail:
          'Custom deep-navy canvas paired with neon-cyan signal waveforms, technical monospace telemetry labels, and disciplined readability tailored for engineering hiring managers.',
      },
      {
        title: 'Interactive Live Signal Lab Module',
        detail:
          'Browser-native signal visualization workspace enabling recruiters to interact directly with real-time waveform parameters, frequency modulation concepts, and circuit behaviors.',
      },
      {
        title: 'IIT Bombay Spoken Tutorial Internship Spotlight',
        detail:
          'Dedicated technical breakdown highlighting verified hands-on training in CircuitJS and eSim SPICE analog/digital circuit modeling and simulation.',
      },
      {
        title: 'Recruiter Conversion & Instant PDF CV Export',
        detail:
          'One-click PDF CV trigger, direct WhatsApp chat pathway, and dedicated Hire Me flow tailored specifically for RF, VLSI, Embedded, and DSP internships and graduate roles.',
      },
    ],
    pagesBreakdown: [
      {
        pageNumber: '01',
        pageName: 'Home — Engineering Telemetry Hero & Availability Strip',
        routeLabel: '/ (Home)',
        summary:
          'High-impact dark engineering hero presenting Hammad Patel’s ECE identity, GEC Bharuch batch credentials, specialization focus, and immediate recruiter CTAs.',
        dataAndFeatures: [
          'Clear identity positioning: Final-Year ECE Student at Government Engineering College, Bharuch (Batch 2023–2027 · 6.38 CGPA till Semester 6).',
          'Top bar navigation spanning Home, About, Portfolio, Coursework, Skills, Hire Me, Contact, plus quick PDF CV download button.',
          'Direct hero action buttons for “Hire for ECE Roles”, “Live Signal Lab”, and instant WhatsApp Chat contact.',
        ],
        interactiveElements: [
          'Live animated signal telemetry visual backdrop',
          'Instant PDF CV download button in header and hero',
          'Direct jump triggers to Live Signal Lab and Hire Me sections',
        ],
        userOutcome:
          'Communicates core ECE specializations (RF & Satellite Comm, VLSI & Embedded Systems, Radar & DSP) within the first five seconds of landing.',
      },
      {
        pageNumber: '02',
        pageName: 'About & Engineering Philosophy',
        routeLabel: '/about',
        summary:
          'Personal engineering profile connecting theoretical electronics foundations at GEC Bharuch with hands-on circuit simulation and hardware problem-solving.',
        dataAndFeatures: [
          'Structured biography detailing undergraduate progression in Electronics & Communication Engineering (2023–2027).',
          'Core domain pillars covering RF & Satellite Communication, VLSI & Embedded Systems, and Radar & Digital Signal Processing.',
          'Career readiness summary outlining availability for core ECE graduate roles, VLSI/RTL internships, and hardware engineering projects.',
        ],
        interactiveElements: [
          'Specialization focus cards with domain breakdown',
          'Quick links to academic coursework and project proofs',
        ],
        userOutcome:
          'Gives technical interviewers an authentic narrative of the candidate’s hardware strengths and career trajectory.',
      },
      {
        pageNumber: '03',
        pageName: 'Portfolio & IIT Bombay eSim / CircuitJS Internship',
        routeLabel: '/portfolio',
        summary:
          'Technical project repository featuring circuit simulation work, IIT Bombay Spoken Tutorial internship deliverables, and hardware engineering experiments.',
        dataAndFeatures: [
          'Detailed highlight of IIT Bombay Spoken Tutorial training using CircuitJS and eSim SPICE for analog and digital schematic verification.',
          'Structured project cards detailing circuit objectives, simulation tools used, schematic verification results, and engineering takeaways.',
          'Dedicated entry into the interactive Live Signal Lab directly alongside project case cards.',
        ],
        interactiveElements: [
          'Interactive Live Signal Lab canvas for waveform exploration',
          'Filterable technical project breakdowns',
        ],
        userOutcome:
          'Proves practical circuit simulation competency beyond textbook theory.',
      },
      {
        pageNumber: '04',
        pageName: 'Academic Coursework & GEC Bharuch Credentials',
        routeLabel: '/coursework',
        summary:
          'Semester-by-semester breakdown of core Electronics & Communication Engineering subjects and verified academic milestones.',
        dataAndFeatures: [
          'Verified academic record: Government Engineering College (GEC), Bharuch — Batch 2023–2027, 6.38 CGPA through Semester 6.',
          'Categorized coursework modules across Analog & Digital Electronics, Signals & Systems, Microprocessors & Embedded Systems, RF & Communication Engineering, and VLSI Design.',
          'Lab and certification credentials mapped directly to industry hardware roles.',
        ],
        interactiveElements: [
          'Structured subject domain tabs for rapid recruiter scanning',
        ],
        userOutcome:
          'Enables campus and off-campus recruiters to verify core ECE subject coverage effortlessly.',
      },
      {
        pageNumber: '05',
        pageName: 'Skills, Hire Me & Contact Hub',
        routeLabel: '/skills · /hire-me · /contact',
        summary:
          'Technical capability matrix paired with a frictionless recruiter contact experience and one-click PDF resume access.',
        dataAndFeatures: [
          'Categorized hardware & software skill breakdown: eSim SPICE, CircuitJS, Embedded C, Digital Logic, RF Fundamentals, and DSP concepts.',
          'Dedicated Hire Me page outlining target ECE roles (RF, VLSI, Embedded Systems, Testing & Verification) and immediate availability.',
          'Direct WhatsApp chat integration, email contact form, and instant PDF CV download.',
        ],
        interactiveElements: [
          'One-click PDF CV export',
          'Direct WhatsApp & email recruiter outreach triggers',
        ],
        userOutcome:
          'Converts recruiter profile views directly into interview invitations with zero friction.',
      },
    ],
    highlights: [
      'Custom dark neon-cyan engineering aesthetic tailored for RF, VLSI & DSP recruiters',
      'Built-in Live Signal Lab module demonstrating real-time waveform & circuit concepts',
      'Structured academic credentials highlighting GEC Bharuch (6.38 CGPA) & IIT Bombay Spoken Tutorial training',
      'Instant PDF CV download trigger & direct Hire Me recruiter conversion flow',
    ],
    metrics: [
      { label: 'Core Focus', value: 'RF · VLSI · DSP' },
      { label: 'Interactive Lab', value: 'Live Signal Lab' },
      { label: 'Academic Record', value: '6.38 CGPA (Sem 6)' },
      { label: 'Load Speed', value: '<0.7s FCP' },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Interactive Canvas', 'PDF CV Export'],
    designSystem: {
      palette: 'Deep obsidian navy background (#050B14) with oscilloscope cyan (#00F0FF) and crisp white technical typography.',
      typography: 'Geometric display headers paired with technical monospace telemetry labels for instant engineering character.',
      themeModes: 'Bespoke dark cyber telemetry theme optimized for glowing waveform contrast and crisp readability.',
      responsiveness: 'Mobile-first stacked telemetry cards and touch-friendly Live Signal Lab controls.',
    },
    architectureNotes: [
      'Lightweight interactive Canvas-based Live Signal Lab running smoothly at 60 FPS without heavy external charting bloat.',
      'Sub-0.7s First Contentful Paint engineered via clean component architecture and optimized asset loading.',
      'Dedicated recruiter-focused information hierarchy placing CV download and role fit front and center.',
    ],
    deliverables: [
      'Bespoke 7-Section ECE Engineering Portfolio',
      'Interactive Browser-Based Live Signal Lab',
      'IIT Bombay CircuitJS & eSim Internship Showcase',
      'Academic Coursework & Skills Matrix',
      'One-Click PDF CV & WhatsApp Recruiter Flow',
      'Live Vercel Production Deployment (hammadpatel.vercel.app)',
    ],
    accentColor: '#00F0FF',
  },
  {
    id: 'bhola-mohammed-owais-portfolio',
    slug: 'bhola-mohammed-owais-portfolio',
    number: '03',
    title: 'Bhola Mohammed Owais — AI & Data Science Portfolio',
    shortTitle: 'Bhola Owais AI Portfolio',
    clientName: 'Bhola Mohammed Owais',
    clientRole: 'B.Tech CSE (Artificial Intelligence) · Parul University, Vadodara',
    category: 'AI / Data Engineering Portfolio & Interactive Lab',
    year: '2026',
    themeStyle: 'Crisp Light Research Editorial UI',
    frontImage: '/images/work-owais-front.png',
    imageAlt:
      'Front design screenshot of Bhola Mohammed Owais Artificial Intelligence and Data Science Portfolio website built by Saad M',
    liveUrl: 'https://owaisdashboard.vercel.app',
    briefDescription:
      'A crisp light-mode editorial research portfolio built for B.Tech CSE (AI) engineer Bhola Mohammed Owais (Parul University, 7.57 CGPA), spotlighting his 99.4% PII-masking Financial RAG system, 468-pt Face Mesh pipeline, and Interactive Data Lab.',
    summary:
      'A crisp, modern light-mode technical portfolio built for Bhola Mohammed Owais, a B.Tech CSE (AI) student at Parul University (CGPA 7.57). Designed to highlight applied AI engineering—spotlighting his Privacy-Guard AI Financial RAG Assistant (99.4% PII masking accuracy), 468-point Face Mesh Tracking, <45ms Geo Query Latency, and an Interactive Data Lab.',
    overview:
      'Engineered with the clean visual clarity of a modern AI research lab publication, this portfolio presents Bhola Mohammed Owais’s production AI systems, computer vision pipelines, and data engineering metrics without visual clutter. Structured into five focused sections, it lets AI hiring managers immediately inspect verified benchmarks, explore interactive visualizers, and download his resume.',
    keyFeaturesCraft: [
      {
        title: 'Crisp Editorial Light-Mode Research Aesthetic',
        detail:
          'High-contrast paper-white canvas with cobalt-blue technical accents designed for effortless scanning by AI/ML engineering leads and data science recruiters.',
      },
      {
        title: 'Flagship Privacy-Guard AI Financial RAG Spotlight',
        detail:
          'Prominent architectural breakdown highlighting 99.4% PII masking accuracy, ChromaDB vector retrieval, and secure financial document QA workflows.',
      },
      {
        title: 'Computer Vision & Geospatial Performance Benchmarks',
        detail:
          'Quantified engineering proof showcasing 468-point real-time Face Mesh Tracking in OpenCV and sub-45ms geospatial query latency across 3 production systems.',
      },
      {
        title: 'Interactive Data Lab & Technical Visualizers',
        detail:
          'Hands-on browser module demonstrating Python, SQL, Pandas, ChromaDB, and OpenCV capabilities alongside verified Parul University & NPTEL credentials.',
      },
    ],
    pagesBreakdown: [
      {
        pageNumber: '01',
        pageName: 'Overview — Research Editorial Hero & Verified KPI Strip',
        routeLabel: '/ (Overview)',
        summary:
          'Clean light-mode research landing introducing Bhola Mohammed Owais’s B.Tech CSE (AI) profile at Parul University alongside immediate headline production metrics.',
        dataAndFeatures: [
          'Clear academic & engineering identity: B.Tech CSE (Artificial Intelligence), Parul University, Vadodara (2023–2027 · CGPA 7.57).',
          'Top-line verified benchmark strip: 3 Production Systems, 99.4% PII Masking Accuracy, 468 pts Face Mesh Tracking, and <45ms Geo Query Latency.',
          'Streamlined 5-section navigation: Overview, Projects & Visualizers, Skills & Lab, Academic & AI, and Resume.',
        ],
        interactiveElements: [
          'Direct anchor/view jumps into Projects & Visualizers and Interactive Data Lab',
          'One-click Resume access in primary navigation',
        ],
        userOutcome:
          'Presents quantified AI engineering credibility immediately upon arrival.',
      },
      {
        pageNumber: '02',
        pageName: 'Projects & Visualizers — RAG, Vision & Geospatial Systems',
        routeLabel: '/projects-visualizers',
        summary:
          'Deep technical showcase of three production AI and data engineering builds with interactive visual walkthroughs and benchmark cards.',
        dataAndFeatures: [
          'Privacy-Guard AI Financial RAG Assistant: End-to-end document intelligence pipeline achieving 99.4% PII masking accuracy using Python and ChromaDB vector retrieval.',
          'Real-Time 468-Point Face Mesh Tracking: Computer vision landmark pipeline built with OpenCV for dense facial geometry tracking.',
          'High-Speed Geospatial Query System: SQL & Python spatial query engine achieving under 45ms latency.',
        ],
        interactiveElements: [
          'Project architecture visualizers illustrating data flow and model checkpoints',
          'Benchmark comparison cards with verified accuracy and latency figures',
        ],
        userOutcome:
          'Shows hiring teams real production metrics and system architecture rather than generic toy notebooks.',
      },
      {
        pageNumber: '03',
        pageName: 'Skills & Interactive Data Lab',
        routeLabel: '/skills-lab',
        summary:
          'Structured AI/Data stack taxonomy paired with an interactive browser-based Data Lab showcasing practical Python, SQL, and pipeline concepts.',
        dataAndFeatures: [
          'Core AI & Data stack coverage: Python, SQL, Pandas, ChromaDB, OpenCV, RAG pipelines, and data preprocessing.',
          'Interactive Data Lab sandbox allowing visitors to explore structured data transformations, vector retrieval logic, and PII redaction demonstrations.',
          'Clear separation between Machine Learning / NLP, Computer Vision, and Data Engineering toolsets.',
        ],
        interactiveElements: [
          'Interactive Data Lab playground panels',
          'Categorized technical proficiency matrix',
        ],
        userOutcome:
          'Demonstrates hands-on technical mastery interactively in the browser.',
      },
      {
        pageNumber: '04',
        pageName: 'Academic & AI Credentials — Parul University & NPTEL',
        routeLabel: '/academic-ai',
        summary:
          'Verified university performance, specialization coursework, and national-level NPTEL certification records.',
        dataAndFeatures: [
          'Parul University, Vadodara — B.Tech Computer Science & Engineering (Artificial Intelligence), Batch 2023–2027, CGPA 7.57.',
          'Verified NPTEL Certification in Computer Networks alongside core AI, Machine Learning, DBMS, and Data Structures coursework.',
          'Academic timeline highlighting technical milestones and research focus areas.',
        ],
        interactiveElements: [
          'Structured academic credential verification cards',
        ],
        userOutcome:
          'Provides clear academic validation for AI/ML internships and graduate engineering screens.',
      },
      {
        pageNumber: '05',
        pageName: 'Resume & Recruiter Contact',
        routeLabel: '/resume',
        summary:
          'Dedicated recruiter-ready CV view and direct outreach module optimized for rapid candidate shortlisting.',
        dataAndFeatures: [
          'Structured web resume mirroring verified projects, technical stack, Parul University CGPA (7.57), and NPTEL Computer Networks certification.',
          'Instant resume download trigger and direct email/LinkedIn contact links.',
          'Mobile-optimized layout for recruiters reviewing candidates on any device.',
        ],
        interactiveElements: [
          'One-click Resume download & print view',
          'Direct recruiter contact action buttons',
        ],
        userOutcome:
          'Streamlines technical screening from initial profile view to interview scheduling.',
      },
    ],
    highlights: [
      'Clean editorial light-mode research layout built for maximum readability by AI & data hiring managers',
      'Featured flagship project spotlight for Privacy-Guard AI Financial RAG Assistant with verified KPI badges',
      'Interactive Data Lab section showcasing Python, SQL, Pandas, ChromaDB, and OpenCV competencies',
      'Mobile-first responsive cards with instant recruiter contact & resume download pathways',
    ],
    metrics: [
      { label: 'PII Masking', value: '99.4% Accuracy' },
      { label: 'Vision Pipeline', value: '468 pts Mesh' },
      { label: 'Geo Queries', value: '<45ms Latency' },
      { label: 'Academic CGPA', value: '7.57 · B.Tech AI' },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Data Lab UI', 'Responsive Grid'],
    designSystem: {
      palette: 'Crisp alabaster-white surface (#FFFFFF / #F8FAFC) with research cobalt-blue (#2563EB) focal accents and slate-900 typography.',
      typography: 'Modern geometric sans-serif headings with monospace tabular numerals for ML accuracy and query latency metrics.',
      themeModes: 'Clean high-contrast light editorial research theme crafted for distraction-free technical reading.',
      responsiveness: 'Fluid responsive card grids optimized for desktop recruiter reviews and mobile sharing.',
    },
    architectureNotes: [
      'Structured component hierarchy mirroring a clean technical monograph with zero visual noise.',
      'Interactive Data Lab widgets implemented purely on the frontend for instant responsiveness.',
      'SEO-friendly metadata and fast initial render tailored for LinkedIn and resume link sharing.',
    ],
    deliverables: [
      '5-Section Editorial AI & Data Science Portfolio',
      'Privacy-Guard Financial RAG & Vision Project Visualizers',
      'Interactive Data Lab Showcase Module',
      'Parul University & NPTEL Academic Credentials Section',
      'Recruiter-Ready Resume & Contact Flow',
      'Live Vercel Production Deployment (owaisdashboard.vercel.app)',
    ],
    accentColor: '#2563EB',
  },
];

export const CASE_STUDY_DETAILS: CaseStudyDetailItem[] = [];

export const PROJECTS: PortfolioProjectItem[] = [
  {
    id: 'work_meridian',
    slug: 'meridian-travel-planner',
    title: 'Meridian — Luxury Global Travel & Itinerary Planner',
    client: 'Meridian Travel Atelier',
    category: 'Editorial Web App & Travel Platform',
    year: '2026',
    metric: '140 Countries · 7 Continents',
    briefDescription:
      'Luxury editorial travel planning platform covering 140 countries with 2026 cost intelligence, a 7-step itinerary wizard, compare studio, and print-ready dossiers.',
    description:
      'Luxury editorial travel planning platform pairing Playfair Display typography with 2026 cost intelligence, a 7-step multi-country itinerary wizard, 3-country compare studio, 8-category group budget splitter, ⌘K quick search, and print-ready dossiers with zero sign-up required.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', '2026 Cost Engine', '7-Step Wizard', '⌘K Search'],
    image: '/images/work-meridian-front.png',
    liveUrl: 'https://meridianplanner.vercel.app',
  },
  {
    id: 'work_hammad',
    slug: 'hammad-patel-portfolio',
    title: 'Hammad Patel — ECE Portfolio & Signal Lab',
    client: 'Hammad Patel (GEC Bharuch)',
    category: 'Engineering Portfolio',
    year: '2026',
    metric: 'Live Interactive Signal Lab',
    briefDescription:
      'Dark-mode cyber telemetry portfolio for final-year ECE engineer Hammad Patel featuring a Live Signal Lab, IIT Bombay eSim/CircuitJS showcase, and instant PDF CV.',
    description:
      'Dark-mode cyber engineering portfolio featuring IIT Bombay eSim/CircuitJS project highlights, RF & VLSI specialization showcase, and instant PDF resume export.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Signal Lab'],
    image: '/images/work-hammad-front.png',
    liveUrl: 'https://hammadpatel.vercel.app',
  },
  {
    id: 'work_owais',
    slug: 'bhola-mohammed-owais-portfolio',
    title: 'Bhola Mohammed Owais — AI & Data Portfolio',
    client: 'Bhola Mohammed Owais (Parul University)',
    category: 'AI & Data Portfolio',
    year: '2026',
    metric: '99.4% PII RAG Spotlight',
    briefDescription:
      'Crisp light-mode AI & Data Engineering showcase spotlighting Privacy-Guard Financial RAG (99.4% PII masking), 468-pt Face Mesh tracking, and an Interactive Data Lab.',
    description:
      'Editorial light-mode AI & Data Engineering showcase featuring Privacy-Guard Financial RAG metrics, 468-pt Face Mesh tracking highlights, and Interactive Data Lab.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Data Lab'],
    image: '/images/work-owais-front.png',
    liveUrl: 'https://owaisdashboard.vercel.app',
  },
];

export type UnifiedProjectDetail = CaseStudyDetailItem & {
  sourceType: 'built-work' | 'case-study';
};

export function resolveProjectSlug(idOrTitle: string): string {
  const cleaned = (idOrTitle || '').trim().toLowerCase();
  const builtMatch = MY_WORKS.find(
    (w) => w.slug.toLowerCase() === cleaned || w.id.toLowerCase() === cleaned
  );
  if (builtMatch) return builtMatch.slug;

  const caseMatch = CASE_STUDY_DETAILS.find(
    (c) =>
      c.slug.toLowerCase() === cleaned ||
      c.id.toLowerCase() === cleaned ||
      c.aliases.some((a) => a.toLowerCase() === cleaned)
  );
  if (caseMatch) return caseMatch.slug;

  return cleaned
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getAllUnifiedProjects(): UnifiedProjectDetail[] {
  const built: UnifiedProjectDetail[] = MY_WORKS.map((w) => ({
    ...w,
    aliases: [w.id, w.slug],
    sourceType: 'built-work',
  }));
  const cases: UnifiedProjectDetail[] = CASE_STUDY_DETAILS.map((c) => ({
    ...c,
    sourceType: 'case-study',
  }));
  return [...built, ...cases];
}

export function findUnifiedProjectBySlug(
  slug: string,
  cmsProjects?: Array<{
    id: string;
    title: string;
    client?: string;
    category?: string;
    year?: string;
    metric?: string;
    description?: string;
    tags?: string[];
    liveUrl?: string;
  }>
): UnifiedProjectDetail | undefined {
  const normalized = (slug || '').trim().toLowerCase();
  const all = getAllUnifiedProjects();

  const exact = all.find(
    (p) =>
      p.slug.toLowerCase() === normalized ||
      p.id.toLowerCase() === normalized ||
      p.aliases.some((a) => a.toLowerCase() === normalized)
  );
  if (exact) return exact;

  // Fallback for any custom project added via Admin CMS
  if (Array.isArray(cmsProjects)) {
    const cmsMatch = cmsProjects.find(
      (p) =>
        p.id.toLowerCase() === normalized ||
        resolveProjectSlug(p.title) === normalized
    );
    if (cmsMatch) {
      return {
        id: cmsMatch.id,
        aliases: [cmsMatch.id],
        slug: resolveProjectSlug(cmsMatch.id),
        number: '10',
        title: cmsMatch.title,
        shortTitle: cmsMatch.title,
        clientName: cmsMatch.client || 'Click N Create Client',
        clientRole: `${cmsMatch.category || 'Custom Digital Build'} · ${cmsMatch.year || '2026'}`,
        category: cmsMatch.category || 'Web Development',
        year: cmsMatch.year || '2026',
        themeStyle: 'Bespoke Production UI',
        liveUrl:
          cmsMatch.liveUrl && !cmsMatch.liveUrl.includes('example.com')
            ? cmsMatch.liveUrl
            : undefined,
        briefDescription: cmsMatch.description || 'Custom web platform engineered by Saad M at Click N Create.',
        summary: cmsMatch.description || 'Custom web platform engineered by Saad M at Click N Create.',
        overview:
          cmsMatch.description ||
          'Engineered end-to-end by Saad M at Click N Create with modern architecture, sub-second speed, and clean responsive design.',
        keyFeaturesCraft: [
          {
            title: 'Bespoke Architecture & Performance',
            detail: 'Engineered from the ground up with clean TypeScript architecture and sub-second page transitions.',
          },
          {
            title: 'Measured Client Outcome',
            detail: cmsMatch.metric ? `Delivered verified impact: ${cmsMatch.metric}.` : 'Built around measurable business conversion goals.',
          },
        ],
        pagesBreakdown: [
          {
            pageNumber: '01',
            pageName: 'Landing & Core Experience',
            routeLabel: '/ (Home)',
            summary: cmsMatch.description || 'Primary entry experience tailored to the client’s audience.',
            dataAndFeatures: [
              'Responsive high-speed interface engineered for desktop and mobile visitors.',
              `Built using ${(cmsMatch.tags || ['React', 'TypeScript']).join(', ')}.`,
            ],
            interactiveElements: ['Responsive navigation & conversion CTAs'],
            userOutcome: cmsMatch.metric || 'High-speed, conversion-ready digital experience.',
          },
        ],
        metrics: [
          { label: 'Key Result', value: cmsMatch.metric || 'Production Ready' },
          { label: 'Category', value: cmsMatch.category || 'Web Build' },
          { label: 'Year', value: cmsMatch.year || '2026' },
        ],
        techStack: cmsMatch.tags || ['React', 'TypeScript', 'Tailwind CSS'],
        designSystem: {
          palette: 'Tailored brand palette with high-contrast WCAG AA readability.',
          typography: 'Modern display and geometric body typography.',
          themeModes: 'Responsive theme tuned to client brand positioning.',
          responsiveness: 'Mobile-first layout engineered across phones, tablets, and desktops.',
        },
        architectureNotes: [
          'Clean modular frontend architecture with technical SEO and fast page speed.',
        ],
        deliverables: [
          'Bespoke Website / Web Application Build',
          'Responsive Multi-Device QA',
          'Deployment & Handover Support',
        ],
        accentColor: '#38BDF8',
        sourceType: 'case-study',
      };
    }
  }

  return undefined;
}
