<script setup lang="ts">
import { onMounted, onUnmounted, nextTick, defineAsyncComponent } from 'vue';
import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

// Composables & State
import { useTheme } from './composables/useTheme';
import { useAppRouter, updateMetaTags } from './composables/useAppRouter';
import { navItems } from './data/siteContent';
import { caseStudies } from './data/caseStudies';
import { blogPosts } from './data/blogPosts';

// Core Navigation & Layout Components
import LoadingScreen from './components/LoadingScreen.vue';
import PremiumNav from './components/PremiumNav.vue';

// Modular Home Sections
import HeroSection from './components/sections/HeroSection.vue';
import PartnersSection from './components/sections/PartnersSection.vue';
import AboutSection from './components/sections/AboutSection.vue';
import ServicesSection from './components/sections/ServicesSection.vue';
import AiSolutionsSection from './components/sections/AiSolutionsSection.vue';
import ProductsSection from './components/sections/ProductsSection.vue';
import PortfolioSection from './components/sections/PortfolioSection.vue';
import CaseStudiesSection from './components/sections/CaseStudiesSection.vue';
import IndustriesSection from './components/sections/IndustriesSection.vue';
import ProcessSection from './components/sections/ProcessSection.vue';
import ImpactSection from './components/sections/ImpactSection.vue';
import TestimonialsSection from './components/sections/TestimonialsSection.vue';
import TechStackSection from './components/sections/TechStackSection.vue';
import BlogSection from './components/BlogSection.vue';
import CareersSection from './components/sections/CareersSection.vue';
import FaqSection from './components/sections/FaqSection.vue';
import ContactSection from './components/sections/ContactSection.vue';
import FooterSection from './components/sections/FooterSection.vue';

// Code-Split Dynamic Subpages (Lazy-Loaded for ultra-fast initial bundle)
const AllCaseStudies = defineAsyncComponent(() => import('./components/AllCaseStudies.vue'));
const CaseStudyDetail = defineAsyncComponent(() => import('./components/CaseStudyDetail.vue'));
const BlogPostDetail = defineAsyncComponent(() => import('./components/BlogPostDetail.vue'));
const TermsAndConditions = defineAsyncComponent(() => import('./components/TermsAndConditions.vue'));
const PrivacyPolicy = defineAsyncComponent(() => import('./components/PrivacyPolicy.vue'));

gsap.registerPlugin(ScrollTrigger);

const { theme, toggleTheme } = useTheme();
const {
  currentPage,
  currentCaseStudy,
  currentBlogPost,
  openCaseStudy,
  closeCaseStudy,
  openBlogPost,
  closeBlogPost,
  navigateTo,
  handleRoutingSync,
  scrollToTarget
} = useAppRouter();

const handleNavAction = (target: string) => {
  const pages = ['home', 'about', 'services', 'ai-solutions', 'products', 'case-studies', 'industries', 'blog', 'careers', 'contact', 'terms', 'privacy'];
  if (pages.includes(target)) {
    navigateTo(target as any);
  } else {
    currentPage.value = 'home';
    try {
      window.history.pushState(null, '', `/#${target}`);
    } catch (_) {
      window.location.hash = target;
    }
    nextTick(() => {
      setTimeout(() => {
        scrollToTarget(target, true);
      }, 60);
    });
  }
};

onMounted(() => {
  document.documentElement.setAttribute('data-theme', theme.value);
  document.documentElement.classList.remove('light-theme-loader');

  nextTick(() => {
    // 1. Immediately remove invisible classes so content is never blank
    document.querySelectorAll('.invisible-until-scroll').forEach(el => el.classList.remove('invisible-until-scroll'));
    document.querySelectorAll('.section-header').forEach(el => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.visibility = 'visible';
    });

    // 2. Progressive GSAP ScrollTrigger batch animations (Excluding Hero & Section Headers so titles are always 100% visible)
    try {
      const revealElements = (gsap.utils.toArray('.reveal-up, .reveal-left, .reveal-right') as HTMLElement[])
        .filter(el => !el.closest('.hero') && !el.closest('.section-header') && !el.classList.contains('section-header'));

      ScrollTrigger.batch(revealElements, {
        start: 'top 92%',
        end: 'bottom 8%',
        onEnter: (batch) => {
          batch.forEach((element) => {
            let xOffset = 0;
            let yOffset = 25;

            if (element.classList.contains('reveal-left')) {
              xOffset = -35;
              yOffset = 0;
            } else if (element.classList.contains('reveal-right')) {
              xOffset = 35;
              yOffset = 0;
            }

            gsap.fromTo(element,
              { x: xOffset, y: yOffset, opacity: 0.2 },
              { x: 0, y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', overwrite: 'auto' }
            );
          });
        },
        onEnterBack: (batch) => {
          batch.forEach((element) => {
            let xOffset = 0;
            let yOffset = -25;

            if (element.classList.contains('reveal-left')) {
              xOffset = -35;
              yOffset = 0;
            } else if (element.classList.contains('reveal-right')) {
              xOffset = 35;
              yOffset = 0;
            }

            gsap.fromTo(element,
              { x: xOffset, y: yOffset, opacity: 0.2 },
              { x: 0, y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', overwrite: 'auto' }
            );
          });
        }
      });

      const staggerContainers = [
        '.services-grid', 
        '.case-studies-grid', 
        '.portfolio-grid', 
        '.tech-grid', 
        '.team-grid', 
        '.process-grid', 
        '.testimonials-grid', 
        '.impact-stats-container'
      ];

      staggerContainers.forEach(containerSelector => {
        const container = document.querySelector(containerSelector);
        if (!container) return;
        const children = container.querySelectorAll('.reveal-stagger-child');
        if (!children.length) return;

        ScrollTrigger.create({
          trigger: container,
          start: 'top 88%',
          end: 'bottom 12%',
          onEnter: () => {
            gsap.fromTo(children,
              { y: 25, opacity: 0.2 },
              { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'power2.out', overwrite: 'auto' }
            );
          },
          onEnterBack: () => {
            gsap.fromTo(children,
              { y: -20, opacity: 0.2 },
              { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'power2.out', overwrite: 'auto' }
            );
          }
        });
      });
    } catch (_) {
      // Graceful fallback if GSAP plugin encounters SSR/Canvas restrictions
    }
  });

  window.addEventListener('hashchange', handleRoutingSync);
  window.addEventListener('popstate', handleRoutingSync);
  handleRoutingSync();

  if (currentPage.value === 'home' && window.location.hash) {
    const target = window.location.hash.replace('#', '');
    if (['software-development', 'services', 'ai-solutions', 'products', 'portfolio', 'case-studies', 'industries', 'blog', 'process', 'about', 'careers', 'contact', 'faq'].includes(target)) {
      setTimeout(() => {
        scrollToTarget(target, true);
      }, 200);
    }
  }
});

onUnmounted(() => {
  window.removeEventListener('hashchange', handleRoutingSync);
  window.removeEventListener('popstate', handleRoutingSync);
});
</script>

<template>
  <div class="app-root min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
    <!-- Non-blocking loader for instant First Contentful Paint -->
    <LoadingScreen :theme="theme" />

    <!-- Persistent Unified Floating Navbar across ALL Pages (Home, Blog, Case Studies) -->
    <PremiumNav 
      :theme="theme" 
      :current-page="currentPage"
      @toggle-theme="toggleTheme" 
      @navigate="handleNavAction"
    />

    <!-- Main Homepage View (Clean, High-Converting Overview) -->
    <main v-if="currentPage === 'home'">
      <HeroSection />
      <PartnersSection />
      <AboutSection />
      <ProductsSection />
      <AiSolutionsSection />
      <CaseStudiesSection @open-case-study="openCaseStudy" @view-all-case-studies="navigateTo('case-studies')" />
      <TestimonialsSection />
      <ContactSection />
    </main>

    <!-- Dedicated Standalone Subpages -->
    <div v-else-if="currentPage === 'about'" class="pt-24 min-h-[80vh]">
      <div class="container py-4">
        <button @click="navigateTo('home')" class="text-xs font-bold text-[var(--brand-teal-light)] hover:underline flex items-center gap-1.5 cursor-pointer">
          &larr; Back to Home
        </button>
      </div>
      <AboutSection />
      <ImpactSection />
    </div>

    <div v-else-if="currentPage === 'services'" class="pt-24 min-h-[80vh]">
      <div class="container py-4">
        <button @click="navigateTo('home')" class="text-xs font-bold text-[var(--brand-teal-light)] hover:underline flex items-center gap-1.5 cursor-pointer">
          &larr; Back to Home
        </button>
      </div>
      <ServicesSection />
      <ProcessSection />
      <TechStackSection />
    </div>

    <div v-else-if="currentPage === 'ai-solutions'" class="pt-24 min-h-[80vh]">
      <div class="container py-4">
        <button @click="navigateTo('home')" class="text-xs font-bold text-[var(--brand-teal-light)] hover:underline flex items-center gap-1.5 cursor-pointer">
          &larr; Back to Home
        </button>
      </div>
      <AiSolutionsSection />
    </div>

    <div v-else-if="currentPage === 'products'" class="pt-24 min-h-[80vh]">
      <div class="container py-4">
        <button @click="navigateTo('home')" class="text-xs font-bold text-[var(--brand-teal-light)] hover:underline flex items-center gap-1.5 cursor-pointer">
          &larr; Back to Home
        </button>
      </div>
      <ProductsSection />
      <PortfolioSection />
    </div>

    <div v-else-if="currentPage === 'industries'" class="pt-24 min-h-[80vh]">
      <div class="container py-4">
        <button @click="navigateTo('home')" class="text-xs font-bold text-[var(--brand-teal-light)] hover:underline flex items-center gap-1.5 cursor-pointer">
          &larr; Back to Home
        </button>
      </div>
      <IndustriesSection />
    </div>

    <div v-else-if="currentPage === 'careers'" class="pt-24 min-h-[80vh]">
      <div class="container py-4">
        <button @click="navigateTo('home')" class="text-xs font-bold text-[var(--brand-teal-light)] hover:underline flex items-center gap-1.5 cursor-pointer">
          &larr; Back to Home
        </button>
      </div>
      <CareersSection />
    </div>

    <div v-else-if="currentPage === 'contact'" class="pt-24 min-h-[80vh]">
      <div class="container py-4">
        <button @click="navigateTo('home')" class="text-xs font-bold text-[var(--brand-teal-light)] hover:underline flex items-center gap-1.5 cursor-pointer">
          &larr; Back to Home
        </button>
      </div>
      <ContactSection />
      <FaqSection />
    </div>

    <div v-else-if="currentPage === 'blog'" class="pt-24 min-h-[80vh]">
      <div class="container py-4">
        <button @click="navigateTo('home')" class="text-xs font-bold text-[var(--brand-teal-light)] hover:underline flex items-center gap-1.5 cursor-pointer">
          &larr; Back to Home
        </button>
      </div>
      <BlogSection @select-post="openBlogPost" />
    </div>

    <!-- All Case Studies Page -->
    <AllCaseStudies
      v-else-if="currentPage === 'case-studies'"
      :all-case-studies="caseStudies"
      :theme="theme"
      @back="navigateTo('home')"
      @open-case-study="openCaseStudy"
    />

    <!-- Case Study Detail View -->
    <CaseStudyDetail
      v-else-if="currentPage === 'case-study'"
      :case-study="currentCaseStudy"
      :all-case-studies="caseStudies"
      :theme="theme"
      @back="closeCaseStudy"
      @select="openCaseStudy"
      @toggle-theme="toggleTheme"
    />

    <!-- Blog Post Detail View -->
    <BlogPostDetail
      v-else-if="currentPage === 'blog-post'"
      :post="currentBlogPost"
      :all-posts="blogPosts"
      :theme="theme"
      @back="closeBlogPost"
      @select-post="openBlogPost"
      @toggle-theme="toggleTheme"
    />

    <!-- Legal Pages -->
    <TermsAndConditions v-else-if="currentPage === 'terms'" @back="navigateTo('home')" />
    <PrivacyPolicy v-else-if="currentPage === 'privacy'" @back="navigateTo('home')" />

    <!-- Footer (Always visible) -->
    <FooterSection @navigate="navigateTo" />
  </div>
</template>
