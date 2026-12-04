<script setup lang="ts">
const {
  settings,
  content,
  pageMeta,
  products,
  reviews,
  softwareServices,
  aiSolutions,
  industries,
  caseStudies,
  blogs,
  partners,
  faqs,
  team,
  cleanPhone,
  whatsappUrl,
} = useSiteData()

const homeMeta = computed(() => pageMeta.value.home || {})
const landing = computed(() => content.value.landing || {})
const hero = computed(() => landing.value.hero || {})
const activeAi = ref<any>(null)
const currentAi = computed(() => activeAi.value || aiSolutions.value[0] || null)

useFabneonSeo({
  title: computed(() => homeMeta.value.meta_title || settings.value.seo_title || 'Fabneon Technologies Limited | Software & AI Company in Rajshahi & Bangladesh'),
  description: computed(() => homeMeta.value.meta_description || settings.value.seo_description),
  keywords: computed(() => homeMeta.value.meta_keywords || settings.value.seo_keywords),
})

useFabneonJsonLd(() =>
  buildOrganizationGraph({
    settings: settings.value,
    products: products.value,
    aiSolutions: aiSolutions.value,
    softwareServices: softwareServices.value,
    faqs: faqs.value,
    team: team.value,
  })
)

const featuredReviews = computed(() => reviews.value.slice(0, 6))
</script>

<template>
  <div>
    <!-- ══════════ HERO ══════════ -->
    <section class="relative overflow-hidden py-16 md:py-24 lg:py-28">
      <div class="hero-bg-glow"></div>
      <div class="hero-bg-glow-2"></div>

      <div class="container relative z-10">
        <div class="grid md:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div class="text-center md:text-left">
            <div class="badge badge-purple mb-4 inline-flex text-xs py-1.5 px-3.5 tracking-wide">
              {{ hero.badge || 'Enterprise Systems • Cloud SaaS • Applied AI Solutions' }}
            </div>

            <h1
              class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight leading-[1.14] mb-5"
              v-html="hero.title || 'Premier Software & AI Company in <span class=\'text-gradient\'>Rajshahi & Bangladesh</span>'"
            ></h1>

            <p class="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl mx-auto md:mx-0 mb-8">
              {{ hero.subtitle || 'Empowering Businesses Through Intelligent Software and AI Innovation.' }}
            </p>

            <!-- High-Reachability Action Buttons -->
            <div class="flex flex-wrap justify-center md:justify-start gap-3">
              <NuxtLink :to="hero.primaryCtaLink || '/ai-solutions'" class="btn btn-primary btn-lg shadow-lg">
                {{ hero.primaryCtaText || 'Explore AI Solutions' }}
              </NuxtLink>
              <NuxtLink :to="hero.secondaryCtaLink || '/contact'" class="btn btn-outline-purple btn-lg">
                {{ hero.secondaryCtaText || 'Get Instant Quotation' }}
              </NuxtLink>
              <a
                :href="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-lg bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/35 hover:bg-[#25D366]/25 font-bold inline-flex items-center gap-2"
              >
                <span>WhatsApp</span>
              </a>
              <a
                :href="`tel:${cleanPhone}`"
                class="btn btn-secondary btn-lg inline-flex items-center gap-2"
              >
                <span>Call Directly</span>
              </a>
            </div>
          </div>

          <!-- Right 3D CardSwap -->
          <div class="relative w-full min-w-0 h-[350px] md:h-[460px] flex justify-center overflow-visible">
            <UiCardSwap :card-distance="55" :vertical-distance="65" :delay="5000" :pause-on-hover="false">
              <div
                v-for="(card, idx) in (hero.cards || [])"
                :key="idx"
                class="absolute top-1/2 left-1/2 w-full h-full rounded-2xl flex flex-col justify-end text-left overflow-hidden p-6"
                style="border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 20px 40px rgba(0,0,0,0.4);"
              >
                <img
                  :src="card.image"
                  :alt="card.title"
                  class="absolute inset-0 w-full h-full object-cover z-0"
                  width="500"
                  height="400"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-[#0E0F12] via-[#0E0F12]/60 to-transparent z-10"></div>
                <div class="relative z-20">
                  <div class="text-[11px] uppercase tracking-wider font-bold text-[var(--brand-teal-light)] mb-1">{{ card.badge }}</div>
                  <div class="text-xl sm:text-2xl font-bold mb-1 text-white">{{ card.title }}</div>
                  <p class="text-xs sm:text-sm text-white/85">{{ card.description }}</p>
                </div>
              </div>
            </UiCardSwap>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════ PARTNERS MARQUEE ══════════ -->
    <section class="py-8 border-y border-[var(--border-muted)] bg-[var(--bg-secondary)]/40 overflow-hidden">
      <div class="container text-center mb-4">
        <div class="text-xs uppercase tracking-widest font-mono text-[var(--text-muted)]">Powering Industry Benchmarks Across 40+ Countries</div>
      </div>
      <UiLogoMarquee
        :items="partners.map((p: any) => ({ name: p.name, url: p.logo_path }))"
        direction="left"
        speed="normal"
        :show-names="false"
      />
    </section>

    <!-- ══════════ FLAGSHIP PRODUCTS & PRODUCT-WISE RATINGS ══════════ -->
    <section class="section py-20">
      <div class="container">
        <div class="section-header text-center mb-12">
          <div class="badge badge-gold mb-3">Proprietary SaaS &amp; ERP Products</div>
          <h2 class="text-3xl sm:text-4xl font-extrabold mb-3">
            Proven Software Products With <span class="text-gradient">Verified Client Ratings</span>
          </h2>
          <p class="lead text-sm sm:text-base max-w-2xl mx-auto">
            Engineered in Rajshahi for high-throughput commerce, pharmacies, electronics repair labs, and universities.
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
          <UiBorderGlow
            v-for="prod in products"
            :key="prod.id"
            className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
            backgroundColor="var(--bg-secondary)"
            :animated="true"
          >
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-[var(--brand-gold)]/15 text-[var(--brand-gold)] border border-[var(--brand-gold)]/30">
                  {{ prod.badge }}
                </span>
                <span v-if="prod.reviewCount > 0 && prod.avgRating !== null" class="inline-flex items-center gap-1 text-xs font-bold text-amber-400">
                  ★ {{ prod.avgRating }} ({{ prod.reviewCount }} {{ prod.reviewCount === 1 ? 'Review' : 'Reviews' }})
                </span>
              </div>

              <h3 class="text-2xl font-extrabold mb-1 text-[var(--text-primary)]">{{ prod.name }}</h3>
              <p class="text-xs font-semibold text-[var(--brand-teal-light)] mb-4">{{ prod.tagline }}</p>

              <div class="relative w-full h-44 rounded-2xl overflow-hidden mb-5 border border-white/10">
                <img :src="prod.image_path" :alt="prod.name" class="w-full h-full object-cover" loading="lazy" />
                <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              </div>

              <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-4">{{ prod.description }}</p>

              <!-- Featured Review Snippet for this specific product -->
              <div v-if="prod.reviews?.length" class="p-3.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-muted)] mb-5">
                <div class="flex items-center justify-between text-[11px] mb-1">
                  <span class="font-bold text-amber-400">
                    <template v-if="prod.reviews[0].rating >= 1 && prod.reviews[0].rating <= 5">{{ '★'.repeat(prod.reviews[0].rating) }} </template>Verified User Review
                  </span>
                  <span class="text-[var(--text-muted)]">{{ prod.reviews[0].location }}</span>
                </div>
                <p class="text-xs italic text-[var(--text-secondary)] mb-1">"{{ prod.reviews[0].content.slice(0, 145) }}..."</p>
                <div class="text-[11px] font-semibold text-[var(--text-primary)]">
                  — {{ prod.reviews[0].client_name }}, {{ prod.reviews[0].company_name }}
                </div>
              </div>
            </div>

            <div class="flex flex-wrap gap-3 pt-2">
              <NuxtLink :to="`/products/${prod.slug}`" class="btn btn-primary flex-1 text-xs py-2.5 justify-center">
                Explore {{ prod.name }} &amp; Reviews &rarr;
              </NuxtLink>
              <a v-if="prod.live_url && prod.live_url.startsWith('http')" :href="prod.live_url" target="_blank" rel="noopener noreferrer" class="btn btn-secondary text-xs py-2.5 px-4">
                Live Demo
              </a>
            </div>
          </UiBorderGlow>
        </div>

        <div class="text-center mt-10">
          <NuxtLink to="/products" class="btn btn-outline-purple">View All Products &amp; Product Reviews &rarr;</NuxtLink>
        </div>
      </div>
    </section>

    <!-- ══════════ APPLIED AI SOLUTIONS SIMULATOR ══════════ -->
    <section class="section section-alt py-20" v-if="aiSolutions.length">
      <div class="container">
        <div class="section-header text-center mb-10">
          <div class="badge badge-purple mb-3">Applied Artificial Intelligence</div>
          <h2 class="text-3xl sm:text-4xl font-extrabold mb-3">
            Intelligent <span class="text-gradient">AI Solutions</span> Built For ROI
          </h2>
          <p class="lead text-sm sm:text-base max-w-2xl mx-auto">
            From 24/7 bilingual e-commerce chatbots to predictive factory ERPs and high-accuracy OCR document parsing.
          </p>
        </div>

        <div class="flex flex-wrap justify-center gap-2 mb-8">
          <button
            v-for="ai in aiSolutions"
            :key="ai.id"
            @click="activeAi = ai"
            class="px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer"
            :class="currentAi?.id === ai.id
              ? 'bg-[var(--brand-purple)] text-white border-[var(--brand-purple)]'
              : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-muted)]'"
          >
            {{ ai.title }}
          </button>
        </div>

        <div v-if="currentAi" class="grid lg:grid-cols-12 gap-8 items-stretch">
          <div class="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-[var(--brand-teal)]/15 text-[var(--brand-teal-light)]">
                  Target: {{ currentAi.target_audience }}
                </span>
                <span class="text-xs font-mono text-[var(--text-muted)]">{{ currentAi.badge }}</span>
              </div>
              <h3 class="text-2xl font-extrabold mb-3">{{ currentAi.title }}</h3>
              <p class="text-sm text-[var(--text-secondary)] mb-5 leading-relaxed">{{ currentAi.description }}</p>
              <div class="space-y-2 mb-6">
                <div v-for="(cap, idx) in currentAi.capabilities" :key="idx" class="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <span class="text-emerald-400 font-bold">✓</span>
                  <span>{{ cap }}</span>
                </div>
              </div>
            </div>
            <div class="pt-4 border-t border-[var(--border-muted)] flex flex-wrap items-center justify-between gap-3">
              <div class="text-xs font-bold text-[var(--brand-teal-light)]">{{ currentAi.metrics }}</div>
              <NuxtLink to="/ai-solutions" class="btn btn-primary btn-sm">Explore All 6 AI Systems &rarr;</NuxtLink>
            </div>
          </div>

          <div class="lg:col-span-5 p-6 rounded-2xl bg-[#090b10] border border-white/10 text-white flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                <span class="text-xs font-bold uppercase tracking-wider text-emerald-400">● {{ currentAi.simulator_demo?.badge || 'Live Simulator' }}</span>
                <span class="text-[11px] font-mono text-white/50">Demo Preview</span>
              </div>
              <div class="text-xs text-white/60 mb-1">Sample Query:</div>
              <div class="p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono mb-4">"{{ currentAi.simulator_demo?.samplePrompt }}"</div>
              <div class="text-xs text-white/60 mb-1">AI Execution:</div>
              <div class="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-200 leading-relaxed mb-4">
                {{ currentAi.simulator_demo?.sampleResponse }}
              </div>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <span v-for="t in currentAi.tech_stack" :key="t" class="px-2 py-0.5 rounded bg-white/10 text-[11px] font-mono">{{ t }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════ IMPACT & FEATURED CASE STUDIES ══════════ -->
    <section class="section py-20">
      <div class="container">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <div v-for="(stat, i) in (landing.impactStats || [])" :key="i" class="p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] text-center">
            <div class="text-3xl sm:text-4xl font-extrabold text-gradient mb-1">{{ stat.value }}{{ stat.suffix }}</div>
            <div class="text-xs text-[var(--text-muted)] font-semibold">{{ stat.label }}</div>
          </div>
        </div>

        <div class="section-header text-center mb-12">
          <div class="badge badge-teal mb-3">Verified Client Deployments</div>
          <h2 class="text-3xl sm:text-4xl font-extrabold mb-3">Enterprise Case Studies</h2>
          <p class="lead text-sm sm:text-base max-w-2xl mx-auto">Real commercial systems delivering measurable ROI across Healthcare, EdTech, Retail, and Industry.</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="cs in caseStudies.slice(0, 3)" :key="cs.slug" class="rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] overflow-hidden flex flex-col justify-between hover:border-[var(--brand-teal)]/50 transition-all">
            <div>
              <img :src="cs.image_path" :alt="cs.title" class="w-full h-44 object-cover" loading="lazy" />
              <div class="p-6">
                <div class="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-teal-light)] mb-2">{{ cs.badge }}</div>
                <h3 class="text-xl font-bold mb-2">{{ cs.title }}</h3>
                <p class="text-xs sm:text-sm text-[var(--text-secondary)] mb-4">{{ cs.short_desc }}</p>
              </div>
            </div>
            <div class="px-6 pb-6">
              <NuxtLink :to="`/case-studies/${cs.slug}`" class="text-xs font-bold text-[var(--brand-teal-light)] hover:underline">
                Read Architecture Case Study &rarr;
              </NuxtLink>
            </div>
          </div>
        </div>

        <div class="text-center mt-10">
          <NuxtLink to="/case-studies" class="btn btn-secondary">View All {{ caseStudies.length }} Case Studies &rarr;</NuxtLink>
        </div>
      </div>
    </section>

    <!-- ══════════ VERIFIED REVIEWS & TESTIMONIALS ══════════ -->
    <section class="section section-alt py-20" v-if="featuredReviews.length">
      <div class="container">
        <div class="section-header text-center mb-12">
          <div class="badge badge-gold mb-3">5.0 ★ Client Satisfaction</div>
          <h2 class="text-3xl sm:text-4xl font-extrabold mb-3">Verified Customer &amp; Product Reviews</h2>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="rev in featuredReviews" :key="rev.id" class="p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span v-if="rev.rating >= 1 && rev.rating <= 5" class="text-amber-400 text-xs font-bold">{{ '★'.repeat(rev.rating) }}</span>
                <NuxtLink v-if="rev.product_slug" :to="`/products/${rev.product_slug}`" class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[var(--brand-teal)]/15 text-[var(--brand-teal-light)]">
                  {{ rev.product_name }}
                </NuxtLink>
              </div>
              <h4 v-if="rev.title" class="text-sm font-bold mb-2 text-[var(--text-primary)]">{{ rev.title }}</h4>
              <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-4">"{{ rev.content }}"</p>
            </div>
            <div class="flex items-center gap-3 pt-4 border-t border-[var(--border-muted)]">
              <img v-if="rev.client_photo" :src="rev.client_photo" :alt="rev.client_name" class="w-10 h-10 rounded-full object-cover" />
              <div>
                <div class="text-xs font-bold text-[var(--text-primary)]">{{ rev.client_name }}</div>
                <div class="text-[11px] text-[var(--text-muted)]">{{ rev.client_designation }}{{ rev.company_name ? `, ${rev.company_name}` : '' }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════ LATEST BLOG INSIGHTS ══════════ -->
    <section class="section py-20" v-if="blogs.length">
      <div class="container">
        <div class="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <div class="badge badge-purple mb-2">Insights &amp; Benchmarks</div>
            <h2 class="text-3xl font-extrabold">Latest Engineering Articles</h2>
          </div>
          <NuxtLink to="/blog" class="btn btn-secondary text-xs">Explore All Articles &rarr;</NuxtLink>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <NuxtLink
            v-for="post in blogs.slice(0, 3)"
            :key="post.slug"
            :to="`/blog/${post.slug}`"
            class="rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] overflow-hidden hover:border-[var(--brand-purple)]/50 transition-all no-underline text-inherit"
          >
            <img v-if="post.cover_image" :src="post.cover_image" :alt="post.title" class="w-full h-44 object-cover" loading="lazy" />
            <div class="p-6">
              <div class="text-[11px] font-bold text-[var(--brand-purple-light)] mb-2">{{ post.category }} • {{ post.read_time }}</div>
              <h3 class="text-lg font-bold mb-2 text-[var(--text-primary)]">{{ post.title }}</h3>
              <p class="text-xs text-[var(--text-secondary)] line-clamp-3">{{ post.excerpt }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ══════════ FREQUENTLY ASKED QUESTIONS (Matches FAQPage Schema) ══════════ -->
    <section class="section section-alt py-16" v-if="faqs.length">
      <div class="container max-w-4xl">
        <div class="section-header text-center mb-10">
          <div class="badge badge-teal mb-3">Verified Answers</div>
          <h2 class="text-3xl font-extrabold mb-3">Frequently Asked Questions</h2>
          <p class="lead text-sm max-w-2xl mx-auto">Key architectural, delivery, and support answers for enterprise clients in Bangladesh and globally.</p>
        </div>

        <div class="space-y-3">
          <details
            v-for="faq in faqs"
            :key="faq.id"
            class="group p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] open:border-[var(--brand-teal)]/50 transition-all"
          >
            <summary class="font-bold text-sm sm:text-base text-[var(--text-primary)] cursor-pointer list-none flex items-center justify-between gap-4">
              <span>{{ faq.question }}</span>
              <span class="text-[var(--brand-teal-light)] text-lg font-mono group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p class="mt-3 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-muted)] pt-3">
              {{ faq.answer }}
            </p>
          </details>
        </div>
      </div>
    </section>

    <!-- ══════════ DIRECT CONSULTATION & QUOTATION SECTION ══════════ -->
    <section class="section section-alt py-20">
      <div class="container">
        <div class="grid lg:grid-cols-12 gap-10 items-start">
          <div class="lg:col-span-5">
            <div class="badge badge-teal mb-3">Ready to Build?</div>
            <h2 class="text-3xl sm:text-4xl font-extrabold mb-4">Consult With Our Architects</h2>
            <p class="text-sm sm:text-base text-[var(--text-secondary)] mb-6 leading-relaxed">
              Whether you need Bangladesh's top pharmacy ERP (<strong>FabPharma</strong>), a custom AI customer support chatbot, or enterprise software built from scratch — reach us immediately.
            </p>
            <div class="space-y-3 text-sm">
              <div><strong>Email:</strong> <a :href="`mailto:${settings.contact_email || 'contact@fabneon.com'}`" class="text-[var(--brand-teal-light)]">{{ settings.contact_email || 'contact@fabneon.com' }}</a></div>
              <div><strong>Phone:</strong> <a :href="`tel:${cleanPhone}`" class="text-[var(--brand-teal-light)]">{{ settings.contact_phone || '+8801569-149839' }}</a></div>
              <div><strong>WhatsApp:</strong> <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="text-[#25D366] font-bold">Instant Chat</a></div>
              <div><strong>Location:</strong> {{ settings.address || 'Rajshahi, Bangladesh' }}</div>
            </div>
          </div>

          <div class="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-muted)] shadow-2xl">
            <PublicInquiryFormBox />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
