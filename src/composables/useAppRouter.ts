import { ref, computed, nextTick } from 'vue';
import { caseStudies, type CaseStudyData } from '../data/caseStudies';
import { blogPosts, type BlogPost } from '../data/blogPosts';

export type AppPage = 
  | 'home' 
  | 'about' 
  | 'services' 
  | 'ai-solutions' 
  | 'products' 
  | 'case-studies' 
  | 'case-study' 
  | 'industries' 
  | 'blog' 
  | 'blog-post' 
  | 'careers' 
  | 'contact' 
  | 'terms' 
  | 'privacy';

const SITE_CANONICAL_BASE = 'https://fabneon.com';

const HOME_META_TITLE = 'Fabneon Technologies | Software Company in Rajshahi & Bangladesh';
const HOME_META_DESC = 'Fabneon Technologies Limited architects scalable enterprise ERPs, cloud SaaS systems (RepairSoft, FabPharma), and applied AI platforms in Bangladesh.';

const PAGE_META_MAP: Record<string, { title: string; desc: string; canonical: string }> = {
  'home': {
    title: 'Fabneon Technologies | Software Company in Rajshahi & Bangladesh',
    desc: 'Fabneon Technologies Limited architects scalable enterprise ERPs, cloud SaaS systems (RepairSoft, FabPharma), and applied AI platforms in Bangladesh.',
    canonical: '/'
  },
  'about': {
    title: 'About Fabneon Technologies Limited | Leadership & Engineering Center Rajshahi',
    desc: 'Founded in 2024 in Rajshahi under the leadership of Mahfuz Ahmad & Golam Rabbani, Fabneon Technologies Limited engineers mission-critical enterprise systems and applied AI.',
    canonical: '/about'
  },
  'services': {
    title: 'Custom Enterprise Software Development | Cloud SaaS & ERP Systems | Fabneon',
    desc: 'Custom enterprise software engineering, POS architectures, microservices, and high-concurrency cloud systems built with sub-second performance.',
    canonical: '/software-development'
  },
  'ai-solutions': {
    title: 'Applied AI Solutions | Chatbots, RPA, AI-ERP & Document Processing | Fabneon',
    desc: 'Production-ready applied AI pipelines: 24/7 bilingual e-commerce chatbots, RPA document parsers, predictive ERPs, and natural language analytics.',
    canonical: '/ai-solutions'
  },
  'products': {
    title: 'Proprietary Software Products & Verified Reviews | FabPharma & RepairSoft',
    desc: 'Explore Fabneon proprietary software platforms including FabPharma (AI Pharmacy OS), RepairSoft, Centraio ERP, and Madrasah Management System with verified user reviews.',
    canonical: '/products'
  },
  'case-studies': {
    title: 'Enterprise Case Studies & Architecture Specs | Fabneon Technologies Limited',
    desc: 'Explore all enterprise software case studies, cloud SaaS platforms, and digital ecosystems engineered by Fabneon Technologies Limited.',
    canonical: '/case-studies'
  },
  'industries': {
    title: 'Industries Served | Pharmacy, E-Commerce, Manufacturing & EdTech | Fabneon',
    desc: 'Tailored software and AI solutions for pharmaceuticals, retail supply chains, repair service centers, educational academies, and healthcare.',
    canonical: '/industries'
  },
  'blog': {
    title: 'Engineering Blog & Architectural Benchmarks | Fabneon Technologies',
    desc: 'Deep dives into sub-second web performance, enterprise ERP database indexing, applied AI integration, and modern software architecture.',
    canonical: '/blog'
  },
  'careers': {
    title: 'Careers at Fabneon Technologies Limited | Rajshahi Engineering Hub',
    desc: 'Join our high-velocity software engineering and AI team in Rajshahi. Explore open roles for frontend, backend, and applied AI developers.',
    canonical: '/careers'
  },
  'contact': {
    title: 'Contact Fabneon Technologies | Get Instant Quotation & Consultation',
    desc: 'Connect with lead architects at Fabneon Technologies Limited in Rajshahi. Get instant quotations for ERP, SaaS, and applied AI projects.',
    canonical: '/contact'
  },
  'terms': {
    title: 'Terms & Conditions | Fabneon Technologies Limited',
    desc: 'Terms of service and legal conditions for Fabneon Technologies Limited.',
    canonical: '/terms'
  },
  'privacy': {
    title: 'Privacy Policy | Fabneon Technologies Limited',
    desc: 'Privacy policy and data governance at Fabneon Technologies Limited.',
    canonical: '/privacy'
  }
};

export function updateMetaTags(title: string, desc: string, canonicalPath: string) {
  if (typeof document === 'undefined') return;
  document.title = title;

  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute('content', desc);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', desc);

  const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const fullCanonical = `${SITE_CANONICAL_BASE}${cleanPath === '/' ? '/' : cleanPath}`;

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', fullCanonical);

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute('href', fullCanonical);
}

export function scrollToTarget(targetId: string, smooth = true) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const el = document.getElementById(targetId);
  if (el) {
    const navOffset = 110;
    const elTop = el.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({
      top: Math.max(0, elTop - navOffset),
      behavior: smooth ? 'smooth' : 'auto'
    });
  }
}

function getInitialRouting() {
  if (typeof window === 'undefined') {
    return { page: 'home' as AppPage, caseStudyId: 'gkiti', blogSlug: 'best-software-company-in-rajshahi' };
  }

  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const hash = window.location.hash;

  if (path === '/about' || hash === '#about') {
    return { page: 'about' as AppPage, caseStudyId: 'gkiti', blogSlug: 'best-software-company-in-rajshahi' };
  }
  if (path === '/software-development' || path === '/services' || hash === '#services' || hash === '#software-development') {
    return { page: 'services' as AppPage, caseStudyId: 'gkiti', blogSlug: 'best-software-company-in-rajshahi' };
  }
  if (path === '/ai-solutions' || hash === '#ai-solutions') {
    return { page: 'ai-solutions' as AppPage, caseStudyId: 'gkiti', blogSlug: 'best-software-company-in-rajshahi' };
  }
  if (path === '/products' || hash === '#products') {
    return { page: 'products' as AppPage, caseStudyId: 'gkiti', blogSlug: 'best-software-company-in-rajshahi' };
  }
  if (path === '/industries' || hash === '#industries') {
    return { page: 'industries' as AppPage, caseStudyId: 'gkiti', blogSlug: 'best-software-company-in-rajshahi' };
  }
  if (path === '/careers' || hash === '#careers') {
    return { page: 'careers' as AppPage, caseStudyId: 'gkiti', blogSlug: 'best-software-company-in-rajshahi' };
  }
  if (path === '/contact' || hash === '#contact') {
    return { page: 'contact' as AppPage, caseStudyId: 'gkiti', blogSlug: 'best-software-company-in-rajshahi' };
  }
  if (path === '/blog' || hash === '#blog') {
    return { page: 'blog' as AppPage, caseStudyId: 'gkiti', blogSlug: 'best-software-company-in-rajshahi' };
  }
  if (path === '/case-studies' || hash === '#case-studies') {
    return { page: 'case-studies' as AppPage, caseStudyId: 'gkiti', blogSlug: 'best-software-company-in-rajshahi' };
  }
  if (path.startsWith('/case-study/')) {
    const id = path.replace('/case-study/', '').replace(/\/$/, '');
    return { page: 'case-study' as AppPage, caseStudyId: id, blogSlug: 'best-software-company-in-rajshahi' };
  }
  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '').replace(/\/$/, '');
    return { page: 'blog-post' as AppPage, caseStudyId: 'gkiti', blogSlug: slug };
  }
  if (path === '/terms' || hash === '#terms') {
    return { page: 'terms' as AppPage, caseStudyId: 'gkiti', blogSlug: 'best-software-company-in-rajshahi' };
  }
  if (path === '/privacy' || hash === '#privacy') {
    return { page: 'privacy' as AppPage, caseStudyId: 'gkiti', blogSlug: 'best-software-company-in-rajshahi' };
  }

  // Hash routing fallback check
  if (hash.startsWith('#case-study-')) {
    const id = hash.replace('#case-study-', '');
    return { page: 'case-study' as AppPage, caseStudyId: id, blogSlug: 'best-software-company-in-rajshahi' };
  }
  if (hash.startsWith('#blog-')) {
    const slug = hash.replace('#blog-', '');
    return { page: 'blog-post' as AppPage, caseStudyId: 'gkiti', blogSlug: slug };
  }

  return { page: 'home' as AppPage, caseStudyId: 'gkiti', blogSlug: 'best-software-company-in-rajshahi' };
}

const initialRoute = getInitialRouting();
const currentPage = ref<AppPage>(initialRoute.page);
const previousPage = ref<AppPage>('home');
const selectedCaseStudyId = ref(initialRoute.caseStudyId);
const selectedBlogPostSlug = ref(initialRoute.blogSlug);

export function useAppRouter() {
  const currentCaseStudy = computed<CaseStudyData>(() =>
    caseStudies.find(c => c.id === selectedCaseStudyId.value) || caseStudies[0]
  );

  const currentBlogPost = computed<BlogPost>(() =>
    blogPosts.find(p => p.slug === selectedBlogPostSlug.value) || blogPosts[0]
  );

  const openCaseStudy = (id: string) => {
    previousPage.value = currentPage.value;
    selectedCaseStudyId.value = id;
    currentPage.value = 'case-study';
    try {
      window.history.pushState(null, '', `/case-study/${id}`);
    } catch (_) {
      window.location.hash = 'case-study-' + id;
    }
    const study = caseStudies.find(c => c.id === id) || caseStudies[0];
    updateMetaTags(
      `${study.title} | Case Study | Fabneon Technologies Limited`,
      study.shortDesc,
      `/case-study/${id}`
    );
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const closeCaseStudy = () => {
    if (previousPage.value === 'case-studies') {
      navigateTo('case-studies');
      return;
    }
    currentPage.value = 'home';
    try {
      window.history.pushState(null, '', '/#case-studies');
    } catch (_) {
      window.location.hash = 'case-studies';
    }
    updateMetaTags(HOME_META_TITLE, HOME_META_DESC, '/');
    nextTick(() => {
      setTimeout(() => {
        scrollToTarget('case-studies');
      }, 60);
    });
  };

  const openBlogPost = (post: BlogPost) => {
    previousPage.value = currentPage.value;
    selectedBlogPostSlug.value = post.slug;
    currentPage.value = 'blog-post';
    try {
      window.history.pushState(null, '', `/blog/${post.slug}`);
    } catch (_) {
      window.location.hash = 'blog-' + post.slug;
    }
    updateMetaTags(
      `${post.title} | Fabneon Technologies Limited`,
      post.excerpt,
      `/blog/${post.slug}`
    );
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const closeBlogPost = () => {
    currentPage.value = 'home';
    try {
      window.history.pushState(null, '', '/#blog');
    } catch (_) {
      window.location.hash = 'blog';
    }
    updateMetaTags(HOME_META_TITLE, HOME_META_DESC, '/');
    nextTick(() => {
      setTimeout(() => {
        scrollToTarget('blog');
      }, 60);
    });
  };

  const navigateTo = (page: AppPage) => {
    currentPage.value = page;
    const meta = PAGE_META_MAP[page] || PAGE_META_MAP['home'];
    try {
      window.history.pushState(null, '', meta.canonical);
    } catch (_) {
      window.location.hash = page === 'home' ? '' : page;
    }
    updateMetaTags(meta.title, meta.desc, meta.canonical);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleRoutingSync = () => {
    if (typeof window === 'undefined') return;

    const path = window.location.pathname.replace(/\/$/, '') || '/';
    const hash = window.location.hash;

    // Direct multi-page matches
    const pageKeys: AppPage[] = ['about', 'services', 'ai-solutions', 'products', 'industries', 'careers', 'contact', 'blog', 'case-studies', 'terms', 'privacy'];
    for (const key of pageKeys) {
      const canonical = PAGE_META_MAP[key]?.canonical;
      if (path === canonical || path === `/${key}` || hash === `#${key}` || (key === 'services' && path === '/software-development')) {
        currentPage.value = key;
        const meta = PAGE_META_MAP[key];
        updateMetaTags(meta.title, meta.desc, meta.canonical);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
    }

    if (path.startsWith('/case-study/')) {
      const id = path.replace('/case-study/', '').replace(/\/$/, '');
      if (caseStudies.some(c => c.id === id)) {
        selectedCaseStudyId.value = id;
        currentPage.value = 'case-study';
        const study = caseStudies.find(c => c.id === id);
        if (study) {
          updateMetaTags(`${study.title} | Case Study | Fabneon Technologies Limited`, study.shortDesc, `/case-study/${id}`);
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
    }
    if (path.startsWith('/blog/')) {
      const slug = path.replace('/blog/', '').replace(/\/$/, '');
      const found = blogPosts.find(p => p.slug === slug);
      if (found) {
        selectedBlogPostSlug.value = slug;
        currentPage.value = 'blog-post';
        updateMetaTags(`${found.title} | Fabneon Technologies Limited`, found.excerpt, `/blog/${slug}`);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
    }

    // Hash-based fallback match
    if (hash.startsWith('#case-study-')) {
      const id = hash.replace('#case-study-', '');
      if (caseStudies.some(c => c.id === id)) {
        selectedCaseStudyId.value = id;
        currentPage.value = 'case-study';
        return;
      }
    }
    if (hash.startsWith('#blog-')) {
      const slug = hash.replace('#blog-', '');
      const found = blogPosts.find(p => p.slug === slug);
      if (found) {
        selectedBlogPostSlug.value = slug;
        currentPage.value = 'blog-post';
        return;
      }
    }

    currentPage.value = 'home';
    updateMetaTags(HOME_META_TITLE, HOME_META_DESC, '/');
  };

  return {
    currentPage,
    selectedCaseStudyId,
    selectedBlogPostSlug,
    currentCaseStudy,
    currentBlogPost,
    openCaseStudy,
    closeCaseStudy,
    openBlogPost,
    closeBlogPost,
    navigateTo,
    handleRoutingSync,
    scrollToTarget
  };
}
