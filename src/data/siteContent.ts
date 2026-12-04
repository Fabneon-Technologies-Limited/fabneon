export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Software Development', href: '#software-development' },
  { label: 'AI Solutions', href: '#ai-solutions' },
  { label: 'Products', href: '#products' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Industries', href: '#industries' },
  { label: 'Blog', href: '#blog' },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' }
];

export interface PortfolioItem {
  image: string;
  title: string;
  description: string;
  link: string;
  badge: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    image: '/assets/images/proj_gkiti.webp',
    title: 'Global Knowledge (GKITI) — BTEB Certified EdTech Platform',
    description: 'Enterprise training platform for Bangladesh\'s premier BTEB accredited (Code: 23415) mobile repair institute. Anti-piracy video DRM, instant QR certificates & admissions.',
    link: 'https://gkinstitutebd.com',
    badge: 'Govt. Accredited Ecosystem'
  },
  {
    image: '/assets/images/cs_repairsoft_real.webp',
    title: 'RepairSoft — Repair Bench & Workshop OS',
    description: 'Enterprise repair shop operating system for mobile tool inventory, component IC tracking, multi-stage repair tickets, POS, and WhatsApp automation.',
    link: 'https://repairsoft.fabneon.com',
    badge: 'Live SaaS Product'
  },
  {
    image: '/assets/images/cs_fabpharma_real.webp',
    title: 'FabPharma — Healthcare & Retail Pharmacy ERP',
    description: 'Smart pharmaceutical management system featuring automated drug expiry alerts, batch tracking, multi-counter POS, and wholesale inventory restocking.',
    link: '#case-studies',
    badge: 'Healthcare ERP'
  },
  {
    image: '/assets/images/cs_centraio_real.webp',
    title: 'Centraio Higher Education Campus ERP',
    description: 'High-availability multi-tenant university and college operating system with automated CGPA grading, fee ledgers, and biometric attendance.',
    link: '#case-studies',
    badge: 'Campus Cloud OS'
  },
  {
    image: '/assets/images/proj_pos.webp',
    title: 'High-Speed Retail POS & Inventory Engine',
    description: 'Sub-second Point of Sale system with thermal ESC/POS receipt generation, barcode matrix, and real-time ledger accounting.',
    link: '#software-development',
    badge: 'Retail POS Engine'
  },
  {
    image: '/assets/images/proj_erp.webp',
    title: 'Enterprise Supply Chain & Logistics ERP',
    description: 'Mission-critical resource planning software for global supply chain pipelines, multi-warehouse tracking, and automated procurement.',
    link: '#software-development',
    badge: 'Enterprise Architecture'
  },
  {
    image: '/assets/images/cs_madrasah_real.webp',
    title: 'Madrasah Management System (MMS OS)',
    description: 'Purpose-built residential academy ERP featuring 30-Para Quran Hifz progress radar, hostel dining hall quota control, and parent SMS billing.',
    link: '#case-studies',
    badge: 'Residential ERP'
  },
  {
    image: '/assets/images/proj_crm.webp',
    title: 'Enterprise Lead & Client CRM',
    description: 'Client relationship management tool tailored for tracking enterprise leads, multi-stage conversion pipelines, and sales stages.',
    link: '#software-development',
    badge: 'Enterprise CRM'
  },
  {
    image: '/assets/images/cs_itrust_real.webp',
    title: 'iTrust E-Commerce Platform (Nuxt 3 SSR)',
    description: 'High-conversion consumer storefront with sub-second checkout, automated 64-district thana shipping matrix, and server-side Meta CAPI.',
    link: 'https://itrust.com.bd',
    badge: 'Sub-Second E-Commerce'
  },
  {
    image: '/assets/images/proj_hrms.webp',
    title: 'Enterprise HRMS & Automated Payroll Suite',
    description: 'Centralized human resources portal for automated payroll ledgers, employee directories, tax deduction, and biometric attendance.',
    link: '#software-development',
    badge: 'Enterprise HRMS'
  },
  {
    image: '/assets/images/proj_fleet.webp',
    title: 'Intelligent Fleet Management & Telemetry System',
    description: 'Nationwide logistics tracking platform featuring live GPS telemetry, delivery route optimization, and vehicle fuel metrics.',
    link: '#contact',
    badge: 'Logistics Telemetry'
  }
];

export const teamMembers = [
  {
    id: 1,
    name: 'Mahfuz Ahmad',
    role: 'Founder & Lead Engineer',
    image: '/assets/images/team_mahfuz.webp',
    colorClass: 'text-[var(--brand-teal)]',
    shadowClass: 'hover:shadow-[var(--glow-teal)]'
  },
  {
    id: 2,
    name: 'Golam Rabbani',
    role: 'Senior Software Engineer',
    image: '/assets/images/team_rabbani.webp',
    colorClass: 'text-[var(--brand-gold)]',
    shadowClass: 'hover:shadow-[var(--glow-gold)]',
    objectPosition: '50% 15%'
  },
  {
    id: 3,
    name: 'Oishi Farzana',
    role: 'Senior UI/UX Expert & Frontend Engineer',
    image: '/assets/images/team_oishi.webp',
    colorClass: 'text-[var(--brand-teal)]',
    shadowClass: 'hover:shadow-[var(--glow-teal)]'
  },
  {
    id: 4,
    name: 'Samiha Rahman',
    role: 'Frontend Engineer',
    image: '/assets/images/team_samiha.webp',
    colorClass: 'text-[var(--brand-purple)]',
    shadowClass: 'hover:shadow-[var(--glow-purple)]'
  },
  {
    id: 5,
    name: 'Al Mamun',
    role: 'Software Engineer',
    image: '/assets/images/team_al_mamun.webp',
    colorClass: 'text-[var(--brand-gold)]',
    shadowClass: 'hover:shadow-[var(--glow-gold)]'
  }
];

export const partners = [
  { name: 'GK Institute (GKITI)', url: '/assets/images/proj_gkiti.webp', logo: '/assets/images/proj_gkiti.webp' },
  { name: 'RepairSoft', url: '/assets/images/cs_repairsoft_real.webp', logo: '/assets/images/cs_repairsoft_real.webp' },
  { name: 'Centraio ERP', url: '/assets/images/cs_centraio_real.webp', logo: '/assets/images/cs_centraio_real.webp' },
  { name: 'iTrust BD', url: '/assets/images/cs_itrust_real.webp', logo: '/assets/images/cs_itrust_real.webp' },
  { name: 'BTEB Certified', url: '/assets/images/cs_gkiti_lab.webp', logo: '/assets/images/cs_gkiti_lab.webp' }
];

export const techStack1 = [
  { name: 'Vue.js', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg' },
  { name: 'React', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'TypeScript', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'Node.js', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'Python', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'PyTorch / AI', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg' },
  { name: 'PostgreSQL', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'Redis', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
  { name: 'Docker', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-plain.svg' },
  { name: 'AWS Cloud', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' }
];

export const techStack2 = [
  { name: 'Next.js', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
  { name: 'Tailwind CSS', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'FastAPI', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
  { name: 'Flutter', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg' },
  { name: 'Android', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg' },
  { name: 'iOS', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apple/apple-original.svg' },
  { name: 'Supabase', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg' },
  { name: 'Kubernetes', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-plain.svg' },
  { name: 'Ubuntu', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ubuntu/ubuntu-plain.svg' },
  { name: 'GitHub', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' }
];

export const processSteps = [
  {
    number: '01',
    title: 'Discovery & Strategic Architecture',
    description: 'We deeply analyze your business workflows, transaction bottlenecks, security needs, and AI automation opportunities.'
  },
  {
    number: '02',
    title: 'UI/UX & Interactive Prototyping',
    description: 'Our design team constructs high-fidelity wireframes, ergonomic design systems, and rapid interactive mockups.'
  },
  {
    number: '03',
    title: 'High-Performance Engineering',
    description: 'We build clean, modular architectures using modern frameworks, sub-second databases, and production-grade LLM pipelines.'
  },
  {
    number: '04',
    title: 'Rigorous Security & QA Verification',
    description: 'Automated unit suites, stress testing, edge case penetration analysis, and load verification ensure zero-failure uptime.'
  },
  {
    number: '05',
    title: 'Zero-Downtime Cloud Deployment',
    description: 'Automated CI/CD pipelines, SSL provisioning, containerized cluster orchestration, and automated database backups.'
  },
  {
    number: '06',
    title: 'Proactive SLA & Continuous Evolution',
    description: '24/7 telemetry monitoring, automated security patch cycles, database tuning, and continuous AI model optimization.'
  }
];

export const impactStats = [
  { value: 150, suffix: '+', label: 'Enterprise Systems Delivered' },
  { value: 40, suffix: '+', label: 'Countries Supported' },
  { value: 99.98, suffix: '%', label: 'Guaranteed System Uptime' },
  { value: 25, suffix: 'M+', label: 'Lines of Secure Code' }
];

export const testimonials = [
  {
    quote: 'Fabneon completely transformed our legacy ERP into a lightning-fast cloud OS. Their attention to sub-second database queries and proactive WhatsApp automation cut our manual ticket processing by 70%.',
    author: 'Tariqul Islam',
    role: 'Chief Technology Officer, Global Electronics Network',
    image: '/assets/images/client_1.webp'
  },
  {
    quote: 'The video DRM encryption and QR certificate verification ecosystem they built for our 23-year-old institute eliminated digital piracy 100%. They are Bangladesh\'s finest engineering team.',
    author: 'Nazmul Hasan',
    role: 'Founder & Chairman, Global Knowledge Institute (BTEB 23415)',
    image: '/assets/images/client_2.webp'
  },
  {
    quote: 'Their deep mastery of AI workflows, Vue 3, and PostgreSQL is extraordinary. They act as our dedicated engineering SWAT team rather than an agency.',
    author: 'Nusrat Jahan',
    role: 'VP of Product Engineering, Synthetix Corp',
    image: '/assets/images/client_3.webp'
  }
];

export const faqItems = [
  {
    question: 'Who is Fabneon Technologies Limited?',
    answer: 'Fabneon Technologies Limited is a premier enterprise software and AI innovation company founded in 2024 and headquartered in Rajshahi, Bangladesh. We architect scalable enterprise ERPs, cloud SaaS operating systems (RepairSoft, FabPharma), and applied AI solutions (custom chatbots, business automation, OCR document processing) for clients across Bangladesh and 40+ countries.'
  },
  {
    question: 'What AI solutions does Fabneon develop for businesses?',
    answer: 'We architect and deploy 6 primary AI solutions: (1) AI Customer Support Chatbots for E-commerce & businesses, (2) AI Business Automation for SMEs & enterprises, (3) AI-Powered ERPs for Manufacturing & supply chains, (4) AI Education Assistants for Schools & universities, (5) High-accuracy AI Document Processing for Offices & institutions, and (6) AI Analytics Dashboards for Business Owners.'
  },
  {
    question: 'What flagship products has Fabneon built?',
    answer: 'Our proprietary product ecosystem includes: RepairSoft — a cloud workshop OS powering electronics repair centers (repairsoft.fabneon.com); FabPharma — an intelligent healthcare and retail pharmacy ERP with automated expiry radars; Centraio — a higher education campus cloud OS; and MMS — an all-in-one residential academy management system.'
  },
  {
    question: 'What software did Fabneon build for Global Knowledge Institute (GKITI)?',
    answer: 'Fabneon engineered the complete digital campus platform for Global Knowledge Institute (GKITI) — Bangladesh\'s premier, BTEB-certified (Code: 23415) mobile repair training academy with 23+ years experience. Features include forensic watermark video DRM, automated QR certificate verification, and nationwide admissions automation.'
  },
  {
    question: 'How do you ensure data security and confidentiality in custom AI systems?',
    answer: 'We implement enterprise-grade security protocols: zero data retention on public LLM APIs, private self-hosted models or isolated VPC deployments, row-level database security (RLS), and end-to-end encrypted storage complying with GDPR and international data privacy benchmarks.'
  },
  {
    question: 'How can we get a consultation or formal quotation?',
    answer: 'You can request an instant scope estimate directly using our online quotation builder in the Contact section, email our lead engineering architects at contact@fabneon.com, or reach us via corporate WhatsApp (+8801569149839). We typically provide detailed architectural breakdowns within 24 hours.'
  }
];

// ==========================================
// 6 CORE APPLIED AI SOLUTIONS (USER SPECIFIED)
// ==========================================
export interface AISolution {
  id: string;
  title: string;
  targetAudience: string;
  badge: string;
  summary: string;
  description: string;
  features: string[];
  metrics: string;
  realWorldProject: string;
  techStack: string[];
  demoType: 'chat' | 'automation' | 'erp' | 'education' | 'document' | 'analytics';
  interactiveDemo: {
    badge: string;
    headline: string;
    samplePrompt: string;
    sampleResponse: string;
    metricLabel: string;
    metricValue: string;
  };
}

export const aiSolutions: AISolution[] = [
  {
    id: 'customer-support-chatbot',
    title: 'AI Customer Support Chatbot',
    targetAudience: 'E-commerce and businesses',
    badge: 'Conversational Commerce',
    summary: 'Sub-second multi-lingual conversational AI that resolves customer inquiries, tracks orders, and drives checkouts 24/7.',
    description: 'Empower your digital storefront and online business with intelligent customer support agents capable of natural Bangla and English conversation, live database order lookup, and seamless human agent handoffs.',
    features: [
      'Autonomous order tracking, return requests, and catalog search via live database integration',
      'Fluent code-switching between Bengali and English with personalized, brand-aligned empathy',
      'Omnichannel deployment across WhatsApp Business API, Facebook Messenger, and web widgets',
      'Automated escalation to human support agents with full conversation context and sentiment analysis'
    ],
    metrics: '85% instant ticket resolution • <800ms response latency • 60% customer support overhead cut',
    realWorldProject: 'Integrated into iTrust E-Commerce (itrust.com.bd) and high-throughput retail stores across Bangladesh.',
    techStack: ['Python', 'FastAPI', 'LangChain', 'OpenAI / Gemini API', 'Redis Vector Cache', 'PostgreSQL'],
    demoType: 'chat',
    interactiveDemo: {
      badge: 'Live Chatbot Simulator',
      headline: 'Instant Order & Inventory Resolution',
      samplePrompt: 'Where is my order #FB-90214? Can I change my delivery address to Rajshahi?',
      sampleResponse: 'I located Order #FB-90214 (FabPharma POS Terminal). It is currently in transit with SteedFast Logistics. Yes, I have updated your delivery destination to Rajshahi Hub and alerted the courier dispatch team.',
      metricLabel: 'Resolution Speed',
      metricValue: '0.64s'
    }
  },
  {
    id: 'business-automation',
    title: 'AI Business Automation',
    targetAudience: 'SMEs and enterprises',
    badge: 'Autonomous Workflows',
    summary: 'Autonomous multi-step agent workflows that eliminate manual back-office tasks, email triage, and reconciliation.',
    description: 'Transform manual corporate bottlenecks into self-driving business pipelines. Our multi-agent orchestrations parse unformatted incoming emails, synchronize vendor invoices, update accounting ledgers, and trigger automated alerts without human fatigue.',
    features: [
      'End-to-end invoice reconciliation with automated 3-way matching against purchase orders',
      'Automated customer and vendor messaging via WhatsApp, SMS, and transactional email',
      'Cross-system RPA connecting legacy spreadsheets, cloud accounting, and warehouse inventories',
      'Scheduled executive intelligence digests delivered automatically to Slack or WhatsApp'
    ],
    metrics: '70% reduction in manual data entry • 12+ employee hours saved weekly • 100% audit accuracy',
    realWorldProject: 'Automates technician commission splits and SMS notifications across hundreds of workshops in RepairSoft.',
    techStack: ['Python', 'Celery', 'RabbitMQ', 'PostgreSQL', 'Docker', 'WhatsApp Cloud API'],
    demoType: 'automation',
    interactiveDemo: {
      badge: 'Workflow Orchestrator',
      headline: '3-Way Invoice Matching & Ledger Sync',
      samplePrompt: 'Incoming Vendor PDF Invoice received: "TechSource BD — 50x Thermal Barcode Scanners — BDT 145,000"',
      sampleResponse: 'Matched against Purchase Order #PO-8812. Serial numbers verified in inventory buffer. Accounting ledger entry created in PostgreSQL. Automated payment voucher dispatched to Accounts Payable.',
      metricLabel: 'Time Saved per Doc',
      metricValue: '18 mins'
    }
  },
  {
    id: 'ai-powered-erp',
    title: 'AI-Powered ERP',
    targetAudience: 'Manufacturing and businesses',
    badge: 'Predictive Operations',
    summary: 'Predictive resource planning and smart factory software that forecasts demand, prevents stockouts, and optimizes lines.',
    description: 'Upgrade traditional static ERP software with predictive machine learning intelligence. Automatically calculate raw material requirements, anticipate machinery wear-and-tear, track unit COGS dynamically, and balance multi-branch inventory.',
    features: [
      'Seasonal demand forecasting algorithms preventing costly stockouts and dead capital',
      'Automated raw material purchase triggers synchronized with supplier lead-time variations',
      'Production line bottleneck detection and preventative machinery maintenance scheduling',
      'Sub-second multi-location inventory ledger with batch/expiry tracking (FIFO / LIFO)'
    ],
    metrics: '32% reduction in holding costs • 99.4% stockout prevention • 24% boost in production throughput',
    realWorldProject: 'Architected for FabPharma Healthcare & Wholesale Drug ERP and industrial manufacturing pipelines.',
    techStack: ['Vue 3', 'FastAPI', 'PyTorch', 'PostgreSQL', 'TimescaleDB', 'Redis'],
    demoType: 'erp',
    interactiveDemo: {
      badge: 'Predictive Operations Radar',
      headline: 'Autonomous Demand Forecasting',
      samplePrompt: 'Forecast raw packaging material required for Batch #502 based on Q4 seasonal sales velocity.',
      sampleResponse: 'Analysis of 3-year historical velocity indicates a 42% surge for December. Recommended order: 12,000 sterile blister packs by Nov 30 to avert stockouts. Supplier RFQ generated automatically.',
      metricLabel: 'Forecast Accuracy',
      metricValue: '96.8%'
    }
  },
  {
    id: 'ai-education-assistant',
    title: 'AI Education Assistant',
    targetAudience: 'Schools and universities',
    badge: 'Academic Copilot',
    summary: 'Intelligent 24/7 student tutoring, adaptive quiz generation, and administrative copilot for modern campuses.',
    description: 'Empower educators and engage students with custom-trained campus AI copilots. Deliver 24/7 personalized homework tutoring, automated exam paper generation aligned to syllabus rubrics, and instant answers to student admissions inquiries.',
    features: [
      '24/7 syllabus-grounded student tutor explaining complex STEM, medical, and technical concepts',
      'Automated formative assessment generation with difficulty grading and automated rubrics',
      'Campus admission and administrative Q&A bot answering tuition, schedule, and exam queries',
      'Academic risk radar flagging students requiring early pedagogical intervention'
    ],
    metrics: '4.5x faster grading turnaround • 94% student satisfaction score • 100% automated admissions Q&A',
    realWorldProject: 'Engineered for Global Knowledge Institute (GKITI - BTEB Code 23415) and Centraio Campus OS.',
    techStack: ['Next.js', 'Python', 'LangChain', 'ChromaDB', 'PostgreSQL', 'Tailwind CSS'],
    demoType: 'education',
    interactiveDemo: {
      badge: 'Institutional Copilot',
      headline: 'Syllabus-Grounded Student Assistant',
      samplePrompt: 'Explain how capacitive touch digitization works in modern OLED panels with a practical diagram step.',
      sampleResponse: 'In an OLED display, the indium tin oxide (ITO) matrix creates an electrostatic grid. When a conductive finger touches the surface, it distorts the local capacitance, which the touch controller IC converts to X/Y coordinates.',
      metricLabel: 'Student Engagement',
      metricValue: '+68%'
    }
  },
  {
    id: 'ai-document-processing',
    title: 'AI Document Processing',
    targetAudience: 'Offices and institutions',
    badge: 'Cognitive OCR',
    summary: 'High-accuracy OCR and LLM intelligence extracting structured data from scanned invoices, NID cards, and paper files.',
    description: 'Eliminate physical paperwork bottlenecks with cognitive document extraction. Our models ingest scanned PDFs, physical receipts, trade licenses, national identity cards, and legal contracts, outputting clean, validated JSON directly into your database.',
    features: [
      'Multilingual OCR tuned for printed and handwritten Bengali and English paperwork',
      'Automated field validation (dates, tax IDs, invoice totals, NID numbers) with regex parity',
      'Contract and agreement summarization flagging key liabilities, renewal dates, and clauses',
      'Bank statement parser converting multi-page PDFs directly into double-entry accounting ledgers'
    ],
    metrics: '10x faster document ingestion • 99.8% extraction accuracy • 0 paper audit bottlenecks',
    realWorldProject: 'Deploys across corporate institutions and verification workflows for student identity and merchant onboarding.',
    techStack: ['Python', 'Tesseract OCR', 'OpenCV', 'PyTorch', 'FastAPI', 'PostgreSQL'],
    demoType: 'document',
    interactiveDemo: {
      badge: 'Cognitive Document Parser',
      headline: 'Instant Invoice & NID Digitization',
      samplePrompt: 'Ingest scanned Trade License PDF #TL-Rajshahi-2024-991 and extract business metadata.',
      sampleResponse: 'Extracted: Entity Name: "Fabneon Technologies Limited" | Trade License: #2024-991-RD | Issuing Authority: Rajshahi City Corporation | Expiry: June 2027 | Status: Verified Active.',
      metricLabel: 'Extraction Speed',
      metricValue: '0.42s'
    }
  },
  {
    id: 'ai-analytics-dashboard',
    title: 'AI Analytics Dashboard',
    targetAudience: 'Business owners',
    badge: 'Executive Intelligence',
    summary: 'Transform raw multi-branch database metrics into plain-English executive insights and predictive cash flow charts.',
    description: 'Stop digging through complex spreadsheets. Ask your business intelligence dashboard questions in plain English or Bengali and receive instant, visualized revenue breakdowns, customer churn indicators, and profit margin optimizations.',
    features: [
      'Natural language business querying ("Show top margin products in Rajshahi this quarter")',
      'Predictive cash flow modeling and automated anomaly detection flagging revenue drops',
      'Multi-branch performance benchmarking highlighting top sales channels and slow-moving SKUs',
      'One-click automated executive PDF briefings ready for board and investor presentations'
    ],
    metrics: 'Sub-second natural language query response • 3x faster strategic decision-making • 100% unified visibility',
    realWorldProject: 'Powers live executive telemetry in FabPharma ERP and Enterprise Supply Chain suites.',
    techStack: ['Vue 3', 'Python', 'Pandas', 'Plotly', 'PostgreSQL', 'ClickHouse / TimescaleDB'],
    demoType: 'analytics',
    interactiveDemo: {
      badge: 'Natural Language BI',
      headline: 'Instant Executive Data Queries',
      samplePrompt: 'What was our gross profit margin in Rajshahi vs Dhaka this quarter, and why did inventory drop?',
      sampleResponse: 'Rajshahi posted a 28.4% gross margin (up 4.2% QoQ) driven by FabPharma ERP rollouts. Inventory drop in Dhaka was due to delayed raw component shipments, now resolved via alternate supplier routing.',
      metricLabel: 'Query Response',
      metricValue: '0.28s'
    }
  }
];

// ==========================================
// FLAGSHIP PRODUCTS (USER SPECIFIED)
// ==========================================
export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  category: string;
  description: string;
  image: string;
  liveUrl?: string;
  features: string[];
  metrics: { label: string; value: string }[];
  demoAction: 'live' | 'case-study' | 'quote';
}

export const flagshipProducts: ProductItem[] = [
  {
    id: 'repairsoft',
    name: 'RepairSoft',
    tagline: 'Electronics Repair & Workshop Operating System',
    badge: 'Live SaaS Product',
    category: 'Cloud Workshop OS',
    description: 'The industry-standard operating system engineered specifically for mobile device repair centers, micro-soldering labs, and hardware tool distributors. Features multi-counter POS, SMD IC component inventory, technician commission splits, and automated customer WhatsApp updates.',
    image: '/assets/images/cs_repairsoft_real.webp',
    liveUrl: 'https://repairsoft.fabneon.com',
    features: [
      'Micro-soldering IC & spare parts inventory tracking down to drawer/shelf level',
      'Multi-stage repair ticketing (Diagnosing, Waiting for Parts, QC, Ready for Pickup)',
      'Automated customer WhatsApp status alerts upon ticket updates and delivery',
      'Technician commission calculations and sub-second retail barcode billing'
    ],
    metrics: [
      { label: 'Tickets Processed', value: '15,000+' },
      { label: 'Search Latency', value: '<25ms' },
      { label: 'Workshops Powered', value: '100+' }
    ],
    demoAction: 'live'
  },
  {
    id: 'fabpharma',
    name: 'FabPharma Healthcare ERP',
    tagline: 'Predictive Pharmaceutical & Retail POS System',
    badge: 'Healthcare OS',
    category: 'Enterprise Healthcare ERP',
    description: 'A mission-critical pharmacy operating system engineered to eliminate medicine expiry waste. Incorporates automated 90/60/30-day proactive batch alerts, sub-second generic drug substitution, wholesale supplier purchase orders, and multi-till retail POS.',
    image: '/assets/images/cs_fabpharma_real.webp',
    features: [
      'Proactive drug expiry radar eliminating shelf waste and stock losses',
      'Sub-second generic medicine substitution search during customer billing',
      'Multi-counter retail POS with thermal receipt and barcode scanner support',
      'Wholesale distributor PO automation with batch-level profit tracking'
    ],
    metrics: [
      { label: 'Medicine Waste Cut', value: '35%' },
      { label: 'Drug SKUs Managed', value: '100,000+' },
      { label: 'POS Checkout Time', value: '<1.2s' }
    ],
    demoAction: 'case-study'
  },
  {
    id: 'centraio',
    name: 'Centraio Campus Cloud OS',
    tagline: 'Higher Education & Multi-Tenant University ERP',
    badge: 'Campus Operating System',
    category: 'EdTech Enterprise',
    description: 'A scalable cloud campus management system architected for universities, technical polytechnics, and colleges. Features automated CGPA calculation, biometric student/faculty attendance, semester tuition fee ledgers, and tamper-proof QR transcript verification.',
    image: '/assets/images/cs_centraio_real.webp',
    features: [
      'Automated semester CGPA grading and academic transcript generation',
      'Instant QR-code credential verification preventing counterfeit certificates',
      'Multi-gateway tuition payment integration (bKash, Nagad, Cards) with automated ledgers',
      'Biometric campus access control and parent SMS notification integration'
    ],
    metrics: [
      { label: 'Enrolled Students', value: '12,000+' },
      { label: 'Verification Uptime', value: '99.99%' },
      { label: 'Fee Leakage', value: '0%' }
    ],
    demoAction: 'case-study'
  },
  {
    id: 'mms-os',
    name: 'MMS Residential Academy ERP',
    tagline: 'Residential Islamic Academy & Hostel Management System',
    badge: 'Institutional ERP',
    category: 'Academic & Residential OS',
    description: 'Purpose-built enterprise system for residential religious academies. Features a unique 30-Para Quran Hifz milestone progress tracker, hostel dining hall dietary quota management, biometric gate logs, and automated monthly fee reminders via SMS.',
    image: '/assets/images/cs_madrasah_real.webp',
    features: [
      'Individual 30-Para Hifz daily revision and memorization progress tracking',
      'Hostel residential dining management with automated meal inventory control',
      'Parent portal with automated SMS grade cards and fee payment alerts',
      'Complete institutional accounting with donation/zakat tracking ledgers'
    ],
    metrics: [
      { label: 'Students Tracked', value: '3,500+' },
      { label: 'Dietary Waste Reduced', value: '28%' },
      { label: 'Billing Automation', value: '100%' }
    ],
    demoAction: 'case-study'
  }
];

// ==========================================
// TARGET INDUSTRIES (USER SPECIFIED)
// ==========================================
export interface IndustryItem {
  id: string;
  name: string;
  icon: string;
  description: string;
  softwareCapabilities: string[];
  aiCapabilities: string[];
  measurableROI: string;
  caseStudyRef: string;
}

export const targetIndustries: IndustryItem[] = [
  {
    id: 'ecommerce',
    name: 'E-Commerce & Retail',
    icon: 'shopping-cart',
    description: 'High-conversion digital storefronts, sub-second checkout pipelines, 64-district delivery matrix, and 24/7 AI customer service bots.',
    softwareCapabilities: ['Nuxt 3 SSR Storefronts', 'Sub-second Checkout', 'Thermal POS', 'Courier API Integration'],
    aiCapabilities: ['Conversational Support Chatbot', 'AI Catalog Search', 'Automated Returns & Ticketing', 'Dynamic Pricing'],
    measurableROI: '85% automated support resolution, 3.2x higher conversion rate, sub-second query latency',
    caseStudyRef: 'iTrust E-Commerce & Retail POS'
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Supply Chain',
    icon: 'factory',
    description: 'Predictive production planning, automated raw material replenishment, machine maintenance radar, and multi-warehouse tracking.',
    softwareCapabilities: ['Multi-Warehouse Inventory', 'Batch Traceability (FIFO/LIFO)', 'Production Line Scheduling', 'Supplier Portals'],
    aiCapabilities: ['Predictive Demand Forecasting', 'Maintenance Anomaly Radar', 'Bottleneck Detection', 'Dynamic COGS Tracking'],
    measurableROI: '32% lower inventory holding costs, 99.4% stockout prevention, 24% boost in throughput',
    caseStudyRef: 'Enterprise Supply Chain & FabPharma ERP'
  },
  {
    id: 'education',
    name: 'Schools & Universities',
    icon: 'graduation-cap',
    description: 'Accredited digital campus ecosystems, forensic DRM video streaming, biometric attendance, and 24/7 AI tutoring assistants.',
    softwareCapabilities: ['Student Information System', 'BTEB Certified Portals', 'Instant QR Verification', 'Video DRM Anti-Piracy'],
    aiCapabilities: ['24/7 AI Student Tutor', 'Automated Exam Rubrics', 'Campus Admissions Copilot', 'Student Retention Radar'],
    measurableROI: '100% piracy elimination, 4.5x faster grading turnaround, 94% student satisfaction',
    caseStudyRef: 'Global Knowledge Institute (GKITI) & Centraio ERP'
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Pharmaceuticals',
    icon: 'activity',
    description: 'Proactive batch expiry tracking, sub-second generic drug substitution, hospital POS, and regulatory compliance pipelines.',
    softwareCapabilities: ['Multi-Counter Pharmacy POS', 'Wholesale Purchase Orders', 'Sub-second Generic Search', 'Prescription Intake'],
    aiCapabilities: ['90/60/30-Day Expiry Radar', 'Prescription OCR Parser', 'Automated Supplier Reordering', 'Inventory Anomaly Alerts'],
    measurableROI: '35% reduction in expired drug losses, 100,000+ SKUs managed with <1.2s billing speed',
    caseStudyRef: 'FabPharma Healthcare ERP'
  },
  {
    id: 'smes',
    name: 'SMEs & Corporate Offices',
    icon: 'briefcase',
    description: 'Automated invoice processing, intelligent workflow automation, double-entry accounting ledgers, and employee HRMS suites.',
    softwareCapabilities: ['Cloud Double-Entry Accounting', 'Employee Payroll & Attendance', 'Client Relationship CRM', 'Document Vaults'],
    aiCapabilities: ['3-Way Invoice Reconciliation', 'AI Document OCR Extraction', 'Email Triage & Automation', 'Executive Analytics Dashboards'],
    measurableROI: '70% reduction in back-office labor, 12+ employee hours saved weekly, zero billing errors',
    caseStudyRef: 'RepairSoft OS & Enterprise HRMS'
  },
  {
    id: 'logistics',
    name: 'Logistics & Fleet Operations',
    icon: 'truck',
    description: 'Live GPS vehicle telemetry, automated dispatch routing, fuel consumption analytics, and nationwide shipping tracking.',
    softwareCapabilities: ['Real-Time GPS Telemetry', 'Multi-Vehicle Fleet Dispatch', 'Driver Commission Ledger', 'Maintenance Scheduling'],
    aiCapabilities: ['Route Optimization Algorithms', 'Fuel Theft & Idling Radar', 'Predictive Tire/Engine Wear', 'Delivery ETA Forecasting'],
    measurableROI: '18% fleet fuel cost reduction, 99.8% on-time delivery rate, complete GPS audit trail',
    caseStudyRef: 'Intelligent Fleet Telemetry System'
  }
];

// ==========================================
// CAREERS & ENGINEERING TEAM (USER SPECIFIED)
// ==========================================
export interface CareerPosition {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  experience: string;
  description: string;
  requirements: string[];
}

export const careerPositions: CareerPosition[] = [
  {
    id: 'senior-fullstack-engineer',
    title: 'Senior Full-Stack Engineer',
    department: 'Software Engineering',
    type: 'Full-Time',
    location: 'Rajshahi, Bangladesh (Hybrid / Remote)',
    experience: '3+ Years',
    description: 'Lead the architecture of mission-critical ERP systems, high-throughput PostgreSQL databases, and sub-second Vue 3 interfaces powering thousands of daily enterprise transactions.',
    requirements: [
      'Strong proficiency in TypeScript, Vue 3, Node.js, and relational database schema design',
      'Deep understanding of PostgreSQL performance tuning, indexing, and transactional isolation',
      'Experience building or scaling multi-tenant SaaS architectures or ERP workflows',
      'Passionate about writing clean, maintainable, production-ready code with rigorous tests'
    ]
  },
  {
    id: 'ai-llm-systems-engineer',
    title: 'AI / LLM Systems Engineer',
    department: 'Applied AI & Innovation',
    type: 'Full-Time',
    location: 'Rajshahi, Bangladesh (Hybrid / Remote)',
    experience: '2+ Years',
    description: 'Design and deploy production-grade applied AI agents, RAG pipelines, cognitive OCR parsers, and fine-tuned models for business automation, customer support, and document processing.',
    requirements: [
      'Proficiency in Python, FastAPI, LangChain, LlamaIndex, and vector databases (pgvector, Qdrant)',
      'Hands-on experience deploying LLM agents with structured JSON outputs and function calling',
      'Familiarity with OCR engines (Tesseract, PaddleOCR) and document intelligence pipelines',
      'Commitment to sub-second API latency, prompt caching, and cost-efficient token optimization'
    ]
  },
  {
    id: 'mobile-app-engineer',
    title: 'Mobile Applications Engineer',
    department: 'Mobile Engineering',
    type: 'Full-Time',
    location: 'Rajshahi, Bangladesh (Hybrid / Remote)',
    experience: '2+ Years',
    description: 'Build polished, offline-first mobile applications in Flutter with smooth 60fps animations, local SQLite caching, and enterprise hardware integration (thermal printers, barcode scanners).',
    requirements: [
      'Extensive experience with Flutter & Dart building production Android and iOS applications',
      'Deep knowledge of state management (Bloc / Riverpod) and offline-first local synchronization',
      'Experience with hardware integration (Bluetooth ESC/POS printers, camera barcode scanners)',
      'Strong aesthetic eye for micro-interactions, responsive ergonomics, and platform guidelines'
    ]
  }
];

// ==========================================
// INSTANT QUOTATION ESTIMATOR PRESETS
// ==========================================
export interface QuoteOption {
  id: string;
  label: string;
  subtitle: string;
  icon: string;
}

export const projectTypes: QuoteOption[] = [
  { id: 'ai-chatbot', label: 'AI Customer Support Chatbot', subtitle: 'Multi-lingual 24/7 agent for E-Commerce & Web', icon: 'message-square' },
  { id: 'ai-automation', label: 'AI Business Automation / RPA', subtitle: 'Self-driving invoice, email & CRM pipelines', icon: 'zap' },
  { id: 'ai-erp', label: 'AI-Powered Custom ERP', subtitle: 'Predictive inventory, POS & manufacturing OS', icon: 'database' },
  { id: 'ai-education', label: 'AI Education Assistant', subtitle: 'Campus tutoring, grading & admissions copilot', icon: 'book-open' },
  { id: 'ai-document', label: 'AI Document Processing', subtitle: 'High-accuracy OCR for bills, IDs & forms', icon: 'file-text' },
  { id: 'ai-analytics', label: 'AI Analytics Dashboard', subtitle: 'Natural language BI & executive cashflow forecasts', icon: 'bar-chart-2' },
  { id: 'custom-software', label: 'Custom Enterprise Software', subtitle: 'Tailored web, mobile & cloud microservices', icon: 'code' }
];

export const projectScales: QuoteOption[] = [
  { id: 'startup', label: 'Startup / Growing Business', subtitle: 'Single deployment, focused feature set, rapid MVP', icon: 'compass' },
  { id: 'sme', label: 'SME / Multi-Branch Enterprise', subtitle: 'Multi-user roles, high throughput, automated workflows', icon: 'layers' },
  { id: 'enterprise', label: 'Large Corporate / Institution', subtitle: 'Mission-critical scalability, high compliance, dedicated SLA', icon: 'shield' }
];

export const projectTimelines: QuoteOption[] = [
  { id: 'urgent', label: 'Urgent Sprint (< 4 Weeks)', subtitle: 'Fast-track sprint with dedicated engineering focus', icon: 'clock' },
  { id: 'standard', label: 'Standard Delivery (1 - 3 Months)', subtitle: 'Balanced agile sprints with iterative milestone demos', icon: 'calendar' },
  { id: 'enterprise-phase', label: 'Phased Enterprise (3 - 6 Months)', subtitle: 'Comprehensive multi-stage architecture with legacy migration', icon: 'grid' }
];
