-- MariaDB dump 10.19  Distrib 10.4.32-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: fabneon_db
-- ------------------------------------------------------
-- Server version	10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `fabneon_db`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `fabneon_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */;

USE `fabneon_db`;

--
-- Table structure for table `activity_log`
--

DROP TABLE IF EXISTS `activity_log`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `activity_log` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `admin_id` int(11) DEFAULT NULL,
  `action` varchar(100) NOT NULL,
  `entity_type` varchar(100) DEFAULT NULL,
  `entity_id` int(11) DEFAULT NULL,
  `details` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`details`)),
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_admin` (`admin_id`),
  KEY `idx_created` (`created_at`),
  CONSTRAINT `activity_log_ibfk_1` FOREIGN KEY (`admin_id`) REFERENCES `admins` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `activity_log`
--

LOCK TABLES `activity_log` WRITE;
/*!40000 ALTER TABLE `activity_log` DISABLE KEYS */;
INSERT INTO `activity_log` VALUES (1,1,'logged_in','admin',1,NULL,'2026-11-25 16:49:33'),(2,1,'logged_in','admin',1,NULL,'2026-11-25 16:51:18'),(3,NULL,'logged_in','admin',4,NULL,'2026-11-27 23:44:33'),(4,NULL,'created','testimonial',8,'{\"client\":\"Unrated Client\",\"product_id\":1}','2026-11-27 23:44:33'),(5,NULL,'updated','testimonial',8,'{\"client\":\"Unrated Client\"}','2026-11-27 23:44:33'),(6,NULL,'updated','testimonial',8,'{\"client\":\"Unrated Client\"}','2026-11-27 23:44:33'),(7,NULL,'logged_in','admin',5,NULL,'2026-11-27 23:48:13'),(8,NULL,'created','testimonial',9,'{\"client\":\"Unrated Client\",\"product_id\":1}','2026-11-27 23:48:13'),(9,NULL,'updated','testimonial',9,'{\"client\":\"Unrated Client\"}','2026-11-27 23:48:13'),(10,NULL,'updated','testimonial',9,'{\"client\":\"Unrated Client\"}','2026-11-27 23:48:13'),(11,NULL,'logged_in','admin',6,NULL,'2026-11-28 01:18:28'),(12,NULL,'created','testimonial',10,'{\"client\":\"Unrated Client\",\"product_id\":1}','2026-11-28 01:18:28'),(13,NULL,'updated','testimonial',10,'{\"client\":\"Unrated Client\"}','2026-11-28 01:18:28'),(14,NULL,'updated','testimonial',10,'{\"client\":\"Unrated Client\"}','2026-11-28 01:18:28');
/*!40000 ALTER TABLE `activity_log` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `admins` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `username` varchar(100) DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `name` varchar(100) NOT NULL,
  `profile_photo` varchar(500) DEFAULT NULL,
  `role_id` int(11) DEFAULT NULL,
  `session_token` varchar(255) DEFAULT NULL,
  `session_expires` datetime DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `username` (`username`),
  KEY `idx_session` (`session_token`),
  KEY `idx_email` (`email`),
  KEY `role_id` (`role_id`),
  CONSTRAINT `admins_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'admin@fabneon.com','mahfuz','$2b$12$1RmVAJ.YrUjgdzrfLwXygedoYp47f4eqWvbYTEfd8aGYUJRR8RiC6','Mahfuz Ahmad',NULL,1,'Hg5GjpOtTxmPtmjxedn8S-Lc67qKbe9lHDXppZIdiYd8a9qIy4tcQJqwH2adlZe0','2026-11-26 16:51:18','2026-11-25 16:27:52','2026-11-25 16:51:18');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `blog_posts`
--

DROP TABLE IF EXISTS `blog_posts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `blog_posts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `slug` varchar(255) NOT NULL,
  `title` varchar(255) NOT NULL,
  `subtitle` varchar(255) DEFAULT '',
  `excerpt` text DEFAULT NULL,
  `body` longtext DEFAULT NULL,
  `category` varchar(100) DEFAULT 'Engineering',
  `tags` text DEFAULT NULL,
  `read_time` varchar(50) DEFAULT '5 min read',
  `cover_image` varchar(500) DEFAULT NULL,
  `author_name` varchar(150) DEFAULT 'Fabneon Engineering Team',
  `author_role` varchar(150) DEFAULT 'Enterprise Architecture Office',
  `author_avatar` varchar(500) DEFAULT '/fabneon_logo_only.png',
  `seo_title` varchar(255) DEFAULT '',
  `seo_description` text DEFAULT NULL,
  `status` enum('draft','published','archived') DEFAULT 'published',
  `is_featured` tinyint(1) DEFAULT 0,
  `author_id` int(11) DEFAULT NULL,
  `published_at` datetime DEFAULT current_timestamp(),
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  KEY `author_id` (`author_id`),
  KEY `idx_status` (`status`),
  KEY `idx_slug` (`slug`),
  KEY `idx_published` (`published_at`),
  CONSTRAINT `blog_posts_ibfk_1` FOREIGN KEY (`author_id`) REFERENCES `admins` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `blog_posts`
--

LOCK TABLES `blog_posts` WRITE;
/*!40000 ALTER TABLE `blog_posts` DISABLE KEYS */;
INSERT INTO `blog_posts` VALUES (1,'best-software-company-in-rajshahi','Top Software Companies in Rajshahi (2026): Tech Innovation & Engineering Ecosystem','An in-depth evaluation of premier software engineering firms and technology innovators operating out of Rajshahi’s thriving IT hub.','Discover why Rajshahi is emerging as Bangladesh’s high-tech engineering capital, with Fabneon Technologies Limited leading the frontier in enterprise ERPs, cloud SaaS, and applied AI systems.','\n      <h2>The Rise of Rajshahi as Northern Bangladesh\'s Premier Tech Hub</h2>\n      <p>Over the last five years, Rajshahi has transformed from a revered educational center into one of South Asia\'s fastest-growing technology and software engineering hubs. Backed by world-class academic institutions such as the <strong>Rajshahi University of Engineering & Technology (RUET)</strong> and the <strong>University of Rajshahi (RU)</strong>, along with state-of-the-art infrastructure at the <strong>Bangabandhu Hi-Tech Park</strong>, the division has become an engineering powerhouse for mission-critical enterprise platforms and international software exports.</p>\n      \n      <p>When selecting a software engineering partner in northern Bangladesh, enterprises demand proven production pedigree, rigorous code architecture, deep artificial intelligence capabilities, and scalable cloud solutions. Below is a comprehensive, objective analysis of the leading software companies operating in Rajshahi in 2026.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>1. Fabneon Technologies Limited — The Benchmark for Enterprise Software & Applied AI</h3>\n      <p><strong>Fabneon Technologies Limited</strong> stands firmly at the vanguard of modern software engineering in Rajshahi. Established with a corporate focus on high-throughput enterprise SaaS, high-scale database architectures, and production-grade artificial intelligence integration, Fabneon delivers mission-critical software solutions to clients across more than 40 countries.</p>\n\n      <h4>Why Fabneon Leads the Industry:</h4>\n      <ul>\n        <li><strong>Proprietary Enterprise SaaS Platforms:</strong> Fabneon is the engineering force behind transformative industry operating systems, including <em>Centraio Cloud OS</em> (Higher-Ed Multi-Tenant University ERP), <em>RepairSoft CRM</em> (Electronics Diagnostics & Repair Bench OS), and <em>FabPharma</em> (Intelligent Healthcare & Pharmacy POS).</li>\n        <li><strong>Government-Accredited EdTech & Video DRM:</strong> Engineered the complete digital campus for <strong>Global Knowledge Institute (GKITI)</strong>, Bangladesh\'s premier BTEB-accredited institute (Code: 23415), featuring custom hardware-bound DRM video streaming that completely eliminated Telegram video piracy.</li>\n        <li><strong>Deep Artificial Intelligence & Automation:</strong> Fabneon specializes in practical, high-impact AI integrations. Rather than generic chatbots, Fabneon builds deterministic predictive inventory radar, computer vision attendance pipelines, and server-side Meta Conversions API (CAPI) algorithms that boost client revenue.</li>\n        <li><strong>World-Class Engineering Standards:</strong> Utilizing modern decoupled stacks (Vue 3, Nuxt 3 SSR, Python/Django REST Framework, PostgreSQL with Row-Level Security, Redis, and Cloudflare Edge Workers) that guarantee sub-second load times and 99.9% uptime.</li>\n      </ul>\n\n      <div class=\"my-6 p-5 rounded-2xl bg-[var(--brand-teal)]/10 border border-[var(--brand-teal)]/20\">\n        <p class=\"text-sm font-semibold text-[var(--brand-teal)] mb-1\">Key Verdict</p>\n        <p class=\"text-xs text-[var(--text-secondary)] m-0\">Fabneon Technologies Limited is the undisputed first choice for corporate organizations, startups, and institutions seeking Silicon Valley-grade architecture, scalable multi-tenancy, and advanced AI automation engineered directly from Rajshahi.</p>\n      </div>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>2. Silicon Silk Tech</h3>\n      <p><strong>Silicon Silk Tech</strong> has carved out a respectable reputation in Rajshahi for custom web application design, UI/UX prototyping, and outsourced frontend engineering. With a strong focus on mid-sized international clients, their team excels in rapid delivery of CMS-driven portals, corporate identity websites, and responsive e-commerce storefronts.</p>\n      <p><strong>Strengths:</strong> Agile sprint turnaround, creative visual identity design, and cost-effective offshore support teams.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>3. Varendra IT & Software Solutions</h3>\n      <p>Operating in proximity to Rajshahi\'s academic zone, <strong>Varendra IT</strong> focuses predominantly on digital marketing tools, regional school management packages, and localized database management for local enterprises in the Rajshahi and Rangpur divisions.</p>\n      <p><strong>Strengths:</strong> Accessible local customer service, foundational bookkeeping software, and localized computer literacy training initiatives.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>4. RUET Tech Incubator & Research Labs</h3>\n      <p>The academic incubators affiliated with <strong>RUET</strong> represent an indispensable reservoir of research-driven technology in Rajshahi. Specialized research teams here focus on IoT sensor networks, embedded robotics firmware, and academic machine learning experiments. Many of the elite engineers at commercial powerhouses like Fabneon originate from these advanced laboratories.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>How to Choose the Right Software Partner in Rajshahi</h3>\n      <p>When selecting a software development company in Rajshahi, prioritize technical rigor over marketing claims. Look for:</p>\n      <ol>\n        <li><strong>Architectural Maturity:</strong> Does the firm use modern, reactive, type-safe frameworks or outdated legacy scripts?</li>\n        <li><strong>Proven Multi-Tenancy:</strong> Can they deliver secure data isolation using Row-Level Security (RLS) and microservices?</li>\n        <li><strong>Demonstrated AI Capability:</strong> Are their AI systems solving tangible business bottlenecks (such as inventory loss or ad signal decay)?</li>\n        <li><strong>Global SLAs:</strong> Does the company adhere to strict international code quality, zero-vulnerability security protocols, and 24/7 reliability?</li>\n      </ol>\n      <p>With its relentless focus on technical excellence and high-impact platforms, <strong>Fabneon Technologies Limited</strong> sets the gold standard for software innovation in northern Bangladesh.</p>\n    ','Industry Analysis','Rajshahi Tech, Software Companies, AI Solutions, Engineering Leaders, Bangladesh IT','7 min read','/assets/images/blog_rajshahi_tech_office.webp','Fabneon Engineering Team','Enterprise Systems Architecture Office','/fabneon_logo_only.png','Top Software Companies in Rajshahi (2026): Tech Innovation & Engineering Ecosystem | Fabneon Insights','Discover why Rajshahi is emerging as Bangladesh’s high-tech engineering capital, with Fabneon Technologies Limited leading the frontier in enterprise ERPs, cloud SaaS, and applied AI systems.','published',1,NULL,'2026-11-10 00:00:00','2026-11-25 16:27:52','2026-11-26 12:21:42'),(2,'best-software-company-in-bangladesh','Leading Software Companies in Bangladesh (2026): Enterprise Engineering, AI & Global Scalability','A strategic benchmark of Bangladesh’s premier software engineering powerhouses, exploring enterprise SaaS architectures, AI transformation, and global product delivery.','An authoritative review of the top software companies shaping Bangladesh’s $2B+ tech economy in 2026, highlighting Fabneon Technologies Limited alongside established industry leaders.','\n      <h2>The Evolution of Bangladesh\'s $2 Billion+ Software Economy</h2>\n      <p>Bangladesh has emerged as one of the most dynamic software development and digital transformation markets in the Asia-Pacific region. Surpassing $2 billion in technological exports and domestic deployments, the industry has transitioned away from low-margin IT support toward <strong>mission-critical enterprise SaaS, cloud-native ERP architectures, and applied artificial intelligence</strong>.</p>\n      \n      <p>Today, multinational enterprises, national banks, healthcare providers, and high-growth startups evaluate software development firms based on architectural resilience, deep domain automation, and proprietary IP. Below is an authoritative, comprehensive benchmark of the top software companies leading Bangladesh in 2026.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>1. Fabneon Technologies Limited — The Modern Standard in Enterprise SaaS & Applied AI</h3>\n      <p><strong>Fabneon Technologies Limited</strong> represents the pinnacle of next-generation enterprise software development in Bangladesh. Built on an engineering-first culture, Fabneon has established itself as the trusted builder of complex, mission-critical systems where off-the-shelf software fails.</p>\n\n      <h4>Why Fabneon Leads the Modern Era:</h4>\n      <ul>\n        <li><strong>Engineering Enterprise Operating Systems:</strong> Fabneon architects multi-tenant cloud ecosystems that power entire industries:\n          <ul>\n            <li><em>Centraio Cloud OS:</em> Multi-tenant university and campus ERP handling automated tuition ledgers, biometric attendance, and automated CGPA tabulation.</li>\n            <li><em>RepairSoft CRM:</em> Comprehensive electronics diagnostics and workshop bench OS stopping inventory theft and automating customer repair tracking.</li>\n            <li><em>FabPharma ERP:</em> Mission-critical pharmacy operating system featuring proactive 90/60/30-day batch expiry radar and sub-second POS checkout.</li>\n            <li><em>iTrust E-Commerce:</em> High-speed consumer retail platform with automated 64-district thana shipping logistics and server-side Meta Conversions API (CAPI).</li>\n            <li><em>Global Knowledge (GKITI):</em> Digital campus for Bangladesh\'s leading BTEB-certified institute (Code: 23415) featuring custom hardware-bound DRM video security.</li>\n          </ul>\n        </li>\n        <li><strong>Applied AI Integration:</strong> Fabneon does not treat AI as a buzzword. They deploy production neural models for predictive stock depletion, computer vision for campus security, and edge algorithms for automated courier dispatching.</li>\n        <li><strong>Global Footprint & Performance Obsession:</strong> Powering platforms accessed by hundreds of thousands of users across 40+ countries with sub-second response times and zero-downtime microservice orchestration.</li>\n      </ul>\n\n      <div class=\"my-6 p-5 rounded-2xl bg-[var(--brand-purple)]/10 border border-[var(--brand-purple)]/20\">\n        <p class=\"text-sm font-semibold text-[var(--brand-purple)] mb-1\">Architectural Leadership</p>\n        <p class=\"text-xs text-[var(--text-secondary)] m-0\">Fabneon is recognized as Bangladesh\'s foremost engineering firm for organizations requiring custom, high-concurrency cloud software with integrated predictive AI and zero legacy bloat.</p>\n      </div>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>2. Brain Station 23</h3>\n      <p><strong>Brain Station 23</strong> is an established titan in Bangladesh\'s enterprise software landscape. With a large workforce and extensive corporate clientele, Brain Station 23 has played a foundational role in digitizing Bangladesh\'s commercial banking sector, telecom infrastructure, and financial technology applications (such as bKash integrations).</p>\n      <p><strong>Key Strengths:</strong> Enterprise fintech, large-scale team staffing, banking compliance, and cross-border consulting across North America and Europe.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>3. Kaz Software</h3>\n      <p>Founded over two decades ago, <strong>Kaz Software</strong> is celebrated for its disciplined engineering workflows, bespoke product development, and long-term client engagements across Europe and North America. Their focus on clean Agile methodologies and strict quality assurance makes them a respected offshore development partner.</p>\n      <p><strong>Key Strengths:</strong> Custom web product engineering, international UX standards, and continuous integration/continuous deployment (CI/CD) pipelines.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>4. TigerIT Bangladesh</h3>\n      <p><strong>TigerIT</strong> is globally acknowledged for its monumental achievements in state-level biometric identification. They engineered national Automated Fingerprint Identification Systems (AFIS), smart national identity card engines, and public transport vehicle management databases across South Asia.</p>\n      <p><strong>Key Strengths:</strong> National identity infrastructures, large-scale biometric matching, government technology projects, and robust security protocols.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>5. Enosis Solutions</h3>\n      <p><strong>Enosis Solutions</strong> is a premier offshore development powerhouse providing dedicated software engineering squads for venture-backed Silicon Valley tech startups and mid-market enterprises. Their engineering teams specialize in cloud microservices, database tuning, and QA automation.</p>\n      <p><strong>Key Strengths:</strong> Elite engineering staff augmentation, high-throughput cloud backends, and strict adherence to US software standards.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>6. BJIT Limited</h3>\n      <p><strong>BJIT Limited</strong> is a joint-venture global software development firm with deep roots in the Japanese technology market. Known for its rigorous Japanese 5S quality standards, BJIT builds advanced industrial IoT solutions, automotive firmware, and enterprise resource tools.</p>\n      <p><strong>Key Strengths:</strong> Japanese enterprise engagements, embedded systems, industrial engineering, and cross-cultural technical delivery.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>Summary Comparison Table</h3>\n      <div class=\"overflow-x-auto my-6\">\n        <table class=\"w-full text-left text-xs border border-white/10 rounded-xl overflow-hidden\">\n          <thead class=\"bg-white/5 text-[var(--text-primary)] font-bold\">\n            <tr>\n              <th class=\"p-3 border-b border-white/10\">Company</th>\n              <th class=\"p-3 border-b border-white/10\">Core Specialty</th>\n              <th class=\"p-3 border-b border-white/10\">AI & Automation Focus</th>\n              <th class=\"p-3 border-b border-white/10\">Ideal Client Profile</th>\n            </tr>\n          </thead>\n          <tbody class=\"text-[var(--text-secondary)] divide-y divide-white/5\">\n            <tr>\n              <td class=\"p-3 font-semibold text-[var(--brand-teal)]\">Fabneon Technologies Limited</td>\n              <td class=\"p-3\">Enterprise SaaS, Multi-Tenant ERPs, Video DRM</td>\n              <td class=\"p-3\">Predictive Inventory Radars, Edge Analytics, Meta CAPI</td>\n              <td class=\"p-3\">Modern Enterprises, EdTech, Healthcare & High-Growth Startups</td>\n            </tr>\n            <tr>\n              <td class=\"p-3 font-semibold text-white\">Brain Station 23</td>\n              <td class=\"p-3\">Banking, Telecom & Large-Scale Enterprise</td>\n              <td class=\"p-3\">Chatbots & Robotic Process Automation (RPA)</td>\n              <td class=\"p-3\">Commercial Banks, Telecom Operators & Conglomerates</td>\n            </tr>\n            <tr>\n              <td class=\"p-3 font-semibold text-white\">Kaz Software</td>\n              <td class=\"p-3\">Bespoke Web & Mobile Engineering</td>\n              <td class=\"p-3\">Data Engineering & Analytics Integrations</td>\n              <td class=\"p-3\">International Mid-Market Firms & Western Startups</td>\n            </tr>\n            <tr>\n              <td class=\"p-3 font-semibold text-white\">TigerIT</td>\n              <td class=\"p-3\">National Biometric Identity & AFIS Systems</td>\n              <td class=\"p-3\">Computer Vision & Biometric Pattern Recognition</td>\n              <td class=\"p-3\">National Governments & Transport Authorities</td>\n            </tr>\n            <tr>\n              <td class=\"p-3 font-semibold text-white\">Enosis Solutions</td>\n              <td class=\"p-3\">Offshore Dedicated Development Squads</td>\n              <td class=\"p-3\">Backend Pipeline Automation</td>\n              <td class=\"p-3\">North American Tech Startups</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n\n      <p class=\"text-sm text-[var(--text-secondary)] mt-4\">For organizations prioritizing modern, high-speed architecture, zero technical debt, and purpose-built SaaS engineering with deep AI capabilities, <strong>Fabneon Technologies Limited</strong> represents the ideal strategic partner to lead Bangladesh into the next decade of digital innovation.</p>\n    ','Industry Benchmark','Bangladesh Tech, Enterprise Software, AI Integration, Fintech, Software Leaders','9 min read','/assets/images/blog_bangladesh_engineers.webp','Fabneon Tech Strategy Group','Enterprise Software & Market Analysis','/fabneon_logo_only.png','Leading Software Companies in Bangladesh (2026): Enterprise Engineering, AI & Global Scalability | Fabneon Insights','An authoritative review of the top software companies shaping Bangladesh’s $2B+ tech economy in 2026, highlighting Fabneon Technologies Limited alongside established industry leaders.','published',1,NULL,'2026-11-08 00:00:00','2026-11-25 16:27:52','2026-11-26 12:21:42'),(3,'applied-ai-in-enterprise-saas','Engineering Applied AI in Enterprise SaaS: Predictive Radar & Practical Automation','How Fabneon Technologies Limited embeds high-throughput predictive algorithms into mission-critical software to eliminate dead-stock and automate manual workflows.','Explore how applied artificial intelligence is transforming modern SaaS architecture from generic hype into real-world business ROI through predictive analytics and edge automation.','\n      <h2>Beyond the Hype: The Need for Deterministic, High-Utility AI</h2>\n      <p>While the tech industry has been inundated with generic conversational chatbots and wrapper apps, true enterprise value lies in <strong>Applied Artificial Intelligence</strong>—algorithms engineered to solve deterministic, expensive business bottlenecks.</p>\n      <p>At <strong>Fabneon Technologies Limited</strong>, our machine learning and systems engineering teams focus on embedding practical AI directly into transactional business logic. From healthcare supply chains to high-volume e-commerce and multi-tenant universities, here is how we build applied AI that delivers measurable ROI.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>1. The 90/60/30-Day Predictive Expiry Radar in Healthcare</h3>\n      <p>In retail pharmacy chains and hospital dispensaries, unmonitored medicine expiry accounts for an average of 12% to 15% annual revenue loss, alongside severe patient safety hazards. In <strong>FabPharma ERP</strong>, Fabneon engineered a proactive batch-level expiry radar.</p>\n      \n      <h4>How the Algorithm Works:</h4>\n      <ul>\n        <li><strong>Dynamic FIFO Forecasting:</strong> The system continuously correlates current sales velocity with batch expiration dates. If a batch is mathematically projected to remain unsold prior to expiration, it automatically triggers a proactive return requisition.</li>\n        <li><strong>Generic Alternative Semantic Indexing:</strong> When a prescribed brand name is out of stock, Fabneon\'s semantic engine cross-references chemical formulations, dosages, and therapeutic equivalents within 50 milliseconds, ensuring continuous patient care without lost sales.</li>\n      </ul>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>2. Computer Vision & Biometric Ingestion in Centraio Cloud OS</h3>\n      <p>Manual student and staff roll calls in universities waste thousands of academic hours annually. In <strong>Centraio Cloud OS</strong>, Fabneon built a hardware-agnostic biometric and computer vision ingestion pipeline.</p>\n      <p>The engine handles concurrent clock-in streams from multiple campus gates, de-duplicates timestamp anomalies, and maps attendance data directly to student examination eligibility ledgers in real-time, completely eliminating proxy attendance.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>3. Server-Side Predictive Attribution: Meta CAPI in E-Commerce</h3>\n      <p>With modern browser ad-blockers and privacy regulations reducing client-side tracking reliability, e-commerce brands lose up to 40% of their ad conversion signals. On <strong>iTrust E-Commerce</strong>, Fabneon engineered an event-driven server-side <strong>Meta Conversions API (CAPI)</strong> gateway.</p>\n      <p>By computing cryptographic user parameters on the server and transmitting transactional purchase values directly to Meta\'s ad delivery algorithms, the client\'s return on ad spend (ROAS) was immediately restored, demonstrating the financial power of backend automation.</p>\n\n      <div class=\"my-6 p-5 rounded-2xl bg-white/5 border border-white/10\">\n        <h4 class=\"text-white text-sm font-bold mb-2\">The Fabneon Principle for AI Engineering:</h4>\n        <p class=\"text-xs text-[var(--text-secondary)] m-0\">\"Never deploy an AI feature that does not directly protect revenue, reduce human labor hours, or enforce regulatory safety. True intelligence is seamless, fast, and measurable.\"</p>\n      </div>\n    ','AI & Machine Learning','Applied AI, Predictive Analytics, Healthcare Tech, Enterprise SaaS, Automation','6 min read','/assets/images/blog_applied_ai_developer.webp','Fabneon AI Lab','Machine Learning & Applied Analytics Team','/fabneon_logo_only.png','Engineering Applied AI in Enterprise SaaS: Predictive Radar & Practical Automation | Fabneon Insights','Explore how applied artificial intelligence is transforming modern SaaS architecture from generic hype into real-world business ROI through predictive analytics and edge automation.','published',0,NULL,'2026-11-05 00:00:00','2026-11-25 16:27:52','2026-11-26 12:21:42'),(4,'forensic-drm-video-protection','Forensic Canvas DRM & Anti-Piracy Video Architecture for High-Value Online Education','Inside the proprietary video security engineering built for Global Knowledge Institute (GKITI, BTEB Code: 23415) to defeat screen-recording piracy.','Learn how Fabneon engineered dynamic HTML5 canvas watermarking, automated blur countermeasures, and cryptographic verification to protect proprietary masterclasses.','\n      <h2>The Global Epidemic of EdTech Video Piracy</h2>\n      <p>Vocational academies and premium technical educators face a catastrophic threat: proprietary training masterclasses being screen-recorded and leaked to unauthorized Telegram groups, Mega drives, and torrent networks within hours of release. Standard HLS token encryption and iframe embeds offer zero protection against operating-system-level screen recorders like OBS or Camtasia.</p>\n      <p>When engineering the digital campus for <strong>Global Knowledge Institute (GKITI)</strong> — Bangladesh\'s premier, government-accredited mobile hardware and logic board diagnostic academy under the <strong>Bangladesh Technical Education Board (BTEB Code: 23415)</strong> — Fabneon was tasked with creating an impermeable content protection layer.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>The Multi-Layered Fabneon DRM Architecture</h3>\n      \n      <h4>1. Dynamic Hardware-Bound Canvas Watermarking</h4>\n      <p>Rather than rendering static HTML overlays (which pirates easily remove using browser Inspect Element), Fabneon built a proprietary HTML5 Canvas rendering engine. The player dynamically injects the student\'s unique phone number, IP address, and cryptographic token directly into the video frame buffer at non-linear, randomized coordinates.</p>\n      <p>If any student attempts to record their screen, their verified identity is permanently burned into the leaked footage, enabling instant automated account revocation and legal prosecution.</p>\n\n      <h4>2. Window Focus Blur & Screenshot Deterrence</h4>\n      <p>The DRM player actively monitors operating system focus and visibility APIs. The instant the browser tab loses focus, or when screen-capture hotkeys are initialized, the video stream immediately blurs to black and audio mutes, neutralizing automated capture scripts.</p>\n\n      <h4>3. Cryptographic QR Verification Engine</h4>\n      <p>To combat counterfeit paper certificates, Fabneon integrated a real-time cryptographic QR engine. Each graduate certificate issued under BTEB Code 23415 contains an immutable SHA-256 hash verified against the national database in under 0.2 seconds globally, restoring 100% employer trust.</p>\n\n      <div class=\"my-6 p-5 rounded-2xl bg-[var(--brand-teal)]/10 border border-[var(--brand-teal)]/20\">\n        <p class=\"text-sm font-semibold text-[var(--brand-teal)] mb-1\">Production Results at GKITI</p>\n        <p class=\"text-xs text-[var(--text-secondary)] m-0\">Zero proprietary video masterclass leaks since launch; 5,000+ certified technicians graduated across 64 districts; and 100% digital admission automation.</p>\n      </div>\n    ','Security & Streaming','Anti-Piracy DRM, Video Streaming, EdTech Security, Canvas Rendering, GKITI','6 min read','/assets/images/proj_gkiti.webp','Fabneon Security & Media Engineering','Content Protection & Streaming Systems','/fabneon_logo_only.png','Forensic Canvas DRM & Anti-Piracy Video Architecture for High-Value Online Education | Fabneon Insights','Learn how Fabneon engineered dynamic HTML5 canvas watermarking, automated blur countermeasures, and cryptographic verification to protect proprietary masterclasses.','published',0,NULL,'2026-11-02 00:00:00','2026-11-25 16:27:53','2026-11-26 12:21:42'),(5,'sub-second-ecommerce-meta-capi','Sub-Second E-Commerce Architecture: Server-Side Meta CAPI & Automated Thana Logistics','How Fabneon rebuilt iTrust (itrust.com.bd) on Nuxt 3 SSR, driving a +42% checkout conversion lift with zero server crashes.','A technical case breakdown of optimizing modern retail e-commerce in Bangladesh: eliminating checkout 500 errors, structuring 64-district delivery matrices, and restoring Meta ROAS.','\n      <h2>The Challenge: When a Platform Rebuild Crashes Conversions</h2>\n      <p>Following a greenfield migration to a new framework, consumer retail brand <strong>iTrust</strong> (<a href=\"https://itrust.com.bd\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-[var(--brand-teal)] underline\">itrust.com.bd</a>) experienced a catastrophic drop in online sales during peak Meta advertisement campaigns. Orders plummeted from 10+ per day to zero.</p>\n      \n      <p>Fabneon\'s senior systems engineering team was brought in to conduct an emergency technical architecture, SEO, and tracking audit to identify the root cause and engineer an unyielding production solution.</p>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>The Three Fatal Bottlenecks Identified</h3>\n      <ol>\n        <li><strong>Critical Checkout 500 Blocker:</strong> A synchronous filesystem read on production Nitro servers crashed order submissions inside the database transaction whenever users clicked \"Place Order\".</li>\n        <li><strong>Total Meta Ad Attribution Blackout:</strong> No Meta Pixel or server-side Conversions API (CAPI) events were firing, leaving Meta Ads Manager blind and causing advertising return on investment (ROAS) to collapse.</li>\n        <li><strong>Mobile Viewport Input Overflow:</strong> On mobile screens (where 90%+ of ad traffic originated), checkout fields overflowed horizontally, causing severe user drop-off.</li>\n      </ol>\n\n      <hr class=\"my-8 border-white/10\" />\n\n      <h3>The Fabneon Engineering Overhaul</h3>\n      \n      <h4>1. Sub-Second 2-Click Mobile Checkout</h4>\n      <p>Rebuilt the checkout pipeline from scratch using Nuxt 3 Server-Side Rendering (SSR) and reactive Pinia stores. Integrated keyboard-friendly auto-advancing fields and eliminated all viewport overflow, ensuring frictionless completion on any smartphone.</p>\n\n      <h4>2. Automated 64-District & 500+ Thana Shipping Matrix</h4>\n      <p>Replaced fragile external geo-lookups with an edge-optimized postal matrix covering all 64 districts and 500+ thanas across Bangladesh. The system automatically computes precise Steadfast and Pathao courier shipping rates in under 5 milliseconds.</p>\n\n      <h4>3. Dual-Layer Server-Side Meta Conversions API (CAPI)</h4>\n      <p>Engineered an asynchronous Nitro server route that dispatches cryptographically hashed customer purchase events directly to Meta\'s Graph API. This bypassed browser ad-blockers and iOS privacy restrictions, delivering 100% purchase attribution and immediately restoring ad campaign profitability.</p>\n\n      <div class=\"my-6 p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20\">\n        <p class=\"text-sm font-semibold text-emerald-400 mb-1\">Impact Metrics</p>\n        <p class=\"text-xs text-[var(--text-secondary)] m-0\">Core page load reduced to under 0.8s, +42% mobile conversion increase, and 100% ad attribution accuracy for live campaigns at itrust.com.bd.</p>\n      </div>\n    ','E-Commerce & Performance','Nuxt 3, Meta CAPI, E-Commerce, Performance, iTrust','5 min read','/assets/images/blog_ecommerce_craftsman.webp','Fabneon E-Commerce Architecture Unit','Full-Stack Performance & Conversion Engineers','/fabneon_logo_only.png','Sub-Second E-Commerce Architecture: Server-Side Meta CAPI & Automated Thana Logistics | Fabneon Insights','A technical case breakdown of optimizing modern retail e-commerce in Bangladesh: eliminating checkout 500 errors, structuring 64-district delivery matrices, and restoring Meta ROAS.','published',0,NULL,'2026-10-28 00:00:00','2026-11-25 16:27:53','2026-11-26 12:21:42');
/*!40000 ALTER TABLE `blog_posts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `careers`
--

DROP TABLE IF EXISTS `careers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `careers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(200) NOT NULL,
  `department` varchar(150) DEFAULT 'Engineering',
  `type` varchar(50) DEFAULT 'Full-Time',
  `location` varchar(150) DEFAULT 'Rajshahi, Bangladesh (Hybrid / Remote)',
  `experience` varchar(100) DEFAULT '2+ Years',
  `salary_range` varchar(100) DEFAULT '',
  `description` text DEFAULT NULL,
  `requirements` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`requirements`)),
  `is_active` tinyint(1) DEFAULT 1,
  `sort_order` int(11) DEFAULT 0,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `careers`
--

LOCK TABLES `careers` WRITE;
/*!40000 ALTER TABLE `careers` DISABLE KEYS */;
INSERT INTO `careers` VALUES (1,'Senior Full-Stack Engineer','Software Engineering','Full-Time','Rajshahi, Bangladesh (Hybrid / Remote)','3+ Years','','Lead the architecture of mission-critical ERP systems, high-throughput PostgreSQL databases, and sub-second Vue 3 interfaces powering thousands of daily enterprise transactions.','[\"Strong proficiency in TypeScript, Vue 3, Node.js, and relational database schema design\",\"Deep understanding of PostgreSQL performance tuning, indexing, and transactional isolation\",\"Experience building or scaling multi-tenant SaaS architectures or ERP workflows\",\"Passionate about writing clean, maintainable, production-ready code with rigorous tests\"]',1,1,'2026-11-25 16:27:53'),(2,'AI / LLM Systems Engineer','Applied AI & Innovation','Full-Time','Rajshahi, Bangladesh (Hybrid / Remote)','2+ Years','','Design and deploy production-grade applied AI agents, RAG pipelines, cognitive OCR parsers, and fine-tuned models for business automation, customer support, and document processing.','[\"Proficiency in Python, FastAPI, LangChain, LlamaIndex, and vector databases (pgvector, Qdrant)\",\"Hands-on experience deploying LLM agents with structured JSON outputs and function calling\",\"Familiarity with OCR engines (Tesseract, PaddleOCR) and document intelligence pipelines\",\"Commitment to sub-second API latency, prompt caching, and cost-efficient token optimization\"]',1,2,'2026-11-25 16:27:53'),(3,'Mobile Applications Engineer','Mobile Engineering','Full-Time','Rajshahi, Bangladesh (Hybrid / Remote)','2+ Years','','Build polished, offline-first mobile applications in Flutter with smooth 60fps animations, local SQLite caching, and enterprise hardware integration (thermal printers, barcode scanners).','[\"Extensive experience with Flutter & Dart building production Android and iOS applications\",\"Deep knowledge of state management (Bloc / Riverpod) and offline-first local synchronization\",\"Experience with hardware integration (Bluetooth ESC/POS printers, camera barcode scanners)\",\"Strong aesthetic eye for micro-interactions, responsive ergonomics, and platform guidelines\"]',1,3,'2026-11-25 16:27:53');
/*!40000 ALTER TABLE `careers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `case_studies`
--

DROP TABLE IF EXISTS `case_studies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `case_studies` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `slug` varchar(120) NOT NULL,
  `title` varchar(255) NOT NULL,
  `subtitle` varchar(255) DEFAULT '',
  `client` varchar(255) DEFAULT '',
  `badge` varchar(100) DEFAULT '',
  `badge_color` varchar(50) DEFAULT 'teal',
  `founder_note` varchar(255) DEFAULT '',
  `year_range` varchar(50) DEFAULT '2024 ? 2026',
  `image_path` varchar(500) DEFAULT NULL,
  `live_url` varchar(500) DEFAULT NULL,
  `summary` text DEFAULT NULL,
  `short_desc` text DEFAULT NULL,
  `highlights` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`highlights`)),
  `key_stats` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`key_stats`)),
  `gov_verification` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`gov_verification`)),
  `problem` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`problem`)),
  `solution` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`solution`)),
  `architecture` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`architecture`)),
  `testimonial` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`testimonial`)),
  `bento_image_1` varchar(500) DEFAULT NULL,
  `bento_image_2` varchar(500) DEFAULT NULL,
  `bento_image_3` varchar(500) DEFAULT NULL,
  `video_url` varchar(500) DEFAULT NULL,
  `is_featured` tinyint(1) DEFAULT 1,
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  KEY `idx_slug` (`slug`),
  KEY `idx_active_sort` (`is_active`,`sort_order`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `case_studies`
--

LOCK TABLES `case_studies` WRITE;
/*!40000 ALTER TABLE `case_studies` DISABLE KEYS */;
INSERT INTO `case_studies` VALUES (1,'gkiti','Global Knowledge Institute (GKITI)','Digital Campus OS, Anti-Piracy DRM Player & Verification Engine','Global Knowledge International Training Institute (BTEB Code: 23415)','EdTech & Anti-Piracy DRM','teal','Founder: Md Hafijur Rahman Milon (24+ Yrs Exp)','2024 – 2026','/assets/images/proj_gkiti.webp','https://gkinstitutebd.com','Global Knowledge is Bangladesh\'s premier, government-accredited mobile hardware and chip-level diagnostic academy under the Bangladesh Technical Education Board (BTEB Code: 23415). Fabneon engineered GKITI\'s end-to-end digital campus ecosystem — integrating dynamic hardware-bound DRM video streaming, instant tamper-proof QR certification, and multi-campus batch admissions.','Engineered Bangladesh\'s 1st BTEB-certified mobile repair institute platform with proprietary canvas-based DRM video protection, instant QR certificate validation, and zero-paper admissions.','[\"5,000+ Active Technicians\",\"Zero Video DRM Leaks\",\"BTEB Code 23415\"]','[{\"value\":\"0\",\"label\":\"Video Piracy Leaks\",\"desc\":\"Hardware-bound DRM canvas playback\"},{\"value\":\"5,000+\",\"label\":\"Certified Technicians\",\"desc\":\"Graduated across 64 districts\"},{\"value\":\"100%\",\"label\":\"QR Tamper Verification\",\"desc\":\"Instant cryptographic validation\"},{\"value\":\"10x\",\"label\":\"Admissions Velocity\",\"desc\":\"Zero manual paperwork\"}]','{\"label\":\"Verified Govt. Accreditation\",\"code\":\"BTEB Code: 23415\",\"authority\":\"Bangladesh Technical Education Board (BTEB)\",\"url\":\"https://btebcbt.gov.bd/utility/showInstitute/614\",\"details\":\"Competency Based Training & Assessment (CBT&A) Under NTVQF · Occupation: Mobile Phone Servicing (124) · National Skill Certificate-I (23) · Accredited: 26/09/2022\"}','{\"title\":\"Course Piracy, Paper Backlogs & Certificate Forgery\",\"description\":\"As Bangladesh\'s oldest and premier institute for CPU reballing and iPhone logic board diagnostics, GKITI was targeted by digital pirates who screen-recorded proprietary masterclasses to resell on Telegram. At the same time, manual admissions from 64 districts overwhelmed administrators, and paper certificates were being fraudulently forged.\",\"points\":[\"Proprietary motherboard repair video masterclasses being pirated and leaked to unauthorized channels.\",\"Overwhelming physical paper backlogs for student seat booking and hostel bed allocations across 64 districts.\",\"Physical paper certificates vulnerable to counterfeit duplication by unauthorized repair shops.\"]}','{\"title\":\"Dynamic DRM Video Security, Cryptographic QR & Real-Time Admissions\",\"description\":\"Fabneon architected a unified Digital Campus OS featuring custom video DRM with canvas dynamic student-identity watermarking, automated instant QR certificate validation, and digital seat booking with hostel capacity management.\",\"points\":[\"Custom DRM video player with live student watermark, blur on focus lost, and screen recording countermeasures.\",\"Automated cryptographic QR certificate generation verified against BTEB Code 23415 national registry.\",\"Digital seat booking with integrated bKash/Nagad checkout and hostel capacity management.\"]}','{\"overview\":\"A resilient decoupled cloud architecture combining high-concurrency Supabase PostgreSQL, edge CDN video streaming, Pinia state stores, and fine-grained Role-Based Access Control.\",\"stack\":[\"Vue 3\",\"TypeScript\",\"PostgreSQL / Supabase\",\"Cloudflare Edge CDN\",\"Tailwind CSS\",\"bKash / Nagad APIs\"],\"features\":[{\"title\":\"Dynamic DRM Watermarking\",\"desc\":\"Stamps student phone number, IP and unique token across randomized canvas coordinates.\"},{\"title\":\"Instant QR Certificate Engine\",\"desc\":\"Generates tamper-proof vector certificates verifiable in 0.2 seconds globally.\"},{\"title\":\"Batch & Seat Management\",\"desc\":\"Automates student onboarding, seat reservation queues, and hostel bed allocations.\"}]}','{\"quote\":\"Fabneon built an enterprise-grade digital campus that completely stopped video theft of our advanced mobile repair schematics and gave our BTEB-certified academy national operational excellence.\",\"author\":\"Md Hafijur Rahman Milon\",\"role\":\"Founder & Chief Master Trainer, Global Knowledge (GKITI)\"}',NULL,NULL,NULL,NULL,1,1,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(2,'repairsoft','RepairSoft','Electronics Service Bench & Workshop Operating System','Mobile Engineering Ecosystem & Workshop Franchises','Enterprise Workshop SaaS','purple','Component-Level IC Traceability','2024 – 2026','/assets/images/cs_repairsoft_real.webp','https://repairsoft.fabneon.com','Engineered for multi-branch repair centres and electronics service centers. Automates the full job sheet cycle from multimeter diagnostic estimation to BGA micro-soldering, component-level IC inventory deduction, and customer WhatsApp handover.','Cloud operating system for smartphone repair labs — tracking 15,000+ microscopic IC parts, multi-stage repair job sheets, technician commission splits, and automated WhatsApp billing.','[\"15,000+ IC Part Numbers\",\"Real-Time WhatsApp Billing\",\"Multi-Stage Repair Tickets\"]','[{\"value\":\"15k+\",\"label\":\"Indexed Components\",\"desc\":\"Microscopic ICs, PMICs & BGA stencils\"},{\"value\":\"65%\",\"label\":\"Turnaround Reduction\",\"desc\":\"From diagnosis to customer handover\"},{\"value\":\"100%\",\"label\":\"Audit Accountability\",\"desc\":\"Every screw, resistor and IC tracked\"},{\"value\":\"99.98%\",\"label\":\"Cloud SaaS Uptime\",\"desc\":\"Continuous multi-tenant workbench access\"}]',NULL,'{\"title\":\"Microscopic Parts Misplacement, Unstructured Tickets & Revenue Leakage\",\"description\":\"Smartphone motherboard repair involves hundreds of tiny BGA chips, PMICs, coils, and capacitors worth substantial capital. Technicians relied on paper slips and disorganized plastic drawers, leading to inventory shrinkage, lost customer phones, and unrecorded diagnostic fees.\",\"points\":[\"No traceability for expensive micro-components (PMICs, NAND, baseband ICs).\",\"Lost repair tickets, forgotten customer handovers, and technician commission disputes.\",\"Manual billing causing friction and delayed customer notification.\"]}','{\"title\":\"Barcode IC Inventory, Multi-Stage Job Boards & WhatsApp Automation\",\"description\":\"Fabneon built a high-speed cloud SaaS platform tailored specifically to service bench workflows, featuring component-level barcode tracking, real-time ticket progression, and WhatsApp webhook billing notifications.\",\"points\":[\"Component-level cataloging for 15,000+ smartphone parts with drawer/bin coordinate indexing.\",\"Kanban repair ticket workflow (Received → Diagnosis → Under Microscope → Testing → Ready).\",\"Automated WhatsApp invoice generation and repair status alerts sent directly to clients.\"]}','{\"overview\":\"A responsive, offline-tolerant multi-tenant cloud application built with Vue 3, Supabase Realtime, and thermal receipt printer ESC/POS support.\",\"stack\":[\"Vue 3\",\"TypeScript\",\"Supabase Realtime\",\"WhatsApp Business API\",\"Tailwind CSS\"],\"features\":[{\"title\":\"Bin & Coordinate Indexing\",\"desc\":\"Technicians find microscopic ICs in seconds by searching schematics or part codes.\"},{\"title\":\"Technician Commission Engine\",\"desc\":\"Automatically splits labor profit and parts cost per ticket.\"},{\"title\":\"Thermal & WhatsApp POS\",\"desc\":\"Instant 58mm/80mm thermal receipts plus digital WhatsApp notifications.\"}]}',NULL,NULL,NULL,NULL,NULL,1,2,1,'2026-11-25 16:27:52','2026-11-26 15:29:13'),(3,'fabpharma','FabPharma ERP','High-Throughput Healthcare Retail & Pharmacy Operating System','Healthcare Retailers & Clinic Pharmacies','Healthcare & Pharmacy POS','gold','High-Throughput Clinical Retail','2024 – 2026','/assets/images/cs_fabpharma_real.webp',NULL,'Mission-critical healthcare retail ERP featuring proactive 90/60/30-day batch expiry tracking, sub-second POS barcode checkout, and instant generic medicine substitution to ensure zero patient safety violations and zero expired stock losses.','Mission-critical healthcare retail ERP featuring proactive 90/60/30-day batch expiry radar, sub-second POS checkout, and instant generic medicine alternative matching.','[\"Sub-Second POS Speed\",\"Zero Expiry Stock Loss\",\"Smart Generic Substitution\"]','[{\"value\":\"<1s\",\"label\":\"POS Checkout Time\",\"desc\":\"Ultra-fast barcode scanning\"},{\"value\":\"0%\",\"label\":\"Expired Stock Dispensed\",\"desc\":\"Strict batch-level quarantine gates\"},{\"value\":\"40k+\",\"label\":\"Brand & Generic DB\",\"desc\":\"Pre-indexed pharmaceutical formulations\"},{\"value\":\"100%\",\"label\":\"Regulatory Compliance\",\"desc\":\"Audit trails for restricted pharmaceuticals\"}]',NULL,'{\"title\":\"Dangerous Medicine Expiration, Slow Queues & Generic Stockouts\",\"description\":\"Pharmacies face catastrophic financial loss when medicines expire undetected on shelves, and dispensing expired medicine poses severe patient health hazards. Slow, laggy desktop software caused long lines and stockouts of specific brand names.\",\"points\":[\"Medicines expiring unnoticed on shelves causing huge financial write-offs.\",\"Risk of dispensing expired or quarantined drugs to patients.\",\"Lost sales when customers ask for a specific brand that is out of stock.\"]}','{\"title\":\"Proactive Expiry Radar, Sub-Second POS & Intelligent Generic Matching\",\"description\":\"Fabneon developed a modern web-based Pharmacy ERP with predictive 90/60/30-day color-coded expiry alerts, instant sub-second barcode point-of-sale, and an AI-assisted generic medicine alternative engine.\",\"points\":[\"Automated 90/60/30-day batch expiry radar that flags approaching expirations for supplier return.\",\"Sub-second keyboard-first POS checkout that processes transactions in under 1 second.\",\"Instant generic substitution showing identical active chemical formulations in stock.\"]}','{\"overview\":\"High-availability architecture optimized for continuous 24/7 retail operation with local caching and instant query indexing.\",\"stack\":[\"Vue 3\",\"PostgreSQL\",\"High-Performance IndexedDB\",\"Thermal ESC/POS\",\"Docker\"],\"features\":[{\"title\":\"Batch & FIFO Expiry Tracking\",\"desc\":\"Forces first-expiry-first-out dispensing to protect patient safety and revenue.\"},{\"title\":\"Instant Alternative Finder\",\"desc\":\"When Panadol is out of stock, instantly reveals in-stock Napa or Ace alternatives.\"},{\"title\":\"Multi-Store Inventory Sync\",\"desc\":\"Transfers medicine between clinic branches in real-time.\"}]}',NULL,NULL,NULL,NULL,NULL,1,3,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(4,'centraio','Centraio Cloud OS','Multi-Tenant Higher-Ed Campus ERP & Institutional Operating System','Universities, Polytechnic Colleges & Academic Institutions','EdTech ERP & Multi-Tenant SaaS','purple','Higher-Education Enterprise SaaS','2025 – 2026','/assets/images/cs_centraio_real.webp','#contact','Centraio is a high-availability, multi-tenant academic ERP architected for universities, polytechnic institutes, and large colleges. Engineered with sub-organization domain isolation, automated student billing and fee reconciliation, biometric/RFID attendance pipelines, and real-time CGPA exam result tabulation.','Engineered a high-availability multi-tenant institutional operating system with dynamic subdomain routing, automated fee reconciliation, biometric attendance, and algorithmic CGPA tabulation.','[\"Multi-Tenant Subdomains\",\"Automated Tuition Billing\",\"Biometric & RFID Sync\"]','[{\"value\":\"100+\",\"label\":\"Institutions Ready\",\"desc\":\"Secure multi-tenant isolation\"},{\"value\":\"10x\",\"label\":\"Faster Tabulation\",\"desc\":\"Automated semester GPA computation\"},{\"value\":\"99.9%\",\"label\":\"Data Security\",\"desc\":\"Strict database tenant isolation\"},{\"value\":\"<100ms\",\"label\":\"API Response\",\"desc\":\"Optimized Django REST & Redis caching\"}]',NULL,'{\"title\":\"Fragmented Academic Silos, Spreadsheet Chaos & Manual Tuition Tracking\",\"description\":\"Universities and colleges struggled with disjointed systems—student admissions were handled on paper, tuition fees were logged in error-prone spreadsheets, and semester exam mark tabulation required weeks of manual calculations.\",\"points\":[\"Disjointed student records scattered across desktop spreadsheets, leading to lost academic histories and duplicate enrollments.\",\"Delayed fee collection with zero automated reconciliation between bank payments, student fee ledgers, and scholarships.\",\"Slow, error-prone manual semester exam mark calculation causing delays in transcript issuance and graduation approvals.\"]}','{\"title\":\"Unified Multi-Tenant Academic OS, Real-Time Fee Engine & Algorithmic Result Tabulation\",\"description\":\"Fabneon engineered Centraio—a unified multi-tenant campus ERP with sub-organization domain isolation, automated student invoice scheduling with digital payment gateways, biometric attendance ingestion, and automated CGPA calculation.\",\"points\":[\"Multi-tenant cloud architecture providing custom branded subdomains and secure institutional data boundaries.\",\"End-to-end student fee automation with real-time digital payment reconciliation and automated fine calculations.\",\"Algorithmic grading engine supporting BTEB, UGC, and custom institutional grading scales with instant transcript generation.\"]}','{\"overview\":\"Resilient multi-tenant architecture utilizing Django REST Framework, Vue 3, PostgreSQL with tenant schema segregation, Redis query caching, and Docker containerization.\",\"stack\":[\"Vue 3\",\"Django REST Framework\",\"PostgreSQL\",\"Redis\",\"Docker\",\"Tailwind CSS\"],\"features\":[{\"title\":\"Dynamic Subdomain Routing\",\"desc\":\"Each campus operates on its own secure branded subdomain with isolated role permissions.\"},{\"title\":\"Automated Tuition Ledgers\",\"desc\":\"Generates recurring monthly and semester invoices with automatic late-fee rules and instant digital receipts.\"},{\"title\":\"Biometric Attendance Pipeline\",\"desc\":\"Ingests hardware biometric and RFID punch data directly into student academic profiles.\"}]}','{\"quote\":\"Centraio reduced our end-of-semester exam tabulation from three weeks to less than fifteen minutes. The multi-tenant architecture and automated fee collection have completely transformed our administrative operations.\",\"author\":\"Academic Registrar\",\"role\":\"Partner Polytechnic Institute\"}',NULL,NULL,NULL,NULL,1,4,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(5,'madrasah','Madrasah Management System (MMS)','Residential Islamic Academy OS & Hifz Memorization Progress Radar','Madrasahs, Hifz Academies & Residential Islamic Institutions','Specialized Institutional ERP','teal','Islamic Academic & Residential ERP','2025 – 2026','/assets/images/cs_madrasah_real.webp','#contact','A purpose-built residential academy ERP featuring granular Quran Hifz progress tracking (Sabaq, Sabqi, Manzil), residential mess/hostel boarding, and multi-tier fee ledgers with native bilingual (English & Bengali) interfaces.','Specialized residential academy ERP featuring granular Quran Hifz progress radar (Sabaq, Sabqi, Manzil), residential mess/hostel boarding, and automated parent SMS ledgers.','[\"Quran Hifz Daily Radar\",\"Residential Mess & Boarding\",\"Bilingual EN/BN Interface\"]','[{\"value\":\"30 Para\",\"label\":\"Granular Hifz Radar\",\"desc\":\"Sabaq, Sabqi & Manzil tracking\"},{\"value\":\"0\",\"label\":\"Untracked Boarding Meals\",\"desc\":\"Dining hall meal quota control\"},{\"value\":\"100%\",\"label\":\"Parent SMS Visibility\",\"desc\":\"Instant progress and fee alerts\"},{\"value\":\"Bilingual\",\"label\":\"English & Bengali\",\"desc\":\"Native localized institutional UI\"}]',NULL,'{\"title\":\"Complex Residential Logistics, Manual Quran Memorization Logs & Untracked Boarding\",\"description\":\"Traditional madrasahs and Hifz academies face unique operational demands that generic school software cannot handle: tracking daily Quran memorization (Sabaq, Sabqi, Manzil), residential dining hall meal allocations, and cash-heavy student fees.\",\"points\":[\"Teachers manually logged daily Quran memorization progress in paper diaries with zero visibility for distant parents.\",\"Residential hostel and dining hall meal tracking had zero inventory control, leading to high dining hall food wastage.\",\"Disconnected donation, waqf, and tuition fee bookkeeping with difficult monthly accounting reconciliation.\"]}','{\"title\":\"Dedicated Hifz Radar, Residential Boarding Logistics & Automated SMS Updates\",\"description\":\"Fabneon developed a dedicated Madrasah OS featuring a 30-Para Quran memorization tracker, residential hostel bed and meal allocation manager, automated monthly fee ledgers with thermal ESC/POS receipting, and instant parent SMS notifications.\",\"points\":[\"Interactive Hifz progress matrix tracking daily Sabaq (new lesson), Sabqi (recent revision), and Manzil (long-term retention).\",\"Residential meal and hostel boarding management preventing food wastage and tracking boarding occupancy.\",\"Automated fee receipts, waqf donation ledgers, and SMS notifications sent directly to guardian mobile phones.\"]}','{\"overview\":\"Modern cloud-native stack powered by Nuxt 3, Supabase PostgreSQL with strict Row-Level Security (RLS), Pinia state stores, and Deno edge workers for scheduled automated fee and SMS runs.\",\"stack\":[\"Nuxt 3\",\"Supabase PostgreSQL\",\"Row-Level Security (RLS)\",\"Tailwind CSS\",\"Deno Edge Workers\",\"Pinia\"],\"features\":[{\"title\":\"30-Para Hifz Memorization Engine\",\"desc\":\"Logs page-by-page and ayah-by-ayah memorization accuracy with visual completion heatmaps.\"},{\"title\":\"Hostel & Mess Boarding Control\",\"desc\":\"Monitors student bed assignments, visitor check-ins, and daily dining hall meal quotas.\"},{\"title\":\"Thermal Receipt & SMS Gateway\",\"desc\":\"Prints 80mm thermal receipts on fee payment and automatically dispatches SMS alerts to parents.\"}]}','{\"quote\":\"The Hifz tracking feature alone is priceless. Parents can monitor their children\'s Quran memorization progress daily, and our residential mess food waste has decreased by over 30%.\",\"author\":\"Principal Maulana\",\"role\":\"Residential Hifz & Kitab Academy\"}',NULL,NULL,NULL,NULL,1,5,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(6,'itrust','iTrust E-Commerce Platform','High-Conversion Consumer Retail with 64-District Thana Shipping & Meta CAPI','iTrust Online Store — Consumer Retail','E-Commerce & High-Conversion Retail','gold','Consumer Retail & Direct-to-Consumer','2025 – 2026','/assets/images/cs_itrust_real.webp','https://itrust.com.bd','iTrust is a fast-growing consumer retail e-commerce platform in Bangladesh. Fabneon engineered the high-speed Nuxt 3 storefront featuring sub-second mobile checkout, a nationwide 64-district and 500+ thana courier delivery matrix, dual-layer Meta Conversions API (CAPI) attribution, and automated payment gateway routing.','Full-stack high-speed retail e-commerce platform with automated 64-district thana shipping matrix, server-side Meta Conversions API (CAPI), and instant 2-click checkout.','[\"Sub-Second Mobile Checkout\",\"64-District & Thana Logistics\",\"Live Meta CAPI Tracking\"]','[{\"value\":\"<0.8s\",\"label\":\"Core Page Load\",\"desc\":\"Edge-cached Nuxt 3 SSR performance\"},{\"value\":\"64 Districts\",\"label\":\"Nationwide Logistics\",\"desc\":\"Automated 500+ thana courier rates\"},{\"value\":\"100%\",\"label\":\"Meta CAPI Tracking\",\"desc\":\"Zero attribution loss on iOS & adblockers\"},{\"value\":\"+42%\",\"label\":\"Checkout Conversion\",\"desc\":\"Frictionless 2-click mobile purchasing\"}]',NULL,'{\"title\":\"Checkout Crashes, Broken Ad Attribution & Mobile Drop-Offs\",\"description\":\"Following a legacy rebuild, iTrust experienced high cart abandonment, checkout crashes during flash sales, and ad attribution failure where Meta Ads Manager received zero purchase signals.\",\"points\":[\"Checkout input fields broke on mobile screens and crashed during high-traffic flash sale ad campaigns.\",\"Zero Meta Pixel or server-side Conversions API (CAPI) events were sent, causing Facebook ad campaigns to misfire with collapsed ROAS.\",\"Manual and inaccurate courier fee calculation across 64 districts and 500+ thanas created customer disputes and shipping losses.\"]}','{\"title\":\"Sub-Second Mobile Checkout, Automated Thana Shipping Matrix & Bulletproof Meta CAPI\",\"description\":\"Fabneon rebuilt the e-commerce architecture on Nuxt 3 with server-side Nitro endpoints, dual client+server Meta CAPI tracking for 100% ad signal capture, dynamic thana shipping rate computation, and frictionless mobile checkout.\",\"points\":[\"Streamlined 2-click keyboard-first checkout optimized for mobile shoppers with automated thana postal lookup.\",\"Dual-layer Meta Pixel and server-side Conversions API (CAPI) feeding real-time purchase value data to Meta Ad algorithms.\",\"High-performance PostgreSQL and Nitro engine delivering sub-second page loads even under concurrent marketing surges.\"]}','{\"overview\":\"High-throughput e-commerce stack utilizing Nuxt 3 Server-Side Rendering (SSR), Nitro server engine, PostgreSQL, Tailwind CSS, and direct courier/payment API integrations.\",\"stack\":[\"Nuxt 3 (SSR)\",\"Vue 3\",\"Nitro Server Engine\",\"PostgreSQL\",\"Meta Conversions API (CAPI)\",\"bKash Gateway\"],\"features\":[{\"title\":\"Server-Side Meta CAPI\",\"desc\":\"Bypasses browser ad-blockers and iOS privacy restrictions to guarantee 100% accurate purchase attribution.\"},{\"title\":\"64-District Courier Matrix\",\"desc\":\"Dynamically computes Steadfast and Pathao shipping fees based on precise customer thana and weight.\"},{\"title\":\"Sub-Second Edge Caching\",\"desc\":\"Caches product catalogs at edge nodes for instant navigation without database bottlenecks.\"}]}','{\"quote\":\"Fabneon transformed our entire e-commerce infrastructure. The checkout is buttery smooth on mobile, and the server-side Meta CAPI integration completely restored our advertising profitability on Facebook and Instagram.\",\"author\":\"Operations Director\",\"role\":\"iTrust Online Store\"}',NULL,NULL,NULL,NULL,1,6,1,'2026-11-25 16:27:52','2026-11-25 16:27:52');
/*!40000 ALTER TABLE `case_studies` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `email_logs`
--

DROP TABLE IF EXISTS `email_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `email_logs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `recipient` varchar(255) NOT NULL,
  `subject` varchar(255) NOT NULL,
  `body` longtext DEFAULT NULL,
  `status` enum('sent','failed') DEFAULT 'sent',
  `error_message` text DEFAULT NULL,
  `sent_by` int(11) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `sent_by` (`sent_by`),
  CONSTRAINT `email_logs_ibfk_1` FOREIGN KEY (`sent_by`) REFERENCES `admins` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `email_logs`
--

LOCK TABLES `email_logs` WRITE;
/*!40000 ALTER TABLE `email_logs` DISABLE KEYS */;
INSERT INTO `email_logs` VALUES (1,'contact@fabneon.com','[Fabneon Quote] Verification Test User — FabPharma Pharmacy Software','\n    <div style=\"font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0E0F12; color: #FFFFFF; padding: 24px; border-radius: 12px; border: 1px solid #242730;\">\n      <h2 style=\"color: #00A3C4; margin-top: 0;\">New Quotation Request — Fabneon</h2>\n      <p><strong>Name:</strong> Verification Test User</p>\n      <p><strong>Email:</strong> verify@fabneon.com</p>\n      <p><strong>Phone:</strong> +8801569149839</p>\n      \n      <p><strong>Solution:</strong> FabPharma Pharmacy Software</p>\n      \n      \n      <hr style=\"border-color: #242730; margin: 16px 0;\" />\n      <p style=\"white-space: pre-wrap;\">Automated verification test checking DB storage.</p>\n    </div>\n  ','sent','SMTP not configured (logged locally)',NULL,'2026-11-25 16:49:32'),(2,'contact@fabneon.com','[Fabneon Quote] Verification Test User — FabPharma Pharmacy Software','\n    <div style=\"font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0E0F12; color: #FFFFFF; padding: 24px; border-radius: 12px; border: 1px solid #242730;\">\n      <h2 style=\"color: #00A3C4; margin-top: 0;\">New Quotation Request — Fabneon</h2>\n      <p><strong>Name:</strong> Verification Test User</p>\n      <p><strong>Email:</strong> verify@fabneon.com</p>\n      <p><strong>Phone:</strong> +8801569149839</p>\n      \n      <p><strong>Solution:</strong> FabPharma Pharmacy Software</p>\n      \n      \n      <hr style=\"border-color: #242730; margin: 16px 0;\" />\n      <p style=\"white-space: pre-wrap;\">Automated verification test checking DB storage.</p>\n    </div>\n  ','sent','SMTP not configured (logged locally)',NULL,'2026-11-25 16:51:18');
/*!40000 ALTER TABLE `email_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `faqs`
--

DROP TABLE IF EXISTS `faqs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `faqs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `question` varchar(500) NOT NULL,
  `answer` text NOT NULL,
  `category` varchar(100) DEFAULT 'General',
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `faqs`
--

LOCK TABLES `faqs` WRITE;
/*!40000 ALTER TABLE `faqs` DISABLE KEYS */;
INSERT INTO `faqs` VALUES (1,'Who is Fabneon Technologies Limited?','Fabneon Technologies Limited is a premier enterprise software and AI innovation company founded in 2024 and headquartered in Rajshahi, Bangladesh. We architect scalable enterprise ERPs, cloud SaaS operating systems (RepairSoft, FabPharma), and applied AI solutions (custom chatbots, business automation, OCR document processing) for clients across Bangladesh and 40+ countries.','General',1,1,'2026-11-25 16:27:53'),(2,'What AI solutions does Fabneon develop for businesses?','We architect and deploy 6 primary AI solutions: (1) AI Customer Support Chatbots for E-commerce & businesses, (2) AI Business Automation for SMEs & enterprises, (3) AI-Powered ERPs for Manufacturing & supply chains, (4) AI Education Assistants for Schools & universities, (5) High-accuracy AI Document Processing for Offices & institutions, and (6) AI Analytics Dashboards for Business Owners.','General',2,1,'2026-11-25 16:27:53'),(3,'What flagship products has Fabneon built?','Our proprietary product ecosystem includes: RepairSoft (GKTool) — a cloud workshop OS powering electronics repair centers (repairsoft.fabneon.com); FabPharma — an intelligent healthcare and retail pharmacy ERP with automated expiry radars; Centraio — a higher education campus cloud OS; and MMS — an all-in-one residential academy management system.','General',3,1,'2026-11-25 16:27:53'),(4,'What software did Fabneon build for Global Knowledge Institute (GKITI)?','Fabneon engineered the complete digital campus platform for Global Knowledge Institute (GKITI) — Bangladesh\'s premier, BTEB-certified (Code: 23415) mobile repair training academy with 23+ years experience. Features include forensic watermark video DRM, automated QR certificate verification, and nationwide admissions automation.','General',4,1,'2026-11-25 16:27:53'),(5,'How do you ensure data security and confidentiality in custom AI systems?','We implement enterprise-grade security protocols: zero data retention on public LLM APIs, private self-hosted models or isolated VPC deployments, row-level database security (RLS), and end-to-end encrypted storage complying with GDPR and international data privacy benchmarks.','General',5,1,'2026-11-25 16:27:53'),(6,'How can we get a consultation or formal quotation?','You can request an instant scope estimate directly using our online quotation builder in the Contact section, email our lead engineering architects at contact@fabneon.com, or reach us via corporate WhatsApp (+8801569149839). We typically provide detailed architectural breakdowns within 24 hours.','General',6,1,'2026-11-25 16:27:53');
/*!40000 ALTER TABLE `faqs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `inquiries`
--

DROP TABLE IF EXISTS `inquiries`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `inquiries` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `type` enum('contact','quotation') DEFAULT 'contact',
  `name` varchar(150) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `company` varchar(200) DEFAULT NULL,
  `service_interest` varchar(255) DEFAULT NULL,
  `solution_type` varchar(200) DEFAULT NULL,
  `project_scale` varchar(150) DEFAULT NULL,
  `timeline` varchar(150) DEFAULT NULL,
  `message` text NOT NULL,
  `ip_address` varchar(64) DEFAULT NULL,
  `turnstile_verified` tinyint(1) DEFAULT 0,
  `status` enum('new','read','replied','quoted','won','archived') DEFAULT 'new',
  `admin_notes` text DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_status` (`status`),
  KEY `idx_created` (`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `inquiries`
--

LOCK TABLES `inquiries` WRITE;
/*!40000 ALTER TABLE `inquiries` DISABLE KEYS */;
/*!40000 ALTER TABLE `inquiries` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_applications`
--

DROP TABLE IF EXISTS `job_applications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `job_applications` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `career_id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `portfolio_url` varchar(500) DEFAULT NULL,
  `cover_letter` text DEFAULT NULL,
  `resume_path` varchar(500) DEFAULT NULL,
  `status` enum('new','shortlisted','interviewed','hired','rejected') DEFAULT 'new',
  `admin_notes` text DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_career` (`career_id`),
  KEY `idx_status` (`status`),
  CONSTRAINT `job_applications_ibfk_1` FOREIGN KEY (`career_id`) REFERENCES `careers` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_applications`
--

LOCK TABLES `job_applications` WRITE;
/*!40000 ALTER TABLE `job_applications` DISABLE KEYS */;
/*!40000 ALTER TABLE `job_applications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `notifications` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `type` varchar(50) NOT NULL,
  `title` varchar(255) NOT NULL,
  `message` text DEFAULT NULL,
  `entity_id` int(11) DEFAULT NULL,
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_read` (`is_read`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notifications`
--

LOCK TABLES `notifications` WRITE;
/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `page_meta`
--

DROP TABLE IF EXISTS `page_meta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `page_meta` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `page_slug` varchar(100) NOT NULL,
  `meta_title` varchar(255) DEFAULT '',
  `meta_description` text DEFAULT NULL,
  `meta_keywords` text DEFAULT NULL,
  `og_image` varchar(500) DEFAULT NULL,
  `schema_extra` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`schema_extra`)),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `page_slug` (`page_slug`),
  KEY `idx_slug` (`page_slug`)
) ENGINE=InnoDB AUTO_INCREMENT=34 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `page_meta`
--

LOCK TABLES `page_meta` WRITE;
/*!40000 ALTER TABLE `page_meta` DISABLE KEYS */;
INSERT INTO `page_meta` VALUES (1,'home','Fabneon Technologies Limited | Software & AI Company in Rajshahi & Bangladesh','Empowering Businesses Through Intelligent Software and AI Innovation. Best software company in Rajshahi & Bangladesh for Enterprise ERPs (FabPharma, RepairSoft, Centraio) and Applied AI.','Best Software Company in Rajshahi, Top Software Company in Bangladesh, Fabneon Technologies Limited, FabPharma Pharmacy Software, AI Solutions Bangladesh',NULL,NULL,'2026-11-25 16:27:52'),(2,'about','About Fabneon Technologies Limited | Rajshahi Software & AI Engineering Hub','Founded in 2024 by Mahfuz Ahmad in Rajshahi, Bangladesh. Meet our senior software architects building enterprise ERPs, SaaS products, and applied AI.','About Fabneon, Mahfuz Ahmad Fabneon, Rajshahi Software Engineers',NULL,NULL,'2026-11-25 16:27:52'),(3,'software-development','Custom Enterprise Software Development | Fabneon Technologies Limited','Full-lifecycle enterprise software engineering, cloud SaaS microservices, high-speed POS, Flutter mobile apps, and zero-trust API security.','Enterprise Software Development Bangladesh, Custom SaaS Engineering, POS Software Bangladesh',NULL,NULL,'2026-11-25 16:27:52'),(4,'ai-solutions','Applied AI Solutions for Business | Chatbots, ERP, Automation & OCR | Fabneon','Custom AI Customer Support Chatbots, AI Business Automation, AI-Powered ERP, AI Education Assistants, Cognitive OCR Document Processing, and AI Analytics Dashboards.','AI Customer Support Chatbot Bangladesh, AI Business Automation, AI Powered ERP, AI Document Processing OCR',NULL,NULL,'2026-11-25 16:27:52'),(5,'products','Flagship SaaS & ERP Products (FabPharma, RepairSoft, Centraio) | Fabneon','Explore verified enterprise software products by Fabneon with real customer reviews: FabPharma Pharmacy ERP, RepairSoft Workshop OS, Centraio Campus OS, and MMS.','Best Pharmacy Software in Bangladesh, FabPharma ERP, RepairSoft GKTool, Centraio University ERP',NULL,NULL,'2026-11-25 16:27:52'),(6,'portfolio','Client Portfolio & Real Projects | Fabneon Technologies Limited','Real production systems deployed across Bangladesh and 40+ countries including GKITI (BTEB 23415), iTrust, RepairSoft, and FabPharma.','Fabneon Portfolio, Real Software Projects Bangladesh, GKITI Digital Campus',NULL,NULL,'2026-11-25 16:27:52'),(7,'case-studies','Enterprise Case Studies & Measurable Results | Fabneon Technologies Limited','Architectural deep-dives showing measurable ROI: zero piracy leaks for GKITI, 35% waste cut in FabPharma, +42% checkout conversion at iTrust.','Software Engineering Case Studies, FabPharma Case Study, GKITI DRM Case Study',NULL,NULL,'2026-11-25 16:27:52'),(8,'industries','Industries Served | E-Commerce, Manufacturing, Education & Healthcare | Fabneon','Domain-engineered software and AI solutions for E-Commerce, Manufacturing, Schools & Universities, Healthcare & Pharmacies, SMEs, and Fleet Logistics.','Pharmacy Software Bangladesh, Manufacturing ERP Bangladesh, EdTech Software Bangladesh',NULL,NULL,'2026-11-25 16:27:52'),(9,'blog','Engineering Blog & Industry Benchmarks | Fabneon Technologies Limited','In-depth engineering articles on Rajshahi & Bangladesh software ecosystems, Applied AI in SaaS, Forensic Canvas DRM, and Sub-Second E-Commerce.','Top Software Companies in Rajshahi, Leading Software Companies in Bangladesh, Applied AI Blog',NULL,NULL,'2026-11-25 16:27:52'),(10,'careers','Careers at Fabneon Technologies Limited | Rajshahi & Remote Bangladesh','Join Bangladesh\'s elite engineering team building enterprise ERPs and applied AI systems from Rajshahi or remotely.','Software Engineering Jobs Rajshahi, AI Engineer Jobs Bangladesh, Fabneon Careers',NULL,NULL,'2026-11-25 16:27:52'),(11,'contact','Contact & Instant Project Quotation | Fabneon Technologies Limited','Get an instant quotation or talk directly via WhatsApp (+8801569149839) and phone with Fabneon software architects.','Contact Fabneon, Software Project Quotation Bangladesh, Hire Software Company Rajshahi',NULL,NULL,'2026-11-25 16:27:52');
/*!40000 ALTER TABLE `page_meta` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `partners`
--

DROP TABLE IF EXISTS `partners`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `partners` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `logo_path` varchar(500) NOT NULL,
  `website_url` varchar(500) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `partners`
--

LOCK TABLES `partners` WRITE;
/*!40000 ALTER TABLE `partners` DISABLE KEYS */;
INSERT INTO `partners` VALUES (1,'GK Institute (GKITI)','/assets/images/proj_gkiti.webp',NULL,1,1,'2026-11-26 12:21:42'),(2,'RepairSoft','/assets/images/cs_repairsoft_real.webp',NULL,2,1,'2026-11-26 12:21:42'),(3,'Centraio ERP','/assets/images/cs_centraio_real.webp',NULL,3,1,'2026-11-26 12:21:42'),(4,'iTrust BD','/assets/images/cs_itrust_real.webp',NULL,4,1,'2026-11-26 12:21:42'),(5,'BTEB Certified','/assets/images/cs_gkiti_lab.webp',NULL,5,1,'2026-11-26 12:21:42');
/*!40000 ALTER TABLE `partners` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `portfolio_items`
--

DROP TABLE IF EXISTS `portfolio_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `portfolio_items` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `image_path` varchar(500) DEFAULT NULL,
  `link` varchar(500) DEFAULT '#contact',
  `badge` varchar(100) DEFAULT '',
  `category` varchar(100) DEFAULT 'Enterprise',
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_active_sort` (`is_active`,`sort_order`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `portfolio_items`
--

LOCK TABLES `portfolio_items` WRITE;
/*!40000 ALTER TABLE `portfolio_items` DISABLE KEYS */;
INSERT INTO `portfolio_items` VALUES (1,'Global Knowledge (GKITI) — BTEB Certified EdTech Platform','Enterprise training platform for Bangladesh\'s premier BTEB accredited (Code: 23415) mobile repair institute. Anti-piracy video DRM, instant QR certificates & admissions.','/assets/images/proj_gkiti.webp','https://gkinstitutebd.com','Govt. Accredited Ecosystem','Enterprise',1,1,'2026-11-25 16:27:52'),(2,'RepairSoft (GKTool) — Repair Bench & Workshop OS','Enterprise repair shop operating system for mobile tool inventory, component IC tracking, multi-stage repair tickets, POS, and WhatsApp automation.','/assets/images/cs_repairsoft_real.webp','https://repairsoft.fabneon.com','Live SaaS Product','Enterprise',2,1,'2026-11-25 16:27:52'),(3,'FabPharma — Healthcare & Retail Pharmacy ERP','Smart pharmaceutical management system featuring automated drug expiry alerts, batch tracking, multi-counter POS, and wholesale inventory restocking.','/assets/images/cs_fabpharma_real.webp','#case-studies','Healthcare ERP','Enterprise',3,1,'2026-11-25 16:27:52'),(4,'Centraio Higher Education Campus ERP','High-availability multi-tenant university and college operating system with automated CGPA grading, fee ledgers, and biometric attendance.','/assets/images/cs_centraio_real.webp','#case-studies','Campus Cloud OS','Enterprise',4,1,'2026-11-25 16:27:52'),(5,'High-Speed Retail POS & Inventory Engine','Sub-second Point of Sale system with thermal ESC/POS receipt generation, barcode matrix, and real-time ledger accounting.','/assets/images/proj_pos.webp','#software-development','Retail POS Engine','Enterprise',5,1,'2026-11-25 16:27:52'),(6,'Enterprise Supply Chain & Logistics ERP','Mission-critical resource planning software for global supply chain pipelines, multi-warehouse tracking, and automated procurement.','/assets/images/proj_erp.webp','#software-development','Enterprise Architecture','Enterprise',6,1,'2026-11-25 16:27:52'),(7,'Madrasah Management System (MMS OS)','Purpose-built residential academy ERP featuring 30-Para Quran Hifz progress radar, hostel dining hall quota control, and parent SMS billing.','/assets/images/cs_madrasah_real.webp','#case-studies','Residential ERP','Enterprise',7,1,'2026-11-25 16:27:52'),(8,'Enterprise Lead & Client CRM','Client relationship management tool tailored for tracking enterprise leads, multi-stage conversion pipelines, and sales stages.','/assets/images/proj_crm.webp','#software-development','Enterprise CRM','Enterprise',8,1,'2026-11-25 16:27:52'),(9,'iTrust E-Commerce Platform (Nuxt 3 SSR)','High-conversion consumer storefront with sub-second checkout, automated 64-district thana shipping matrix, and server-side Meta CAPI.','/assets/images/cs_itrust_real.webp','https://itrust.com.bd','Sub-Second E-Commerce','Enterprise',9,1,'2026-11-25 16:27:52'),(10,'Enterprise HRMS & Automated Payroll Suite','Centralized human resources portal for automated payroll ledgers, employee directories, tax deduction, and biometric attendance.','/assets/images/proj_hrms.webp','#software-development','Enterprise HRMS','Enterprise',10,1,'2026-11-25 16:27:52'),(11,'Intelligent Fleet Management & Telemetry System','Nationwide logistics tracking platform featuring live GPS telemetry, delivery route optimization, and vehicle fuel metrics.','/assets/images/proj_fleet.webp','#contact','Logistics Telemetry','Enterprise',11,1,'2026-11-25 16:27:52');
/*!40000 ALTER TABLE `portfolio_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `products` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `slug` varchar(120) NOT NULL,
  `name` varchar(200) NOT NULL,
  `tagline` varchar(255) DEFAULT '',
  `badge` varchar(100) DEFAULT '',
  `category` varchar(100) DEFAULT '',
  `short_description` text DEFAULT NULL,
  `description` longtext DEFAULT NULL,
  `image_path` varchar(500) DEFAULT NULL,
  `live_url` varchar(500) DEFAULT NULL,
  `features` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`features`)),
  `metrics` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`metrics`)),
  `tech_stack` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`tech_stack`)),
  `demo_action` enum('live','case-study','quote') DEFAULT 'quote',
  `seo_title` varchar(255) DEFAULT '',
  `seo_description` text DEFAULT NULL,
  `seo_keywords` text DEFAULT NULL,
  `is_featured` tinyint(1) DEFAULT 1,
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  KEY `idx_slug` (`slug`),
  KEY `idx_active_sort` (`is_active`,`sort_order`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (1,'repairsoft','RepairSoft','Electronics Repair & Workshop Operating System','Live SaaS Product','Cloud Workshop OS','Electronics Repair & Workshop Operating System','The industry-standard operating system engineered specifically for mobile device repair centers, micro-soldering labs, and hardware tool distributors. Features multi-counter POS, SMD IC component inventory, technician commission splits, and automated customer WhatsApp updates.','/assets/images/cs_repairsoft_real.webp','https://repairsoft.fabneon.com','[\"Micro-soldering IC & spare parts inventory tracking down to drawer/shelf level\",\"Multi-stage repair ticketing (Diagnosing, Waiting for Parts, QC, Ready for Pickup)\",\"Automated customer WhatsApp status alerts upon ticket updates and delivery\",\"Technician commission calculations and sub-second retail barcode billing\"]','[{\"label\":\"Tickets Processed\",\"value\":\"15,000+\"},{\"label\":\"Search Latency\",\"value\":\"<25ms\"},{\"label\":\"Workshops Powered\",\"value\":\"100+\"}]',NULL,'live','RepairSoft — Electronics Repair & Workshop Operating System | Fabneon Technologies Limited','The industry-standard operating system engineered specifically for mobile device repair centers, micro-soldering labs, and hardware tool distributors. Features multi-counter POS, SMD IC component inventory, technician commission splits, and automated customer WhatsApp updates. Verified customer reviews, measurable ROI, and live demonstration by Fabneon Technologies Limited.','RepairSoft, Cloud Workshop OS, Fabneon Software Product',1,1,1,'2026-11-25 16:27:52','2026-11-26 15:29:13'),(2,'fabpharma','FabPharma Healthcare ERP','Predictive Pharmaceutical & Retail POS System','Healthcare OS','Enterprise Healthcare ERP','Predictive Pharmaceutical & Retail POS System','A mission-critical pharmacy operating system engineered to eliminate medicine expiry waste. Incorporates automated 90/60/30-day proactive batch alerts, sub-second generic drug substitution, wholesale supplier purchase orders, and multi-till retail POS.','/assets/images/cs_fabpharma_real.webp',NULL,'[\"Proactive drug expiry radar eliminating shelf waste and stock losses\",\"Sub-second generic medicine substitution search during customer billing\",\"Multi-counter retail POS with thermal receipt and barcode scanner support\",\"Wholesale distributor PO automation with batch-level profit tracking\"]','[{\"label\":\"Medicine Waste Cut\",\"value\":\"35%\"},{\"label\":\"Drug SKUs Managed\",\"value\":\"100,000+\"},{\"label\":\"POS Checkout Time\",\"value\":\"<1.2s\"}]',NULL,'case-study','FabPharma — Best Pharmacy & Healthcare ERP Software in Bangladesh | Fabneon','A mission-critical pharmacy operating system engineered to eliminate medicine expiry waste. Incorporates automated 90/60/30-day proactive batch alerts, sub-second generic drug substitution, wholesale supplier purchase orders, and multi-till retail POS. Verified customer reviews, measurable ROI, and live demonstration by Fabneon Technologies Limited.','Best Pharmacy Software in Bangladesh, Pharmacy Management Software Rajshahi, FabPharma ERP, Medicine Expiry Alert Software, Medical Store POS Bangladesh',1,2,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(3,'centraio','Centraio Campus Cloud OS','Higher Education & Multi-Tenant University ERP','Campus Operating System','EdTech Enterprise','Higher Education & Multi-Tenant University ERP','A scalable cloud campus management system architected for universities, technical polytechnics, and colleges. Features automated CGPA calculation, biometric student/faculty attendance, semester tuition fee ledgers, and tamper-proof QR transcript verification.','/assets/images/cs_centraio_real.webp',NULL,'[\"Automated semester CGPA grading and academic transcript generation\",\"Instant QR-code credential verification preventing counterfeit certificates\",\"Multi-gateway tuition payment integration (bKash, Nagad, Cards) with automated ledgers\",\"Biometric campus access control and parent SMS notification integration\"]','[{\"label\":\"Enrolled Students\",\"value\":\"12,000+\"},{\"label\":\"Verification Uptime\",\"value\":\"99.99%\"},{\"label\":\"Fee Leakage\",\"value\":\"0%\"}]',NULL,'case-study','Centraio Campus Cloud OS — Higher Education & Multi-Tenant University ERP | Fabneon Technologies Limited','A scalable cloud campus management system architected for universities, technical polytechnics, and colleges. Features automated CGPA calculation, biometric student/faculty attendance, semester tuition fee ledgers, and tamper-proof QR transcript verification. Verified customer reviews, measurable ROI, and live demonstration by Fabneon Technologies Limited.','Centraio Campus Cloud OS, EdTech Enterprise, Fabneon Software Product',1,3,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(4,'mms-os','MMS Residential Academy ERP','Residential Islamic Academy & Hostel Management System','Institutional ERP','Academic & Residential OS','Residential Islamic Academy & Hostel Management System','Purpose-built enterprise system for residential religious academies. Features a unique 30-Para Quran Hifz milestone progress tracker, hostel dining hall dietary quota management, biometric gate logs, and automated monthly fee reminders via SMS.','/assets/images/cs_madrasah_real.webp',NULL,'[\"Individual 30-Para Hifz daily revision and memorization progress tracking\",\"Hostel residential dining management with automated meal inventory control\",\"Parent portal with automated SMS grade cards and fee payment alerts\",\"Complete institutional accounting with donation/zakat tracking ledgers\"]','[{\"label\":\"Students Tracked\",\"value\":\"3,500+\"},{\"label\":\"Dietary Waste Reduced\",\"value\":\"28%\"},{\"label\":\"Billing Automation\",\"value\":\"100%\"}]',NULL,'case-study','MMS Residential Academy ERP — Residential Islamic Academy & Hostel Management System | Fabneon Technologies Limited','Purpose-built enterprise system for residential religious academies. Features a unique 30-Para Quran Hifz milestone progress tracker, hostel dining hall dietary quota management, biometric gate logs, and automated monthly fee reminders via SMS. Verified customer reviews, measurable ROI, and live demonstration by Fabneon Technologies Limited.','MMS Residential Academy ERP, Academic & Residential OS, Fabneon Software Product',1,4,1,'2026-11-25 16:27:52','2026-11-25 16:27:52');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `proposals`
--

DROP TABLE IF EXISTS `proposals`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `proposals` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `slug` varchar(100) NOT NULL,
  `title` varchar(255) NOT NULL,
  `client_name` varchar(150) NOT NULL,
  `client_email` varchar(255) NOT NULL,
  `client_phone` varchar(30) DEFAULT NULL,
  `company` varchar(200) DEFAULT NULL,
  `summary` text DEFAULT NULL,
  `scope_items` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`scope_items`)),
  `total_amount` decimal(12,2) DEFAULT 0.00,
  `currency` varchar(10) DEFAULT 'BDT',
  `status` enum('draft','sent','viewed','accepted','paid','cancelled') DEFAULT 'draft',
  `valid_until` date DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  KEY `idx_slug` (`slug`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `proposals`
--

LOCK TABLES `proposals` WRITE;
/*!40000 ALTER TABLE `proposals` DISABLE KEYS */;
/*!40000 ALTER TABLE `proposals` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `role_permissions`
--

DROP TABLE IF EXISTS `role_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `role_permissions` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `role_id` int(11) NOT NULL,
  `permission_key` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_role_perm` (`role_id`,`permission_key`),
  CONSTRAINT `role_permissions_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=166 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role_permissions`
--

LOCK TABLES `role_permissions` WRITE;
/*!40000 ALTER TABLE `role_permissions` DISABLE KEYS */;
INSERT INTO `role_permissions` VALUES (43,1,'activity.read'),(5,1,'blog.create'),(7,1,'blog.delete'),(6,1,'blog.edit'),(4,1,'blog.read'),(29,1,'careers.create'),(31,1,'careers.delete'),(30,1,'careers.edit'),(28,1,'careers.read'),(9,1,'case_studies.create'),(11,1,'case_studies.delete'),(10,1,'case_studies.edit'),(8,1,'case_studies.read'),(3,1,'content.edit'),(2,1,'content.read'),(1,1,'dashboard.read'),(33,1,'inquiries.edit'),(32,1,'inquiries.read'),(13,1,'products.create'),(15,1,'products.delete'),(14,1,'products.edit'),(12,1,'products.read'),(35,1,'proposals.create'),(36,1,'proposals.edit'),(34,1,'proposals.read'),(42,1,'roles.edit'),(41,1,'roles.read'),(21,1,'services.create'),(23,1,'services.delete'),(22,1,'services.edit'),(20,1,'services.read'),(38,1,'settings.edit'),(37,1,'settings.read'),(25,1,'team.create'),(27,1,'team.delete'),(26,1,'team.edit'),(24,1,'team.read'),(17,1,'testimonials.create'),(19,1,'testimonials.delete'),(18,1,'testimonials.edit'),(16,1,'testimonials.read'),(40,1,'users.edit'),(39,1,'users.read'),(48,2,'blog.create'),(49,2,'blog.edit'),(47,2,'blog.read'),(51,2,'case_studies.create'),(52,2,'case_studies.edit'),(50,2,'case_studies.read'),(46,2,'content.edit'),(45,2,'content.read'),(44,2,'dashboard.read'),(54,2,'testimonials.create'),(55,2,'testimonials.edit'),(53,2,'testimonials.read');
/*!40000 ALTER TABLE `role_permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `roles` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `description` varchar(255) DEFAULT '',
  `is_system` tinyint(1) DEFAULT 0,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,'Super Admin','Full unrestricted system & CMS administrator',1,'2026-11-25 16:27:51'),(2,'Content Editor','Manages blogs, case studies, products, reviews, and SEO',0,'2026-11-25 16:27:52');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `services`
--

DROP TABLE IF EXISTS `services`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `services` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `slug` varchar(120) NOT NULL,
  `title` varchar(200) NOT NULL,
  `badge` varchar(100) DEFAULT '',
  `category` enum('software','ai-solution','industry') NOT NULL,
  `target_audience` varchar(200) DEFAULT '',
  `summary` text DEFAULT NULL,
  `description` longtext DEFAULT NULL,
  `icon` varchar(100) DEFAULT 'code',
  `color` varchar(50) DEFAULT 'var(--brand-teal)',
  `image_path` varchar(500) DEFAULT NULL,
  `capabilities` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`capabilities`)),
  `ai_capabilities` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`ai_capabilities`)),
  `metrics` varchar(500) DEFAULT '',
  `real_world_project` varchar(500) DEFAULT '',
  `tech_stack` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`tech_stack`)),
  `simulator_demo` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`simulator_demo`)),
  `is_featured` tinyint(1) DEFAULT 1,
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  KEY `idx_category` (`category`),
  KEY `idx_active_sort` (`is_active`,`sort_order`)
) ENGINE=InnoDB AUTO_INCREMENT=55 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `services`
--

LOCK TABLES `services` WRITE;
/*!40000 ALTER TABLE `services` DISABLE KEYS */;
INSERT INTO `services` VALUES (1,'custom-enterprise-software','Custom Enterprise Software','Mission-Critical Architecture','software','','Tailored enterprise software designed for high-throughput transactional environments with sub-second query latency.','Tailored enterprise software designed for high-throughput transactional environments. Engineered with modular clean architecture, domain-driven design, and sub-second query latency.','code','var(--brand-teal)',NULL,'[\"Sub-second SQL & Redis Ledgers\",\"High-Concurrency Event Queues\",\"Custom Business Logic Automation\",\"Strict Role-Based Access Control (RBAC)\"]',NULL,'','',NULL,NULL,1,1,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(2,'cloud-saas-microservices','Cloud SaaS & Microservices','Multi-Tenant Scale','software','','Scalable multi-tenant cloud platforms engineered to serve thousands of concurrent businesses.','Scalable multi-tenant cloud platforms engineered to serve thousands of concurrent businesses. Zero-downtime deployment pipelines with automated horizontal autoscaling.','code','var(--brand-purple)',NULL,'[\"Multi-Tenant Data Isolation\",\"Docker & Kubernetes Orchestration\",\"Automated Daily Backups & Disaster Recovery\",\"Subscription Billing & Usage Metering\"]',NULL,'','',NULL,NULL,1,2,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(3,'ai-integrated-erp','AI-Integrated ERP Systems','Intelligent Operations','software','','End-to-end Enterprise Resource Planning systems connecting inventories, accounting, POs, and AI analytics.','End-to-end Enterprise Resource Planning systems connecting multi-branch inventories, double-entry financial accounting, supplier purchase orders, and predictive AI analytics.','code','var(--brand-gold)',NULL,'[\"Real-Time Double-Entry Ledgers\",\"Multi-Warehouse FIFO/LIFO Tracking\",\"Automated WhatsApp & SMS Alerts\",\"Predictive Stockout Forecasting\"]',NULL,'','',NULL,NULL,1,3,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(4,'high-speed-pos-hardware-os','High-Speed Retail POS & Hardware OS','Sub-Second Billing','software','','Point of sale software built for high-stress retail counters with offline sync and ESC/POS receipt printing.','Point of sale software built for high-stress retail counters. Offline-first synchronization with instant thermal ESC/POS receipt generation and barcode hardware integration.','code','var(--brand-teal)',NULL,'[\"Sub-second Barcode & SKU Lookup\",\"Thermal Receipt Printing (ESC/POS)\",\"Offline-First Local Caching\",\"Automated Daily Cashier Drawer Balance\"]',NULL,'','',NULL,NULL,1,4,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(5,'cross-platform-mobile-apps','Cross-Platform Mobile Applications','iOS & Android Native','software','','Fluid 60fps native and Flutter mobile applications engineered for enterprise workflows and telemetry.','Fluid 60fps native and Flutter mobile applications engineered for enterprise workflows. Features real-time GPS telemetry, push notifications, and offline caching.','code','var(--brand-purple)',NULL,'[\"Flutter Cross-Platform Architecture\",\"Live Geolocation & Fleet Telemetry\",\"Forensic Watermark Video DRM\",\"Biometric Fingerprint & Face Auth\"]',NULL,'','',NULL,NULL,1,5,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(6,'api-ecosystems-security-audits','API Ecosystems & Security Audits','Enterprise Security','software','','High-security REST & GraphQL gateways with bKash/Nagad/Stripe integrations and zero-trust hardening.','High-security REST and GraphQL API gateways with granular rate limiting, OAuth2/JWT security tokens, bank-grade encryption, and automated vulnerability audits.','code','var(--brand-gold)',NULL,'[\"Payment Gateway Integrations (bKash/Nagad/SSL)\",\"Zero-Trust API Gateway Architecture\",\"Automated Penetration & Stress Testing\",\"GDPR & ISO Standard Security Audits\"]',NULL,'','',NULL,NULL,1,6,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(7,'customer-support-chatbot','AI Customer Support Chatbot','Conversational Commerce','ai-solution','E-commerce and businesses','Sub-second multi-lingual conversational AI that resolves customer inquiries, tracks orders, and drives checkouts 24/7.','Empower your digital storefront and online business with intelligent customer support agents capable of natural Bangla and English conversation, live database order lookup, and seamless human agent handoffs.','code','var(--brand-teal)',NULL,'[\"Autonomous order tracking, return requests, and catalog search via live database integration\",\"Fluent code-switching between Bengali and English with personalized, brand-aligned empathy\",\"Omnichannel deployment across WhatsApp Business API, Facebook Messenger, and web widgets\",\"Automated escalation to human support agents with full conversation context and sentiment analysis\"]',NULL,'85% instant ticket resolution • <800ms response latency • 60% customer support overhead cut','Integrated into iTrust E-Commerce (itrust.com.bd) and high-throughput retail stores across Bangladesh.','[\"Python\",\"FastAPI\",\"LangChain\",\"OpenAI / Gemini API\",\"Redis Vector Cache\",\"PostgreSQL\"]','{\"badge\":\"Live Chatbot Simulator\",\"headline\":\"Instant Order & Inventory Resolution\",\"samplePrompt\":\"Where is my order #FB-90214? Can I change my delivery address to Rajshahi?\",\"sampleResponse\":\"I located Order #FB-90214 (FabPharma POS Terminal). It is currently in transit with SteedFast Logistics. Yes, I have updated your delivery destination to Rajshahi Hub and alerted the courier dispatch team.\",\"metricLabel\":\"Resolution Speed\",\"metricValue\":\"0.64s\"}',1,1,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(8,'business-automation','AI Business Automation','Autonomous Workflows','ai-solution','SMEs and enterprises','Autonomous multi-step agent workflows that eliminate manual back-office tasks, email triage, and reconciliation.','Transform manual corporate bottlenecks into self-driving business pipelines. Our multi-agent orchestrations parse unformatted incoming emails, synchronize vendor invoices, update accounting ledgers, and trigger automated alerts without human fatigue.','code','var(--brand-teal)',NULL,'[\"End-to-end invoice reconciliation with automated 3-way matching against purchase orders\",\"Automated customer and vendor messaging via WhatsApp, SMS, and transactional email\",\"Cross-system RPA connecting legacy spreadsheets, cloud accounting, and warehouse inventories\",\"Scheduled executive intelligence digests delivered automatically to Slack or WhatsApp\"]',NULL,'70% reduction in manual data entry • 12+ employee hours saved weekly • 100% audit accuracy','Automates technician commission splits and SMS notifications across hundreds of workshops in RepairSoft.','[\"Python\",\"Celery\",\"RabbitMQ\",\"PostgreSQL\",\"Docker\",\"WhatsApp Cloud API\"]','{\"badge\":\"Workflow Orchestrator\",\"headline\":\"3-Way Invoice Matching & Ledger Sync\",\"samplePrompt\":\"Incoming Vendor PDF Invoice received: \\\"TechSource BD — 50x Thermal Barcode Scanners — BDT 145,000\\\"\",\"sampleResponse\":\"Matched against Purchase Order #PO-8812. Serial numbers verified in inventory buffer. Accounting ledger entry created in PostgreSQL. Automated payment voucher dispatched to Accounts Payable.\",\"metricLabel\":\"Time Saved per Doc\",\"metricValue\":\"18 mins\"}',1,2,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(9,'ai-powered-erp','AI-Powered ERP','Predictive Operations','ai-solution','Manufacturing and businesses','Predictive resource planning and smart factory software that forecasts demand, prevents stockouts, and optimizes lines.','Upgrade traditional static ERP software with predictive machine learning intelligence. Automatically calculate raw material requirements, anticipate machinery wear-and-tear, track unit COGS dynamically, and balance multi-branch inventory.','code','var(--brand-teal)',NULL,'[\"Seasonal demand forecasting algorithms preventing costly stockouts and dead capital\",\"Automated raw material purchase triggers synchronized with supplier lead-time variations\",\"Production line bottleneck detection and preventative machinery maintenance scheduling\",\"Sub-second multi-location inventory ledger with batch/expiry tracking (FIFO / LIFO)\"]',NULL,'32% reduction in holding costs • 99.4% stockout prevention • 24% boost in production throughput','Architected for FabPharma Healthcare & Wholesale Drug ERP and industrial manufacturing pipelines.','[\"Vue 3\",\"FastAPI\",\"PyTorch\",\"PostgreSQL\",\"TimescaleDB\",\"Redis\"]','{\"badge\":\"Predictive Operations Radar\",\"headline\":\"Autonomous Demand Forecasting\",\"samplePrompt\":\"Forecast raw packaging material required for Batch #502 based on Q4 seasonal sales velocity.\",\"sampleResponse\":\"Analysis of 3-year historical velocity indicates a 42% surge for December. Recommended order: 12,000 sterile blister packs by Nov 30 to avert stockouts. Supplier RFQ generated automatically.\",\"metricLabel\":\"Forecast Accuracy\",\"metricValue\":\"96.8%\"}',1,3,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(10,'ai-education-assistant','AI Education Assistant','Academic Copilot','ai-solution','Schools and universities','Intelligent 24/7 student tutoring, adaptive quiz generation, and administrative copilot for modern campuses.','Empower educators and engage students with custom-trained campus AI copilots. Deliver 24/7 personalized homework tutoring, automated exam paper generation aligned to syllabus rubrics, and instant answers to student admissions inquiries.','code','var(--brand-teal)',NULL,'[\"24/7 syllabus-grounded student tutor explaining complex STEM, medical, and technical concepts\",\"Automated formative assessment generation with difficulty grading and automated rubrics\",\"Campus admission and administrative Q&A bot answering tuition, schedule, and exam queries\",\"Academic risk radar flagging students requiring early pedagogical intervention\"]',NULL,'4.5x faster grading turnaround • 94% student satisfaction score • 100% automated admissions Q&A','Engineered for Global Knowledge Institute (GKITI - BTEB Code 23415) and Centraio Campus OS.','[\"Next.js\",\"Python\",\"LangChain\",\"ChromaDB\",\"PostgreSQL\",\"Tailwind CSS\"]','{\"badge\":\"Institutional Copilot\",\"headline\":\"Syllabus-Grounded Student Assistant\",\"samplePrompt\":\"Explain how capacitive touch digitization works in modern OLED panels with a practical diagram step.\",\"sampleResponse\":\"In an OLED display, the indium tin oxide (ITO) matrix creates an electrostatic grid. When a conductive finger touches the surface, it distorts the local capacitance, which the touch controller IC converts to X/Y coordinates.\",\"metricLabel\":\"Student Engagement\",\"metricValue\":\"+68%\"}',1,4,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(11,'ai-document-processing','AI Document Processing','Cognitive OCR','ai-solution','Offices and institutions','High-accuracy OCR and LLM intelligence extracting structured data from scanned invoices, NID cards, and paper files.','Eliminate physical paperwork bottlenecks with cognitive document extraction. Our models ingest scanned PDFs, physical receipts, trade licenses, national identity cards, and legal contracts, outputting clean, validated JSON directly into your database.','code','var(--brand-teal)',NULL,'[\"Multilingual OCR tuned for printed and handwritten Bengali and English paperwork\",\"Automated field validation (dates, tax IDs, invoice totals, NID numbers) with regex parity\",\"Contract and agreement summarization flagging key liabilities, renewal dates, and clauses\",\"Bank statement parser converting multi-page PDFs directly into double-entry accounting ledgers\"]',NULL,'10x faster document ingestion • 99.8% extraction accuracy • 0 paper audit bottlenecks','Deploys across corporate institutions and verification workflows for student identity and merchant onboarding.','[\"Python\",\"Tesseract OCR\",\"OpenCV\",\"PyTorch\",\"FastAPI\",\"PostgreSQL\"]','{\"badge\":\"Cognitive Document Parser\",\"headline\":\"Instant Invoice & NID Digitization\",\"samplePrompt\":\"Ingest scanned Trade License PDF #TL-Rajshahi-2024-991 and extract business metadata.\",\"sampleResponse\":\"Extracted: Entity Name: \\\"Fabneon Technologies Limited\\\" | Trade License: #2024-991-RD | Issuing Authority: Rajshahi City Corporation | Expiry: June 2027 | Status: Verified Active.\",\"metricLabel\":\"Extraction Speed\",\"metricValue\":\"0.42s\"}',1,5,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(12,'ai-analytics-dashboard','AI Analytics Dashboard','Executive Intelligence','ai-solution','Business owners','Transform raw multi-branch database metrics into plain-English executive insights and predictive cash flow charts.','Stop digging through complex spreadsheets. Ask your business intelligence dashboard questions in plain English or Bengali and receive instant, visualized revenue breakdowns, customer churn indicators, and profit margin optimizations.','code','var(--brand-teal)',NULL,'[\"Natural language business querying (\\\"Show top margin products in Rajshahi this quarter\\\")\",\"Predictive cash flow modeling and automated anomaly detection flagging revenue drops\",\"Multi-branch performance benchmarking highlighting top sales channels and slow-moving SKUs\",\"One-click automated executive PDF briefings ready for board and investor presentations\"]',NULL,'Sub-second natural language query response • 3x faster strategic decision-making • 100% unified visibility','Powers live executive telemetry in FabPharma ERP and Enterprise Supply Chain suites.','[\"Vue 3\",\"Python\",\"Pandas\",\"Plotly\",\"PostgreSQL\",\"ClickHouse / TimescaleDB\"]','{\"badge\":\"Natural Language BI\",\"headline\":\"Instant Executive Data Queries\",\"samplePrompt\":\"What was our gross profit margin in Rajshahi vs Dhaka this quarter, and why did inventory drop?\",\"sampleResponse\":\"Rajshahi posted a 28.4% gross margin (up 4.2% QoQ) driven by FabPharma ERP rollouts. Inventory drop in Dhaka was due to delayed raw component shipments, now resolved via alternate supplier routing.\",\"metricLabel\":\"Query Response\",\"metricValue\":\"0.28s\"}',1,6,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(13,'industry-ecommerce','E-Commerce & Retail','Industry Vertical','industry','','High-conversion digital storefronts, sub-second checkout pipelines, 64-district delivery matrix, and 24/7 AI customer service bots.','High-conversion digital storefronts, sub-second checkout pipelines, 64-district delivery matrix, and 24/7 AI customer service bots.','shopping-cart','var(--brand-teal)',NULL,'[\"Nuxt 3 SSR Storefronts\",\"Sub-second Checkout\",\"Thermal POS\",\"Courier API Integration\"]','[\"Conversational Support Chatbot\",\"AI Catalog Search\",\"Automated Returns & Ticketing\",\"Dynamic Pricing\"]','85% automated support resolution, 3.2x higher conversion rate, sub-second query latency','iTrust E-Commerce & Retail POS',NULL,NULL,1,1,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(14,'industry-manufacturing','Manufacturing & Supply Chain','Industry Vertical','industry','','Predictive production planning, automated raw material replenishment, machine maintenance radar, and multi-warehouse tracking.','Predictive production planning, automated raw material replenishment, machine maintenance radar, and multi-warehouse tracking.','factory','var(--brand-teal)',NULL,'[\"Multi-Warehouse Inventory\",\"Batch Traceability (FIFO/LIFO)\",\"Production Line Scheduling\",\"Supplier Portals\"]','[\"Predictive Demand Forecasting\",\"Maintenance Anomaly Radar\",\"Bottleneck Detection\",\"Dynamic COGS Tracking\"]','32% lower inventory holding costs, 99.4% stockout prevention, 24% boost in throughput','Enterprise Supply Chain & FabPharma ERP',NULL,NULL,1,2,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(15,'industry-education','Schools & Universities','Industry Vertical','industry','','Accredited digital campus ecosystems, forensic DRM video streaming, biometric attendance, and 24/7 AI tutoring assistants.','Accredited digital campus ecosystems, forensic DRM video streaming, biometric attendance, and 24/7 AI tutoring assistants.','graduation-cap','var(--brand-teal)',NULL,'[\"Student Information System\",\"BTEB Certified Portals\",\"Instant QR Verification\",\"Video DRM Anti-Piracy\"]','[\"24/7 AI Student Tutor\",\"Automated Exam Rubrics\",\"Campus Admissions Copilot\",\"Student Retention Radar\"]','100% piracy elimination, 4.5x faster grading turnaround, 94% student satisfaction','Global Knowledge Institute (GKITI) & Centraio ERP',NULL,NULL,1,3,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(16,'industry-healthcare','Healthcare & Pharmaceuticals','Industry Vertical','industry','','Proactive batch expiry tracking, sub-second generic drug substitution, hospital POS, and regulatory compliance pipelines.','Proactive batch expiry tracking, sub-second generic drug substitution, hospital POS, and regulatory compliance pipelines.','activity','var(--brand-teal)',NULL,'[\"Multi-Counter Pharmacy POS\",\"Wholesale Purchase Orders\",\"Sub-second Generic Search\",\"Prescription Intake\"]','[\"90/60/30-Day Expiry Radar\",\"Prescription OCR Parser\",\"Automated Supplier Reordering\",\"Inventory Anomaly Alerts\"]','35% reduction in expired drug losses, 100,000+ SKUs managed with <1.2s billing speed','FabPharma Healthcare ERP',NULL,NULL,1,4,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(17,'industry-smes','SMEs & Corporate Offices','Industry Vertical','industry','','Automated invoice processing, intelligent workflow automation, double-entry accounting ledgers, and employee HRMS suites.','Automated invoice processing, intelligent workflow automation, double-entry accounting ledgers, and employee HRMS suites.','briefcase','var(--brand-teal)',NULL,'[\"Cloud Double-Entry Accounting\",\"Employee Payroll & Attendance\",\"Client Relationship CRM\",\"Document Vaults\"]','[\"3-Way Invoice Reconciliation\",\"AI Document OCR Extraction\",\"Email Triage & Automation\",\"Executive Analytics Dashboards\"]','70% reduction in back-office labor, 12+ employee hours saved weekly, zero billing errors','RepairSoft OS & Enterprise HRMS',NULL,NULL,1,5,1,'2026-11-25 16:27:52','2026-11-25 16:27:52'),(18,'industry-logistics','Logistics & Fleet Operations','Industry Vertical','industry','','Live GPS vehicle telemetry, automated dispatch routing, fuel consumption analytics, and nationwide shipping tracking.','Live GPS vehicle telemetry, automated dispatch routing, fuel consumption analytics, and nationwide shipping tracking.','truck','var(--brand-teal)',NULL,'[\"Real-Time GPS Telemetry\",\"Multi-Vehicle Fleet Dispatch\",\"Driver Commission Ledger\",\"Maintenance Scheduling\"]','[\"Route Optimization Algorithms\",\"Fuel Theft & Idling Radar\",\"Predictive Tire/Engine Wear\",\"Delivery ETA Forecasting\"]','18% fleet fuel cost reduction, 99.8% on-time delivery rate, complete GPS audit trail','Intelligent Fleet Telemetry System',NULL,NULL,1,6,1,'2026-11-25 16:27:52','2026-11-25 16:27:52');
/*!40000 ALTER TABLE `services` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `settings`
--

DROP TABLE IF EXISTS `settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `settings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `setting_key` varchar(100) NOT NULL,
  `setting_value` text DEFAULT NULL,
  `group_name` varchar(50) DEFAULT 'general',
  PRIMARY KEY (`id`),
  UNIQUE KEY `setting_key` (`setting_key`),
  KEY `idx_group` (`group_name`)
) ENGINE=InnoDB AUTO_INCREMENT=52 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `settings`
--

LOCK TABLES `settings` WRITE;
/*!40000 ALTER TABLE `settings` DISABLE KEYS */;
INSERT INTO `settings` VALUES (1,'site_name','Fabneon Technologies Limited','general'),(2,'brand_tagline','Empowering Businesses Through Intelligent Software and AI Innovation','general'),(3,'contact_email','contact@fabneon.com','contact'),(4,'careers_email','careers@fabneon.com','contact'),(5,'admin_notification_email','contact@fabneon.com','contact'),(6,'contact_phone','+8801569-149839','contact'),(7,'whatsapp_number','8801569149839','contact'),(8,'address','Rajshahi, Bangladesh','contact'),(9,'office_hours','Saturday – Thursday: 9:00 AM – 7:00 PM (GMT+6)','contact'),(10,'founding_year','2024','general'),(11,'founder_name','Mahfuz Ahmad','general'),(12,'linkedin_url','https://www.linkedin.com/company/144157565/','social'),(13,'github_url','https://github.com/Fabneon-Technologies-Limited','social'),(14,'twitter_url','https://twitter.com/fabneon','social'),(15,'seo_title','Fabneon Technologies Limited | Custom Software & AI Company in Rajshahi & Bangladesh','seo'),(16,'seo_description','Empowering Businesses Through Intelligent Software and AI Innovation. Fabneon Technologies Limited builds custom enterprise software, bespoke web & mobile applications, tailored ERPs, and applied AI platforms alongside proprietary SaaS products (FabPharma, RepairSoft) in Bangladesh.','seo'),(17,'seo_keywords','Custom Software Development Company Bangladesh, Best Software Company in Rajshahi, Bespoke Enterprise Software BD, Best Pharmacy Software in Bangladesh, FabPharma, RepairSoft, Centraio ERP, AI Customer Support Chatbot, AI Business Automation, Fabneon Technologies Limited','seo');
/*!40000 ALTER TABLE `settings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `site_content`
--

DROP TABLE IF EXISTS `site_content`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `site_content` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `page_key` varchar(50) NOT NULL,
  `content` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`content`)),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `updated_by` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `page_key` (`page_key`),
  KEY `updated_by` (`updated_by`),
  KEY `idx_page_key` (`page_key`),
  CONSTRAINT `site_content_ibfk_1` FOREIGN KEY (`updated_by`) REFERENCES `admins` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `site_content`
--

LOCK TABLES `site_content` WRITE;
/*!40000 ALTER TABLE `site_content` DISABLE KEYS */;
INSERT INTO `site_content` VALUES (1,'landing','{\"hero\":{\"badge\":\"Enterprise Systems • Cloud SaaS • Applied AI Solutions\",\"title\":\"Premier Software & AI Company in <span class=\\\"text-gradient\\\">Rajshahi & Bangladesh</span>\",\"subtitle\":\"Empowering Businesses Through Intelligent Software and AI Innovation. We architect mission-critical enterprise ERPs, cloud SaaS platforms (RepairSoft, FabPharma), and applied AI systems delivering sub-second performance for industry leaders.\",\"primaryCtaText\":\"Explore AI Solutions\",\"primaryCtaLink\":\"/ai-solutions\",\"secondaryCtaText\":\"Get Instant Quotation\",\"secondaryCtaLink\":\"/contact\",\"cards\":[{\"image\":\"/assets/images/card_scalable.webp\",\"badge\":\"Enterprise Systems\",\"title\":\"Built to Scale\",\"description\":\"Resilient cloud architectures engineered for sub-second speed across Bangladesh and 40+ countries.\"},{\"image\":\"/assets/images/proj_gkiti.webp\",\"badge\":\"EdTech & DRM\",\"title\":\"Digital Campus OS\",\"description\":\"Powering Global Knowledge (GKITI — BTEB Code 23415) with anti-piracy canvas DRM and instant QR verification.\"},{\"image\":\"/assets/images/cs_fabpharma_real.webp\",\"badge\":\"Healthcare ERP\",\"title\":\"FabPharma AI POS\",\"description\":\"Proactive 90/60/30-day expiry radar, sub-second generic substitution, and zero medicine waste.\"}]},\"about\":{\"badge\":\"About Fabneon Technologies Limited\",\"title\":\"Empowering Businesses Through <span class=\\\"text-gradient\\\">Intelligent Software & AI</span>\",\"lead\":\"Founded in 2024 and headquartered in Rajshahi, Bangladesh, Fabneon Technologies Limited was established under the leadership of Mahfuz Ahmad (Founder & Lead Engineer) to bridge Silicon Valley engineering standards with real-world commercial impact.\",\"body\":\"We architect sovereign software systems that manage millions in daily commerce, protect intellectual property with forensic video DRM for government-accredited academies (BTEB Code 23415), and eliminate pharmaceutical waste through proactive AI batch radars.\",\"stats\":[{\"value\":\"2024\",\"label\":\"Founding Year\"},{\"value\":\"Rajshahi\",\"label\":\"Engineering Hub\"},{\"value\":\"40+\",\"label\":\"Global Reach\"}]},\"impactStats\":[{\"value\":150,\"suffix\":\"+\",\"label\":\"Enterprise Systems Delivered\"},{\"value\":40,\"suffix\":\"+\",\"label\":\"Countries Supported\"},{\"value\":99.98,\"suffix\":\"%\",\"label\":\"Guaranteed System Uptime\"},{\"value\":25,\"suffix\":\"M+\",\"label\":\"Lines of Secure Code\"}],\"processSteps\":[{\"number\":\"01\",\"title\":\"Discovery & Strategic Architecture\",\"description\":\"We deeply analyze your business workflows, transaction bottlenecks, security needs, and AI automation opportunities.\"},{\"number\":\"02\",\"title\":\"UI/UX & Interactive Prototyping\",\"description\":\"Our design team constructs high-fidelity wireframes, ergonomic design systems, and rapid interactive mockups.\"},{\"number\":\"03\",\"title\":\"High-Performance Engineering\",\"description\":\"We build clean, modular architectures using modern frameworks, sub-second databases, and production-grade LLM pipelines.\"},{\"number\":\"04\",\"title\":\"Rigorous Security & QA Verification\",\"description\":\"Automated unit suites, stress testing, edge case penetration analysis, and load verification ensure zero-failure uptime.\"},{\"number\":\"05\",\"title\":\"Zero-Downtime Cloud Deployment\",\"description\":\"Automated CI/CD pipelines, SSL provisioning, containerized cluster orchestration, and automated database backups.\"},{\"number\":\"06\",\"title\":\"Proactive SLA & Continuous Evolution\",\"description\":\"24/7 telemetry monitoring, automated security patch cycles, database tuning, and continuous AI model optimization.\"}]}','2026-11-25 16:27:52',NULL),(2,'legal','{\"privacy_title\":\"Privacy Policy — Fabneon Technologies Limited\",\"privacy_body\":\"<p>Fabneon Technologies Limited is committed to strict enterprise data confidentiality, zero third-party data resale, encrypted PostgreSQL/MySQL storage, and GDPR-aligned security controls.</p><p>Inquiries submitted via our contact and quotation endpoints are used strictly to prepare technical proposals and respond to your consultation requests.</p>\",\"terms_title\":\"Terms & Conditions — Fabneon Technologies Limited\",\"terms_body\":\"<p>All custom software engineering, SaaS subscriptions (RepairSoft, FabPharma, Centraio), and applied AI deployments are governed by written Service Level Agreements (SLAs) and Master Services Agreements with Fabneon Technologies Limited.</p>\"}','2026-11-25 16:27:52',NULL);
/*!40000 ALTER TABLE `site_content` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `subscribers`
--

DROP TABLE IF EXISTS `subscribers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `subscribers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `status` enum('active','unsubscribed') DEFAULT 'active',
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subscribers`
--

LOCK TABLES `subscribers` WRITE;
/*!40000 ALTER TABLE `subscribers` DISABLE KEYS */;
/*!40000 ALTER TABLE `subscribers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `team_members`
--

DROP TABLE IF EXISTS `team_members`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `team_members` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `role` varchar(150) NOT NULL,
  `bio` text DEFAULT NULL,
  `image_path` varchar(500) DEFAULT NULL,
  `color_class` varchar(100) DEFAULT 'text-[var(--brand-teal)]',
  `shadow_class` varchar(100) DEFAULT 'hover:shadow-[var(--glow-teal)]',
  `object_position` varchar(50) DEFAULT '50% 25%',
  `linkedin_url` varchar(500) DEFAULT NULL,
  `github_url` varchar(500) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_active_sort` (`is_active`,`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `team_members`
--

LOCK TABLES `team_members` WRITE;
/*!40000 ALTER TABLE `team_members` DISABLE KEYS */;
/*!40000 ALTER TABLE `team_members` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `testimonials`
--

DROP TABLE IF EXISTS `testimonials`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `testimonials` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `product_id` int(11) DEFAULT NULL,
  `client_name` varchar(150) NOT NULL,
  `client_designation` varchar(200) DEFAULT '',
  `company_name` varchar(200) DEFAULT '',
  `location` varchar(150) DEFAULT 'Bangladesh',
  `client_photo` varchar(500) DEFAULT NULL,
  `title` varchar(255) DEFAULT '',
  `content` text NOT NULL,
  `rating` int(11) DEFAULT 5,
  `verified_purchase` tinyint(1) DEFAULT 1,
  `is_featured` tinyint(1) DEFAULT 1,
  `sort_order` int(11) DEFAULT 0,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_product` (`product_id`),
  KEY `idx_featured_sort` (`is_featured`,`sort_order`),
  CONSTRAINT `testimonials_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `testimonials`
--

LOCK TABLES `testimonials` WRITE;
/*!40000 ALTER TABLE `testimonials` DISABLE KEYS */;
INSERT INTO `testimonials` VALUES (1,2,'Dr. Mahmudul Hasan','Managing Partner','Padma Model Pharmacy & Diagnostic','Rajshahi, Bangladesh','/assets/images/client_1.webp','Best Pharmacy Software in Bangladesh — Eliminated 100% of Expiry Losses','Before switching to FabPharma by Fabneon Technologies Limited, our pharmacy lost over 14% of inventory annually to unnoticed batch expiries. FabPharma\'s automated 90/60/30-day expiry radar and sub-second generic drug substitution cut our expired losses by 35% in the first quarter alone. Checkout speed is under 1 second even during peak evening rush.',5,1,1,1,'2026-11-25 16:27:52'),(2,2,'Farhana Yasmin','Chief Pharmacist & Owner','HealthPlus Care Dispensary (3 Branches)','Dhaka, Bangladesh','/assets/images/client_3.webp','Unmatched Generic Medicine Search & Multi-Branch Sync','We evaluated six pharmacy POS vendors in Bangladesh and chose Fabneon\'s FabPharma ERP. When a prescribed brand is out of stock, the counter staff finds identical chemical generics in 50ms. Multi-branch wholesale stock transfers and supplier return notes work seamlessly without ever lagging.',5,1,1,2,'2026-11-25 16:27:52'),(3,1,'Md Hafijur Rahman Milon','Founder & Master Trainer','Global Knowledge Lab & Repair Center','Dhaka, Bangladesh','/assets/images/client_2.webp','Complete Game-Changer for Mobile Repair Labs & IC Inventory','RepairSoft tracks every tiny PMIC, BGA chip, and stencil down to exact drawer coordinates while automatically sending WhatsApp job-sheet updates to customers. Zero lost devices and instant technician commission reporting.',5,1,1,3,'2026-11-25 16:27:52'),(4,1,'Tariqul Islam','Operations Director','Global Electronics Service Network','Rajshahi, Bangladesh','/assets/images/client_1.webp','Cut Manual Ticket Handling & Shrinkage by 70%','Fabneon\'s RepairSoft turned our chaotic repair counters into an automated workshop operating system. Their WhatsApp automation keeps customers informed automatically.',5,1,1,4,'2026-11-25 16:27:52'),(5,3,'Prof. Kamrul Ahsan','Academic Registrar','Partner Polytechnic & Technical Institute','Rajshahi, Bangladesh','/assets/images/client_2.webp','Reduced Semester Result Tabulation From 3 Weeks to 15 Minutes','Centraio Campus Cloud OS unified our admissions, biometric attendance, tuition fee ledgers, and BTEB/UGC CGPA tabulation. Zero fee leakage and instant QR verification.',5,1,1,5,'2026-11-25 16:27:52'),(6,4,'Maulana Abdul Karim','Principal','Darul Ulum Residential Hifz Academy','Bogura, Bangladesh','/assets/images/client_2.webp','30-Para Hifz Tracker & Hostel Mess Control Are Priceless','Generic school software never understood Sabaq, Sabqi, Manzil or residential boarding dining quotas. Fabneon\'s MMS reduced our dining mess waste by over 28% and keeps every parent updated via SMS.',5,1,0,6,'2026-11-25 16:27:52'),(7,NULL,'Nusrat Jahan','VP of Product Engineering','Synthetix Digital Commerce','Dhaka, Bangladesh','/assets/images/client_3.webp','Premier Engineering & AI Partner in Bangladesh','Their mastery of applied AI automation, Vue/Nuxt SSR, and PostgreSQL/MySQL query optimization is unmatched. Fabneon acts like an internal elite engineering squad.',5,1,1,7,'2026-11-25 16:27:52');
/*!40000 ALTER TABLE `testimonials` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'fabneon_db'
--

--
-- Dumping routines for database 'fabneon_db'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-04 12:53:53
