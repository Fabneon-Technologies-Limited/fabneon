import mysql from 'mysql2/promise'
import bcrypt from 'bcryptjs'
import fs from 'node:fs/promises'
import path from 'node:path'

// Helper to load TS arrays cleanly via lightweight evaluation if needed,
// or define deterministic seed records directly. Here we extract data arrays from src/data/*.ts
// when available so nothing from the existing portfolio copy is lost.
async function loadDataFromTs(relPath, exportName) {
  const fullPath = path.join(process.cwd(), relPath)
  const raw = await fs.readFile(fullPath, 'utf8')
  const marker = `export const ${exportName}`
  const idx = raw.indexOf(marker)
  if (idx === -1) return []
  const eqIdx = raw.indexOf('=', idx)
  let body = raw.slice(eqIdx + 1)
  // Find matching closing bracket of the top-level array
  let depth = 0
  let inStr = null
  let escaped = false
  let endIdx = -1
  let started = false
  for (let i = 0; i < body.length; i++) {
    const ch = body[i]
    if (escaped) { escaped = false; continue }
    if (ch === '\\') { escaped = true; continue }
    if (inStr) {
      if (ch === inStr) inStr = null
      continue
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      inStr = ch
      continue
    }
    if (ch === '[') { depth++; started = true }
    else if (ch === ']') {
      depth--
      if (started && depth === 0) {
        endIdx = i
        break
      }
    }
  }
  if (endIdx === -1) return []
  const arrCode = body.slice(body.indexOf('['), endIdx + 1)
  return new Function(`return (${arrCode})`)()
}

async function seed() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'fabneon_db',
    charset: 'utf8mb4',
  })

  console.log('[Seed] Connected to MySQL fabneon_db')

  // 1. Roles & Permissions
  const allPerms = [
    'dashboard.read', 'content.read', 'content.edit',
    'blog.read', 'blog.create', 'blog.edit', 'blog.delete',
    'case_studies.read', 'case_studies.create', 'case_studies.edit', 'case_studies.delete',
    'products.read', 'products.create', 'products.edit', 'products.delete',
    'testimonials.read', 'testimonials.create', 'testimonials.edit', 'testimonials.delete',
    'services.read', 'services.create', 'services.edit', 'services.delete',
    'team.read', 'team.create', 'team.edit', 'team.delete',
    'careers.read', 'careers.create', 'careers.edit', 'careers.delete',
    'inquiries.read', 'inquiries.edit', 'proposals.read', 'proposals.create', 'proposals.edit',
    'settings.read', 'settings.edit', 'users.read', 'users.edit', 'roles.read', 'roles.edit', 'activity.read'
  ]

  await conn.execute(
    `INSERT IGNORE INTO roles (id, name, description, is_system) VALUES (1, 'Super Admin', 'Full unrestricted system & CMS administrator', TRUE)`
  )
  await conn.execute(
    `INSERT IGNORE INTO roles (id, name, description, is_system) VALUES (2, 'Content Editor', 'Manages blogs, case studies, products, reviews, and SEO', FALSE)`
  )

  for (const p of allPerms) {
    await conn.execute(`INSERT IGNORE INTO role_permissions (role_id, permission_key) VALUES (1, ?)`, [p])
  }
  for (const p of ['dashboard.read', 'content.read', 'content.edit', 'blog.read', 'blog.create', 'blog.edit', 'case_studies.read', 'case_studies.create', 'case_studies.edit', 'testimonials.read', 'testimonials.create', 'testimonials.edit']) {
    await conn.execute(`INSERT IGNORE INTO role_permissions (role_id, permission_key) VALUES (2, ?)`, [p])
  }

  // 2. Super Admin User
  const passHash = await bcrypt.hash('Fabneon@2026!', 12)
  await conn.execute(
    `INSERT IGNORE INTO admins (email, username, password_hash, name, role_id)
     VALUES ('admin@fabneon.com', 'mahfuz', ?, 'Mahfuz Ahmad', 1)`,
    [passHash]
  )

  // 3. Global Settings
  const defaultSettings = [
    ['site_name', 'Fabneon Technologies Limited', 'general'],
    ['brand_tagline', 'Empowering Businesses Through Intelligent Software and AI Innovation', 'general'],
    ['contact_email', 'contact@fabneon.com', 'contact'],
    ['careers_email', 'careers@fabneon.com', 'contact'],
    ['admin_notification_email', 'contact@fabneon.com', 'contact'],
    ['contact_phone', '+8801569-149839', 'contact'],
    ['whatsapp_number', '8801569149839', 'contact'],
    ['address', 'Rajshahi, Bangladesh', 'contact'],
    ['office_hours', 'Saturday – Thursday: 9:00 AM – 7:00 PM (GMT+6)', 'contact'],
    ['founding_year', '2024', 'general'],
    ['founder_name', 'Mahfuz Ahmad', 'general'],
    ['linkedin_url', 'https://www.linkedin.com/company/144157565/', 'social'],
    ['github_url', 'https://github.com/Fabneon-Technologies-Limited', 'social'],
    ['twitter_url', 'https://twitter.com/fabneon', 'social'],
    ['seo_title', 'Fabneon Technologies Limited | Custom Software & AI Company in Rajshahi & Bangladesh', 'seo'],
    ['seo_description', 'Empowering Businesses Through Intelligent Software and AI Innovation. Fabneon Technologies Limited builds custom enterprise software, bespoke web & mobile applications, tailored ERPs, and applied AI platforms alongside proprietary SaaS products (FabPharma, RepairSoft) in Bangladesh.', 'seo'],
    ['seo_keywords', 'Custom Software Development Company Bangladesh, Best Software Company in Rajshahi, Bespoke Enterprise Software BD, Best Pharmacy Software in Bangladesh, FabPharma, RepairSoft, Centraio ERP, AI Customer Support Chatbot, AI Business Automation, Fabneon Technologies Limited', 'seo'],
  ]
  for (const [k, v, g] of defaultSettings) {
    await conn.execute(
      `INSERT INTO settings (setting_key, setting_value, group_name) VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value), group_name = VALUES(group_name)`,
      [k, v, g]
    )
  }

  // 4. Site Content (Landing, About, Legal)
  const landingContent = {
    hero: {
      badge: 'Enterprise Systems • Cloud SaaS • Applied AI Solutions',
      title: 'Premier Software & AI Company in <span class="text-gradient">Rajshahi & Bangladesh</span>',
      subtitle: 'Empowering Businesses Through Intelligent Software and AI Innovation. We architect mission-critical enterprise ERPs, cloud SaaS platforms (RepairSoft, FabPharma), and applied AI systems delivering sub-second performance for industry leaders.',
      primaryCtaText: 'Explore AI Solutions',
      primaryCtaLink: '/ai-solutions',
      secondaryCtaText: 'Get Instant Quotation',
      secondaryCtaLink: '/contact',
      cards: [
        {
          image: '/assets/images/card_scalable.webp',
          badge: 'Enterprise Systems',
          title: 'Built to Scale',
          description: 'Resilient cloud architectures engineered for sub-second speed across Bangladesh and 40+ countries.'
        },
        {
          image: '/assets/images/proj_gkiti.webp',
          badge: 'EdTech & DRM',
          title: 'Digital Campus OS',
          description: 'Powering Global Knowledge (GKITI — BTEB Code 23415) with anti-piracy canvas DRM and instant QR verification.'
        },
        {
          image: '/assets/images/cs_fabpharma_real.webp',
          badge: 'Healthcare ERP',
          title: 'FabPharma AI POS',
          description: 'Proactive 90/60/30-day expiry radar, sub-second generic substitution, and zero medicine waste.'
        }
      ]
    },
    about: {
      badge: 'About Fabneon Technologies Limited',
      title: 'Empowering Businesses Through <span class="text-gradient">Intelligent Software & AI</span>',
      lead: 'Founded in 2024 and headquartered in Rajshahi, Bangladesh, Fabneon Technologies Limited was established under the leadership of Mahfuz Ahmad (Founder & Lead Engineer) to bridge Silicon Valley engineering standards with real-world commercial impact.',
      body: 'We architect sovereign software systems that manage millions in daily commerce, protect intellectual property with forensic video DRM for government-accredited academies (BTEB Code 23415), and eliminate pharmaceutical waste through proactive AI batch radars.',
      stats: [
        { value: '2024', label: 'Founding Year' },
        { value: 'Rajshahi', label: 'Engineering Hub' },
        { value: '40+', label: 'Global Reach' }
      ]
    },
    impactStats: [
      { value: 150, suffix: '+', label: 'Enterprise Systems Delivered' },
      { value: 40, suffix: '+', label: 'Countries Supported' },
      { value: 99.98, suffix: '%', label: 'Guaranteed System Uptime' },
      { value: 25, suffix: 'M+', label: 'Lines of Secure Code' }
    ],
    processSteps: [
      { number: '01', title: 'Discovery & Strategic Architecture', description: 'We deeply analyze your business workflows, transaction bottlenecks, security needs, and AI automation opportunities.' },
      { number: '02', title: 'UI/UX & Interactive Prototyping', description: 'Our design team constructs high-fidelity wireframes, ergonomic design systems, and rapid interactive mockups.' },
      { number: '03', title: 'High-Performance Engineering', description: 'We build clean, modular architectures using modern frameworks, sub-second databases, and production-grade LLM pipelines.' },
      { number: '04', title: 'Rigorous Security & QA Verification', description: 'Automated unit suites, stress testing, edge case penetration analysis, and load verification ensure zero-failure uptime.' },
      { number: '05', title: 'Zero-Downtime Cloud Deployment', description: 'Automated CI/CD pipelines, SSL provisioning, containerized cluster orchestration, and automated database backups.' },
      { number: '06', title: 'Proactive SLA & Continuous Evolution', description: '24/7 telemetry monitoring, automated security patch cycles, database tuning, and continuous AI model optimization.' }
    ]
  }

  await conn.execute(
    `INSERT INTO site_content (page_key, content) VALUES ('landing', ?)
     ON DUPLICATE KEY UPDATE content = VALUES(content)`,
    [JSON.stringify(landingContent)]
  )

  const legalContent = {
    privacy_title: 'Privacy Policy — Fabneon Technologies Limited',
    privacy_body: '<p>Fabneon Technologies Limited is committed to strict enterprise data confidentiality, zero third-party data resale, encrypted PostgreSQL/MySQL storage, and GDPR-aligned security controls.</p><p>Inquiries submitted via our contact and quotation endpoints are used strictly to prepare technical proposals and respond to your consultation requests.</p>',
    terms_title: 'Terms & Conditions — Fabneon Technologies Limited',
    terms_body: '<p>All custom software engineering, SaaS subscriptions (RepairSoft, FabPharma, Centraio), and applied AI deployments are governed by written Service Level Agreements (SLAs) and Master Services Agreements with Fabneon Technologies Limited.</p>'
  }
  await conn.execute(
    `INSERT INTO site_content (page_key, content) VALUES ('legal', ?)
     ON DUPLICATE KEY UPDATE content = VALUES(content)`,
    [JSON.stringify(legalContent)]
  )

  // 5. Page Meta for Multi-Page SEO
  const pageMetas = [
    ['home', 'Fabneon Technologies Limited | Software & AI Company in Rajshahi & Bangladesh', 'Empowering Businesses Through Intelligent Software and AI Innovation. Best software company in Rajshahi & Bangladesh for Enterprise ERPs (FabPharma, RepairSoft, Centraio) and Applied AI.', 'Best Software Company in Rajshahi, Top Software Company in Bangladesh, Fabneon Technologies Limited, FabPharma Pharmacy Software, AI Solutions Bangladesh'],
    ['about', 'About Fabneon Technologies Limited | Rajshahi Software & AI Engineering Hub', 'Founded in 2024 by Mahfuz Ahmad in Rajshahi, Bangladesh. Meet our senior software architects building enterprise ERPs, SaaS products, and applied AI.', 'About Fabneon, Mahfuz Ahmad Fabneon, Rajshahi Software Engineers'],
    ['software-development', 'Custom Enterprise Software Development | Fabneon Technologies Limited', 'Full-lifecycle enterprise software engineering, cloud SaaS microservices, high-speed POS, Flutter mobile apps, and zero-trust API security.', 'Enterprise Software Development Bangladesh, Custom SaaS Engineering, POS Software Bangladesh'],
    ['ai-solutions', 'Applied AI Solutions for Business | Chatbots, ERP, Automation & OCR | Fabneon', 'Custom AI Customer Support Chatbots, AI Business Automation, AI-Powered ERP, AI Education Assistants, Cognitive OCR Document Processing, and AI Analytics Dashboards.', 'AI Customer Support Chatbot Bangladesh, AI Business Automation, AI Powered ERP, AI Document Processing OCR'],
    ['products', 'Flagship SaaS & ERP Products (FabPharma, RepairSoft, Centraio) | Fabneon', 'Explore verified enterprise software products by Fabneon with real customer reviews: FabPharma Pharmacy ERP, RepairSoft Workshop OS, Centraio Campus OS, and MMS.', 'Best Pharmacy Software in Bangladesh, FabPharma ERP, RepairSoft GKTool, Centraio University ERP'],
    ['portfolio', 'Client Portfolio & Real Projects | Fabneon Technologies Limited', 'Real production systems deployed across Bangladesh and 40+ countries including GKITI (BTEB 23415), iTrust, RepairSoft, and FabPharma.', 'Fabneon Portfolio, Real Software Projects Bangladesh, GKITI Digital Campus'],
    ['case-studies', 'Enterprise Case Studies & Measurable Results | Fabneon Technologies Limited', 'Architectural deep-dives showing measurable ROI: zero piracy leaks for GKITI, 35% waste cut in FabPharma, +42% checkout conversion at iTrust.', 'Software Engineering Case Studies, FabPharma Case Study, GKITI DRM Case Study'],
    ['industries', 'Industries Served | E-Commerce, Manufacturing, Education & Healthcare | Fabneon', 'Domain-engineered software and AI solutions for E-Commerce, Manufacturing, Schools & Universities, Healthcare & Pharmacies, SMEs, and Fleet Logistics.', 'Pharmacy Software Bangladesh, Manufacturing ERP Bangladesh, EdTech Software Bangladesh'],
    ['blog', 'Engineering Blog & Industry Benchmarks | Fabneon Technologies Limited', 'In-depth engineering articles on Rajshahi & Bangladesh software ecosystems, Applied AI in SaaS, Forensic Canvas DRM, and Sub-Second E-Commerce.', 'Top Software Companies in Rajshahi, Leading Software Companies in Bangladesh, Applied AI Blog'],
    ['careers', 'Careers at Fabneon Technologies Limited | Rajshahi & Remote Bangladesh', 'Join Bangladesh\'s elite engineering team building enterprise ERPs and applied AI systems from Rajshahi or remotely.', 'Software Engineering Jobs Rajshahi, AI Engineer Jobs Bangladesh, Fabneon Careers'],
    ['contact', 'Contact & Instant Project Quotation | Fabneon Technologies Limited', 'Get an instant quotation or talk directly via WhatsApp (+8801569149839) and phone with Fabneon software architects.', 'Contact Fabneon, Software Project Quotation Bangladesh, Hire Software Company Rajshahi']
  ]
  for (const [slug, title, desc, kw] of pageMetas) {
    await conn.execute(
      `INSERT INTO page_meta (page_slug, meta_title, meta_description, meta_keywords) VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE meta_title = VALUES(meta_title), meta_description = VALUES(meta_description), meta_keywords = VALUES(meta_keywords)`,
      [slug, title, desc, kw]
    )
  }

  // 6. Flagship Products + Product-Wise Reviews (Crucial for AI & Google Product Search!)
  const flagshipProducts = await loadDataFromTs('src/data/siteContent.ts', 'flagshipProducts')
  const productMap = {}
  for (let i = 0; i < flagshipProducts.length; i++) {
    const p = flagshipProducts[i]
    const seoTitle = p.id === 'fabpharma'
      ? 'FabPharma — Best Pharmacy & Healthcare ERP Software in Bangladesh | Fabneon'
      : `${p.name} — ${p.tagline} | Fabneon Technologies Limited`
    const seoDesc = `${p.description} Verified customer reviews, measurable ROI, and live demonstration by Fabneon Technologies Limited.`
    const seoKw = p.id === 'fabpharma'
      ? 'Best Pharmacy Software in Bangladesh, Pharmacy Management Software Rajshahi, FabPharma ERP, Medicine Expiry Alert Software, Medical Store POS Bangladesh'
      : `${p.name}, ${p.category}, Fabneon Software Product`

    await conn.execute(
      `INSERT INTO products (slug, name, tagline, badge, category, short_description, description, image_path, live_url, features, metrics, demo_action, seo_title, seo_description, seo_keywords, is_featured, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE, ?)
       ON DUPLICATE KEY UPDATE name=VALUES(name), tagline=VALUES(tagline), badge=VALUES(badge), category=VALUES(category), short_description=VALUES(short_description), description=VALUES(description), image_path=VALUES(image_path), live_url=VALUES(live_url), features=VALUES(features), metrics=VALUES(metrics), demo_action=VALUES(demo_action), seo_title=VALUES(seo_title), seo_description=VALUES(seo_description), seo_keywords=VALUES(seo_keywords), sort_order=VALUES(sort_order)`,
      [
        p.id, p.name, p.tagline, p.badge, p.category, p.tagline, p.description, p.image,
        p.liveUrl || null, JSON.stringify(p.features || []), JSON.stringify(p.metrics || []),
        p.demoAction || 'quote', seoTitle, seoDesc, seoKw, i + 1
      ]
    )
    const [rows] = await conn.execute('SELECT id FROM products WHERE slug = ?', [p.id])
    productMap[p.id] = rows[0].id
  }

  // Seed Verified Product-Wise Reviews + Corporate Testimonials (Idempotent check by count)
  const [revCount] = await conn.execute('SELECT COUNT(*) AS cnt FROM testimonials')
  if (revCount[0].cnt === 0) {
    const productReviews = [
      // FabPharma Pharmacy Software Reviews (Directly boosts "best pharmacy software" AI & Google search!)
      {
        product_id: productMap['fabpharma'] || null,
        client_name: 'Dr. Mahmudul Hasan',
        client_designation: 'Managing Partner',
        company_name: 'Padma Model Pharmacy & Diagnostic',
        location: 'Rajshahi, Bangladesh',
        client_photo: '/assets/images/client_1.webp',
        title: 'Best Pharmacy Software in Bangladesh — Eliminated 100% of Expiry Losses',
        content: 'Before switching to FabPharma by Fabneon Technologies Limited, our pharmacy lost over 14% of inventory annually to unnoticed batch expiries. FabPharma\'s automated 90/60/30-day expiry radar and sub-second generic drug substitution cut our expired losses by 35% in the first quarter alone. Checkout speed is under 1 second even during peak evening rush.',
        rating: 5,
        verified_purchase: true,
        is_featured: true,
        sort_order: 1
      },
      {
        product_id: productMap['fabpharma'] || null,
        client_name: 'Farhana Yasmin',
        client_designation: 'Chief Pharmacist & Owner',
        company_name: 'HealthPlus Care Dispensary (3 Branches)',
        location: 'Dhaka, Bangladesh',
        client_photo: '/assets/images/client_3.webp',
        title: 'Unmatched Generic Medicine Search & Multi-Branch Sync',
        content: 'We evaluated six pharmacy POS vendors in Bangladesh and chose Fabneon\'s FabPharma ERP. When a prescribed brand is out of stock, the counter staff finds identical chemical generics in 50ms. Multi-branch wholesale stock transfers and supplier return notes work seamlessly without ever lagging.',
        rating: 5,
        verified_purchase: true,
        is_featured: true,
        sort_order: 2
      },
      // RepairSoft Reviews
      {
        product_id: productMap['repairsoft'] || null,
        client_name: 'Md Hafijur Rahman Milon',
        client_designation: 'Founder & Master Trainer',
        company_name: 'Global Knowledge Lab & Repair Center',
        location: 'Rajshahi, Bangladesh',
        client_photo: '/assets/images/client_2.webp',
        title: 'Complete Game-Changer for Mobile Repair Labs & IC Inventory',
        content: 'RepairSoft tracks every tiny PMIC, BGA chip, and stencil down to exact drawer coordinates while automatically sending WhatsApp job-sheet updates to customers. Zero lost devices and instant technician commission reporting.',
        rating: 5,
        verified_purchase: true,
        is_featured: true,
        sort_order: 3
      },
      {
        product_id: productMap['repairsoft'] || null,
        client_name: 'Tariqul Islam',
        client_designation: 'Operations Director',
        company_name: 'Global Electronics Service Network',
        location: 'Rajshahi, Bangladesh',
        client_photo: '/assets/images/client_1.webp',
        title: 'Cut Manual Ticket Handling & Shrinkage by 70%',
        content: 'Fabneon\'s RepairSoft turned our chaotic repair counters into an automated workshop operating system. Their WhatsApp automation keeps customers informed automatically.',
        rating: 5,
        verified_purchase: true,
        is_featured: true,
        sort_order: 4
      },
      // Centraio Reviews
      {
        product_id: productMap['centraio'] || null,
        client_name: 'Prof. Kamrul Ahsan',
        client_designation: 'Academic Registrar',
        company_name: 'Partner Polytechnic & Technical Institute',
        location: 'Rajshahi, Bangladesh',
        client_photo: '/assets/images/client_2.webp',
        title: 'Reduced Semester Result Tabulation From 3 Weeks to 15 Minutes',
        content: 'Centraio Campus Cloud OS unified our admissions, biometric attendance, tuition fee ledgers, and BTEB/UGC CGPA tabulation. Zero fee leakage and instant QR verification.',
        rating: 5,
        verified_purchase: true,
        is_featured: true,
        sort_order: 5
      },
      // MMS Reviews
      {
        product_id: productMap['mms-os'] || null,
        client_name: 'Maulana Abdul Karim',
        client_designation: 'Principal',
        company_name: 'Darul Ulum Residential Hifz Academy',
        location: 'Bogura, Bangladesh',
        client_photo: '/assets/images/client_2.webp',
        title: '30-Para Hifz Tracker & Hostel Mess Control Are Priceless',
        content: 'Generic school software never understood Sabaq, Sabqi, Manzil or residential boarding dining quotas. Fabneon\'s MMS reduced our dining mess waste by over 28% and keeps every parent updated via SMS.',
        rating: 5,
        verified_purchase: true,
        is_featured: false,
        sort_order: 6
      },
      // General Corporate Review (Enterprise / AI)
      {
        product_id: null,
        client_name: 'Nusrat Jahan',
        client_designation: 'VP of Product Engineering',
        company_name: 'Synthetix Digital Commerce',
        location: 'Dhaka, Bangladesh',
        client_photo: '/assets/images/client_3.webp',
        title: 'Premier Engineering & AI Partner in Bangladesh',
        content: 'Their mastery of applied AI automation, Vue/Nuxt SSR, and PostgreSQL/MySQL query optimization is unmatched. Fabneon acts like an internal elite engineering squad.',
        rating: 5,
        verified_purchase: true,
        is_featured: true,
        sort_order: 7
      }
    ]
    for (const r of productReviews) {
      await conn.execute(
        `INSERT INTO testimonials (product_id, client_name, client_designation, company_name, location, client_photo, title, content, rating, verified_purchase, is_featured, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [r.product_id, r.client_name, r.client_designation, r.company_name, r.location, r.client_photo, r.title, r.content, r.rating, r.verified_purchase, r.is_featured, r.sort_order]
      )
    }
  }

  // 7. Software Services, AI Solutions, and Target Industries
  const softwareServices = [
    {
      slug: 'custom-enterprise-software',
      title: 'Custom Enterprise Software',
      badge: 'Mission-Critical Architecture',
      summary: 'Tailored enterprise software designed for high-throughput transactional environments with sub-second query latency.',
      description: 'Tailored enterprise software designed for high-throughput transactional environments. Engineered with modular clean architecture, domain-driven design, and sub-second query latency.',
      color: 'var(--brand-teal)',
      capabilities: ['Sub-second SQL & Redis Ledgers', 'High-Concurrency Event Queues', 'Custom Business Logic Automation', 'Strict Role-Based Access Control (RBAC)']
    },
    {
      slug: 'cloud-saas-microservices',
      title: 'Cloud SaaS & Microservices',
      badge: 'Multi-Tenant Scale',
      summary: 'Scalable multi-tenant cloud platforms engineered to serve thousands of concurrent businesses.',
      description: 'Scalable multi-tenant cloud platforms engineered to serve thousands of concurrent businesses. Zero-downtime deployment pipelines with automated horizontal autoscaling.',
      color: 'var(--brand-purple)',
      capabilities: ['Multi-Tenant Data Isolation', 'Docker & Kubernetes Orchestration', 'Automated Daily Backups & Disaster Recovery', 'Subscription Billing & Usage Metering']
    },
    {
      slug: 'ai-integrated-erp',
      title: 'AI-Integrated ERP Systems',
      badge: 'Intelligent Operations',
      summary: 'End-to-end Enterprise Resource Planning systems connecting inventories, accounting, POs, and AI analytics.',
      description: 'End-to-end Enterprise Resource Planning systems connecting multi-branch inventories, double-entry financial accounting, supplier purchase orders, and predictive AI analytics.',
      color: 'var(--brand-gold)',
      capabilities: ['Real-Time Double-Entry Ledgers', 'Multi-Warehouse FIFO/LIFO Tracking', 'Automated WhatsApp & SMS Alerts', 'Predictive Stockout Forecasting']
    },
    {
      slug: 'high-speed-pos-hardware-os',
      title: 'High-Speed Retail POS & Hardware OS',
      badge: 'Sub-Second Billing',
      summary: 'Point of sale software built for high-stress retail counters with offline sync and ESC/POS receipt printing.',
      description: 'Point of sale software built for high-stress retail counters. Offline-first synchronization with instant thermal ESC/POS receipt generation and barcode hardware integration.',
      color: 'var(--brand-teal)',
      capabilities: ['Sub-second Barcode & SKU Lookup', 'Thermal Receipt Printing (ESC/POS)', 'Offline-First Local Caching', 'Automated Daily Cashier Drawer Balance']
    },
    {
      slug: 'cross-platform-mobile-apps',
      title: 'Cross-Platform Mobile Applications',
      badge: 'iOS & Android Native',
      summary: 'Fluid 60fps native and Flutter mobile applications engineered for enterprise workflows and telemetry.',
      description: 'Fluid 60fps native and Flutter mobile applications engineered for enterprise workflows. Features real-time GPS telemetry, push notifications, and offline caching.',
      color: 'var(--brand-purple)',
      capabilities: ['Flutter Cross-Platform Architecture', 'Live Geolocation & Fleet Telemetry', 'Forensic Watermark Video DRM', 'Biometric Fingerprint & Face Auth']
    },
    {
      slug: 'api-ecosystems-security-audits',
      title: 'API Ecosystems & Security Audits',
      badge: 'Enterprise Security',
      summary: 'High-security REST & GraphQL gateways with bKash/Nagad/Stripe integrations and zero-trust hardening.',
      description: 'High-security REST and GraphQL API gateways with granular rate limiting, OAuth2/JWT security tokens, bank-grade encryption, and automated vulnerability audits.',
      color: 'var(--brand-gold)',
      capabilities: ['Payment Gateway Integrations (bKash/Nagad/SSL)', 'Zero-Trust API Gateway Architecture', 'Automated Penetration & Stress Testing', 'GDPR & ISO Standard Security Audits']
    }
  ]

  for (let i = 0; i < softwareServices.length; i++) {
    const s = softwareServices[i]
    await conn.execute(
      `INSERT INTO services (slug, title, badge, category, summary, description, color, capabilities, sort_order, is_active)
       VALUES (?, ?, ?, 'software', ?, ?, ?, ?, ?, TRUE)
       ON DUPLICATE KEY UPDATE title=VALUES(title), badge=VALUES(badge), summary=VALUES(summary), description=VALUES(description), capabilities=VALUES(capabilities), sort_order=VALUES(sort_order)`,
      [s.slug, s.title, s.badge, s.summary, s.description, s.color, JSON.stringify(s.capabilities), i + 1]
    )
  }

  const aiSolutions = await loadDataFromTs('src/data/siteContent.ts', 'aiSolutions')
  for (let i = 0; i < aiSolutions.length; i++) {
    const a = aiSolutions[i]
    await conn.execute(
      `INSERT INTO services (slug, title, badge, category, target_audience, summary, description, capabilities, metrics, real_world_project, tech_stack, simulator_demo, sort_order, is_active)
       VALUES (?, ?, ?, 'ai-solution', ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE)
       ON DUPLICATE KEY UPDATE title=VALUES(title), badge=VALUES(badge), target_audience=VALUES(target_audience), summary=VALUES(summary), description=VALUES(description), capabilities=VALUES(capabilities), metrics=VALUES(metrics), real_world_project=VALUES(real_world_project), tech_stack=VALUES(tech_stack), simulator_demo=VALUES(simulator_demo), sort_order=VALUES(sort_order)`,
      [
        a.id, a.title, a.badge, a.targetAudience, a.summary, a.description,
        JSON.stringify(a.features || []), a.metrics, a.realWorldProject,
        JSON.stringify(a.techStack || []), JSON.stringify(a.interactiveDemo || {}), i + 1
      ]
    )
  }

  const targetIndustries = await loadDataFromTs('src/data/siteContent.ts', 'targetIndustries')
  for (let i = 0; i < targetIndustries.length; i++) {
    const ind = targetIndustries[i]
    await conn.execute(
      `INSERT INTO services (slug, title, badge, category, icon, summary, description, capabilities, ai_capabilities, metrics, real_world_project, sort_order, is_active)
       VALUES (?, ?, 'Industry Vertical', 'industry', ?, ?, ?, ?, ?, ?, ?, ?, TRUE)
       ON DUPLICATE KEY UPDATE title=VALUES(title), icon=VALUES(icon), summary=VALUES(summary), description=VALUES(description), capabilities=VALUES(capabilities), ai_capabilities=VALUES(ai_capabilities), metrics=VALUES(metrics), real_world_project=VALUES(real_world_project), sort_order=VALUES(sort_order)`,
      [
        `industry-${ind.id}`, ind.name, ind.icon, ind.description, ind.description,
        JSON.stringify(ind.softwareCapabilities || []), JSON.stringify(ind.aiCapabilities || []),
        ind.measurableROI, ind.caseStudyRef, i + 1
      ]
    )
  }

  // 8. Case Studies
  const caseStudies = await loadDataFromTs('src/data/caseStudies.ts', 'caseStudies')
  for (let i = 0; i < caseStudies.length; i++) {
    const cs = caseStudies[i]
    await conn.execute(
      `INSERT INTO case_studies (slug, title, subtitle, client, badge, badge_color, founder_note, year_range, image_path, live_url, summary, short_desc, highlights, key_stats, gov_verification, problem, solution, architecture, testimonial, is_featured, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE, ?, TRUE)
       ON DUPLICATE KEY UPDATE title=VALUES(title), subtitle=VALUES(subtitle), client=VALUES(client), badge=VALUES(badge), badge_color=VALUES(badge_color), founder_note=VALUES(founder_note), year_range=VALUES(year_range), image_path=VALUES(image_path), live_url=VALUES(live_url), summary=VALUES(summary), short_desc=VALUES(short_desc), highlights=VALUES(highlights), key_stats=VALUES(key_stats), gov_verification=VALUES(gov_verification), problem=VALUES(problem), solution=VALUES(solution), architecture=VALUES(architecture), testimonial=VALUES(testimonial), sort_order=VALUES(sort_order)`,
      [
        cs.id, cs.title, cs.subtitle, cs.client, cs.badge, cs.badgeColor, cs.founder || '', cs.year,
        cs.image, cs.liveUrl || null, cs.summary, cs.shortDesc,
        JSON.stringify(cs.highlights || []), JSON.stringify(cs.keyStats || []),
        cs.govVerification ? JSON.stringify(cs.govVerification) : null,
        JSON.stringify(cs.problem || {}), JSON.stringify(cs.solution || {}),
        JSON.stringify(cs.architecture || {}), cs.testimonial ? JSON.stringify(cs.testimonial) : null,
        i + 1
      ]
    )
  }

  // 9. Portfolio Items
  const [portCount] = await conn.execute('SELECT COUNT(*) AS cnt FROM portfolio_items')
  if (portCount[0].cnt === 0) {
    const portfolioItems = await loadDataFromTs('src/data/siteContent.ts', 'portfolioItems')
    for (let i = 0; i < portfolioItems.length; i++) {
      const p = portfolioItems[i]
      await conn.execute(
        `INSERT INTO portfolio_items (title, description, image_path, link, badge, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?, ?, TRUE)`,
        [p.title, p.description, p.image, p.link, p.badge, i + 1]
      )
    }
  }

  // 10. Blog Posts
  const blogPosts = await loadDataFromTs('src/data/blogPosts.ts', 'blogPosts')
  for (const post of blogPosts) {
    const parsedPubDate = post.publishDate && !Number.isNaN(Date.parse(post.publishDate))
      ? new Date(post.publishDate)
      : new Date()
    await conn.execute(
      `INSERT INTO blog_posts (slug, title, subtitle, excerpt, body, category, tags, read_time, cover_image, author_name, author_role, author_avatar, seo_title, seo_description, status, is_featured, published_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)
       ON DUPLICATE KEY UPDATE title=VALUES(title), subtitle=VALUES(subtitle), excerpt=VALUES(excerpt), body=VALUES(body), category=VALUES(category), tags=VALUES(tags), read_time=VALUES(read_time), cover_image=VALUES(cover_image), seo_title=VALUES(seo_title), seo_description=VALUES(seo_description), is_featured=VALUES(is_featured), published_at=VALUES(published_at)`,
      [
        post.slug, post.title, post.subtitle, post.excerpt, post.content, post.category,
        (post.tags || []).join(', '), post.readTime, post.featuredImage,
        post.author?.name || 'Fabneon Engineering Team',
        post.author?.role || 'Enterprise Architecture',
        post.author?.avatar || '/fabneon_logo_only.png',
        `${post.title} | Fabneon Insights`,
        post.excerpt,
        Boolean(post.featured),
        parsedPubDate,
      ]
    )
  }

  // 11. Team Members, Partners, FAQs, Careers
  const [teamCount] = await conn.execute('SELECT COUNT(*) AS cnt FROM team_members')
  if (teamCount[0].cnt === 0) {
    const teamMembers = await loadDataFromTs('src/data/siteContent.ts', 'teamMembers')
    for (let i = 0; i < teamMembers.length; i++) {
      const m = teamMembers[i]
      await conn.execute(
        `INSERT INTO team_members (name, role, image_path, color_class, shadow_class, object_position, linkedin_url, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, TRUE)`,
        [m.name, m.role, m.image, m.colorClass, m.shadowClass, m.objectPosition || '50% 25%', 'https://www.linkedin.com/company/144157565/', i + 1]
      )
    }
  }

  const [partnerCount] = await conn.execute('SELECT COUNT(*) AS cnt FROM partners')
  if (partnerCount[0].cnt === 0) {
    const partners = await loadDataFromTs('src/data/siteContent.ts', 'partners')
    for (let i = 0; i < partners.length; i++) {
      const p = partners[i]
      await conn.execute(
        `INSERT INTO partners (name, logo_path, sort_order, is_active) VALUES (?, ?, ?, TRUE)`,
        [p.name, p.url || p.logo, i + 1]
      )
    }
  }

  const [faqCount] = await conn.execute('SELECT COUNT(*) AS cnt FROM faqs')
  if (faqCount[0].cnt === 0) {
    const faqItems = await loadDataFromTs('src/data/siteContent.ts', 'faqItems')
    for (let i = 0; i < faqItems.length; i++) {
      const f = faqItems[i]
      await conn.execute(
        `INSERT INTO faqs (question, answer, sort_order, is_active) VALUES (?, ?, ?, TRUE)`,
        [f.question, f.answer, i + 1]
      )
    }
  }

  const [careerCount] = await conn.execute('SELECT COUNT(*) AS cnt FROM careers')
  if (careerCount[0].cnt === 0) {
    const careerPositions = await loadDataFromTs('src/data/siteContent.ts', 'careerPositions')
    for (let i = 0; i < careerPositions.length; i++) {
      const c = careerPositions[i]
      await conn.execute(
        `INSERT INTO careers (title, department, type, location, experience, description, requirements, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, TRUE)`,
        [c.title, c.department, c.type, c.location, c.experience, c.description, JSON.stringify(c.requirements || []), i + 1]
      )
    }
  }

  console.log('[Seed] Fabneon database populated successfully!')
  await conn.end()
}

seed().catch((err) => {
  console.error('[Seed Failed]:', err)
  process.exit(1)
})
