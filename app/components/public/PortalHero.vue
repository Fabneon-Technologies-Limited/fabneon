<script setup lang="ts">
import gsap from 'gsap'

interface PortalSlide {
  id: string
  overline: string
  title: string
  description: string
  ctaLabel: string
  ctaTo: string
  image: string
  accent: string
  tag: string
}

const { settings, cleanPhone, whatsappUrl } = useSiteData()

const slides: PortalSlide[] = [
  {
    id: 'custom-software',
    overline: 'CUSTOM ENTERPRISE ENGINEERING',
    title: 'Custom Enterprise Software',
    description:
      'Bespoke web platforms, multi-tenant cloud systems, and high-throughput ERPs architected in Rajshahi for ambitious organizations worldwide.',
    ctaLabel: 'Explore Software',
    ctaTo: '/software-development',
    image: '/assets/images/blog_rajshahi_tech_office.webp',
    accent: '#00c2a8',
    tag: 'CORE ENGINEERING',
  },
  {
    id: 'applied-ai',
    overline: 'APPLIED ARTIFICIAL INTELLIGENCE',
    title: 'Applied AI Solutions',
    description:
      'Autonomous agent workflows, multilingual customer support chatbots, and high-accuracy OCR document intelligence built for measurable ROI.',
    ctaLabel: 'Explore AI Lab',
    ctaTo: '/ai-solutions',
    image: '/assets/images/blog_applied_ai_developer.webp',
    accent: '#9333ea',
    tag: 'AI & AUTOMATION',
  },
  {
    id: 'fabpharma',
    overline: 'HEALTHCARE & PHARMACY SAAS',
    title: 'FabPharma Healthcare ERP',
    description:
      'Multi-branch pharmacy POS, batch-expiry intelligence, and supplier ledger automation powering modern healthcare retail across Bangladesh.',
    ctaLabel: 'Explore FabPharma',
    ctaTo: '/products/fabpharma',
    image: '/assets/images/blog_bangladesh_engineers.webp',
    accent: '#0284c7',
    tag: 'FLAGSHIP SAAS',
  },
  {
    id: 'repairsoft',
    overline: 'WORKSHOP & HARDWARE OS',
    title: 'RepairSoft Workshop OS',
    description:
      'Purpose-built cloud OS for mobile repair labs and hardware distributors with SMD IC inventory, commission splits, and WhatsApp alerts.',
    ctaLabel: 'Explore RepairSoft',
    ctaTo: '/products/repairsoft',
    image: '/assets/images/cs_gkiti_lab.webp',
    accent: '#d97706',
    tag: 'WORKSHOP OS',
  },
]

const activeIndex = ref(0)
const previewIndex = ref(1)
const isAnimating = ref(false)
const isPaused = ref(false)

const heroRef = ref<HTMLElement | null>(null)
const frontWorldRef = ref<HTMLElement | null>(null)
const backWorldRef = ref<HTMLElement | null>(null)
const archFrameRef = ref<HTMLElement | null>(null)
const leftTextRef = ref<HTMLElement | null>(null)
const rightTextRef = ref<HTMLElement | null>(null)

const pointerTarget = { x: 0, y: 0 }
const pointerSmooth = { x: 0, y: 0 }
let rafId: number | null = null
let autoTimer: ReturnType<typeof setInterval> | null = null

const currentSlide = computed(() => slides[activeIndex.value]!)
const nextSlide = computed(() => slides[previewIndex.value]!)
const formattedIndex = computed(() => String(activeIndex.value + 1).padStart(2, '0'))
const formattedTotal = computed(() => String(slides.length).padStart(2, '0'))

function enterPortal(targetIdx: number) {
  const normalized = (targetIdx + slides.length) % slides.length
  if (isAnimating.value || normalized === activeIndex.value) return
  if (!frontWorldRef.value || !backWorldRef.value) return

  isAnimating.value = true
  previewIndex.value = normalized

  const tl = gsap.timeline({
    onComplete: () => {
      // Swap active slide to the world we just flew into
      activeIndex.value = normalized
      previewIndex.value = (normalized + 1) % slides.length

      // Reset front world & arch to normal scale, then smoothly reveal the new arch & text
      gsap.set(frontWorldRef.value, { scale: 1, opacity: 1, clearProps: 'filter' })
      gsap.set(backWorldRef.value, { scale: 1.14 })

      if (archFrameRef.value) {
        gsap.fromTo(
          archFrameRef.value,
          { opacity: 0, scale: 0.86 },
          { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }
        )
      }

      if (leftTextRef.value && rightTextRef.value) {
        gsap.fromTo(
          [leftTextRef.value, rightTextRef.value],
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' }
        )
      }

      isAnimating.value = false
    },
  })

  // Text glides outward as camera rushes forward
  if (leftTextRef.value && rightTextRef.value) {
    tl.to(
      [leftTextRef.value, rightTextRef.value],
      {
        opacity: 0,
        y: -14,
        scale: 1.04,
        duration: 0.35,
        ease: 'power2.in',
      },
      0
    )
  }

  // Front world + 3D arch cutout literally zoom past the camera (you fly INSIDE the arch)
  tl.to(
    frontWorldRef.value,
    {
      scale: 7.2,
      opacity: 0,
      duration: 1.05,
      ease: 'power3.inOut',
      force3D: true,
    },
    0
  )

  // Arch bezel fades slightly earlier as it passes your peripheral vision
  if (archFrameRef.value) {
    tl.to(
      archFrameRef.value,
      {
        opacity: 0,
        duration: 0.55,
        ease: 'power2.in',
      },
      0.35
    )
  }

  // Back world (already visible inside the portal!) eases into full 1:1 scale
  tl.to(
    backWorldRef.value,
    {
      scale: 1,
      duration: 1.05,
      ease: 'power3.inOut',
      force3D: true,
    },
    0
  )
}

function nextPortal() {
  enterPortal((activeIndex.value + 1) % slides.length)
}

function prevPortal() {
  enterPortal((activeIndex.value - 1 + slides.length) % slides.length)
}

function onPointerMove(e: PointerEvent) {
  if (!heroRef.value) return
  const rect = heroRef.value.getBoundingClientRect()
  pointerTarget.x = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2))
  pointerTarget.y = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2))
}

function onPointerLeave() {
  pointerTarget.x = 0
  pointerTarget.y = 0
}

function tickParallax() {
  pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * 0.08
  pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * 0.08

  if (!isAnimating.value) {
    if (backWorldRef.value) {
      gsap.set(backWorldRef.value, {
        x: pointerSmooth.x * 18,
        y: pointerSmooth.y * 18,
      })
    }
    if (archFrameRef.value) {
      gsap.set(archFrameRef.value, {
        rotateY: pointerSmooth.x * 8,
        rotateX: pointerSmooth.y * -6,
        transformPerspective: 1100,
      })
    }
  }
  rafId = requestAnimationFrame(tickParallax)
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowRight') nextPortal()
  else if (e.key === 'ArrowLeft') prevPortal()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  rafId = requestAnimationFrame(tickParallax)
  autoTimer = setInterval(() => {
    if (!isPaused.value && !isAnimating.value) {
      nextPortal()
    }
  }, 5500)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (rafId) cancelAnimationFrame(rafId)
  if (autoTimer) clearInterval(autoTimer)
})
</script>

<template>
  <section
    ref="heroRef"
    aria-label="Fabneon Capabilities Portal Hero"
    class="portal-hero relative min-h-[calc(100vh-72px)] w-full overflow-hidden flex flex-col justify-between select-none"
    @mouseleave="onPointerLeave()"
    @pointermove="onPointerMove"
  >
    <!-- ══════════ LAYER 0: BACK WORLD (Visible through the portal hole; becomes new world) ══════════ -->
    <div
      ref="backWorldRef"
      class="absolute inset-0 z-0 pointer-events-none will-change-transform"
      style="transform: scale(1.14)"
    >
      <img
        :key="nextSlide.id"
        :src="nextSlide.image"
        :alt="nextSlide.title"
        class="h-full w-full object-cover object-center"
      />
      <div class="portal-back-scrim absolute inset-0" />
    </div>

    <!-- ══════════ LAYER 1: FRONT WORLD WITH REAL ARCH CUTOUT + 3D ARCHWAY ══════════ -->
    <div
      ref="frontWorldRef"
      class="portal-front-layer absolute inset-0 z-10 pointer-events-none will-change-transform"
      style="transform-origin: 50% 50%"
    >
      <!-- Masked Front Scene (has literal transparent arch hole in the center!) -->
      <div class="portal-masked-scene absolute inset-0">
        <img
          :key="currentSlide.id"
          :src="currentSlide.image"
          :alt="currentSlide.title"
          class="h-full w-full object-cover object-center"
        />
        <div class="portal-front-scrim absolute inset-0" />
      </div>

      <!-- Realistic 3D Architectural Archway Framing the Cutout -->
      <div
        ref="archFrameRef"
        class="portal-arch-shell pointer-events-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
        role="button"
        tabindex="0"
        :aria-label="`Enter portal to ${nextSlide.title}`"
        @click="nextPortal"
        @keydown.enter.space.prevent="nextPortal"
      >
        <!-- Outer 3D Beveled Stone/Metallic Frame -->
        <div
          class="portal-arch-bevel absolute -inset-[16px] rounded-t-full rounded-b-[26px]"
          :style="{
            boxShadow: `0 28px 70px rgba(0,0,0,0.5), 0 0 45px -8px ${nextSlide.accent}66`,
          }"
        />

        <!-- Inner 3D Recessed Doorway Jamb (gives physical wall thickness) -->
        <div
          class="portal-arch-jamb absolute -inset-[3px] rounded-t-full rounded-b-[18px]"
          :style="{
            borderColor: `${nextSlide.accent}88`,
            boxShadow: `inset 0 18px 36px rgba(0,0,0,0.75), inset 0 -18px 36px rgba(0,0,0,0.75), 0 0 24px ${nextSlide.accent}55`,
          }"
        />

        <!-- Interactive Label Floating Inside Bottom of the Open Portal -->
        <div class="pointer-events-none absolute inset-x-4 bottom-5 flex flex-col items-center text-center">
          <span
            class="mb-1 text-[10px] font-bold uppercase tracking-[0.24em] drop-shadow"
            :style="{ color: nextSlide.accent }"
          >
            Next Portal
          </span>
          <span class="text-sm font-bold text-white drop-shadow-md sm:text-base">
            {{ nextSlide.title }}
          </span>
          <span class="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/50 px-3.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
            Step Inside
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
        </div>
      </div>
    </div>

    <!-- ══════════ LAYER 2: TOP TELEMETRY BAR ══════════ -->
    <div class="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-6 sm:px-8">
      <div class="portal-pill inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 backdrop-blur-md">
        <span
          class="h-2 w-2 rounded-full transition-colors duration-500"
          :style="{ backgroundColor: currentSlide.accent, boxShadow: `0 0 12px ${currentSlide.accent}` }"
        />
        <span class="portal-text text-[11px] font-semibold uppercase tracking-[0.2em]">
          Fabneon Technologies · {{ currentSlide.tag }}
        </span>
      </div>

      <div class="portal-pill hidden sm:inline-flex items-center gap-3 rounded-full px-3.5 py-1.5 text-[11px] font-mono tracking-[0.18em] backdrop-blur-md">
        <span class="portal-text-muted">RAJSHAHI HQ</span>
        <span class="opacity-35">/</span>
        <span class="portal-text-muted">GLOBAL DELIVERY</span>
      </div>
    </div>

    <!-- ══════════ LAYER 2: LEFT & RIGHT ASYMMETRIC OVERLAYS ══════════ -->
    <div class="pointer-events-none relative z-20 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-end gap-6 px-5 py-6 sm:px-8 lg:grid-cols-12 lg:items-center">
      <!-- Left Column -->
      <div ref="leftTextRef" class="pointer-events-auto flex flex-col items-start lg:col-span-4">
        <div class="portal-content-card rounded-2xl p-5 backdrop-blur-md lg:bg-transparent lg:p-0 lg:backdrop-blur-none lg:border-none lg:shadow-none">
          <p
            class="mb-2.5 text-[11px] font-bold uppercase tracking-[0.26em]"
            :style="{ color: currentSlide.accent }"
          >
            {{ currentSlide.overline }}
          </p>

          <h1 class="portal-text text-3xl font-extrabold leading-[1.06] tracking-tight sm:text-4xl lg:text-[3.15rem]">
            {{ currentSlide.title }}
          </h1>

          <div class="mt-5 flex items-center gap-4">
            <div class="font-mono text-sm tracking-widest">
              <span class="portal-text text-lg font-bold">{{ formattedIndex }}</span>
              <span class="portal-text-muted mx-1.5 opacity-60">/</span>
              <span class="portal-text-muted">{{ formattedTotal }}</span>
            </div>
            <div class="portal-progress-track h-[2px] w-24 overflow-hidden rounded-full">
              <div
                class="h-full transition-all duration-500"
                :style="{
                  width: `${((activeIndex + 1) / slides.length) * 100}%`,
                  backgroundColor: currentSlide.accent,
                }"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Spacer for Center Portal Arch -->
      <div class="hidden lg:block lg:col-span-4" />

      <!-- Right Column -->
      <div ref="rightTextRef" class="pointer-events-auto flex flex-col items-start lg:col-span-4 lg:pl-6">
        <div class="portal-content-card rounded-2xl p-5 backdrop-blur-md lg:bg-transparent lg:p-0 lg:backdrop-blur-none lg:border-none lg:shadow-none">
          <p class="portal-text-muted text-sm leading-relaxed sm:text-base">
            {{ currentSlide.description }}
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <NuxtLink
              :to="currentSlide.ctaTo"
              class="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5"
              :style="{
                backgroundColor: currentSlide.accent,
                boxShadow: `0 10px 28px -6px ${currentSlide.accent}88`,
              }"
            >
              {{ currentSlide.ctaLabel }}
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </NuxtLink>

            <a
              href="#quote"
              class="portal-pill portal-text inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold backdrop-blur-md transition-all hover:-translate-y-0.5"
            >
              Start a Project
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- ══════════ LAYER 2: BOTTOM CONTROL BAR ══════════ -->
    <div class="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pb-7 pt-2 sm:px-8">
      <!-- Slide Dots -->
      <div class="flex items-center gap-2.5" role="tablist" aria-label="Capability slides">
        <button
          v-for="(slide, idx) in slides"
          :key="slide.id"
          type="button"
          role="tab"
          :aria-selected="idx === activeIndex"
          :aria-label="`Go to ${slide.title}`"
          class="h-2.5 cursor-pointer rounded-full transition-all duration-300"
          :class="idx === activeIndex ? 'w-8' : 'portal-dot w-2.5'"
          :style="idx === activeIndex ? { backgroundColor: currentSlide.accent } : undefined"
          @click="enterPortal(idx)"
        />
      </div>

      <!-- Center Portal Controls -->
      <div class="flex items-center gap-2">
        <button
          type="button"
          aria-label="Previous capability"
          class="portal-pill portal-text flex h-10 w-10 cursor-pointer items-center justify-center rounded-full backdrop-blur-md transition hover:scale-105"
          @click="prevPortal"
        >
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          type="button"
          aria-label="Enter next capability portal"
          class="portal-pill portal-text flex h-11 w-11 cursor-pointer items-center justify-center rounded-full backdrop-blur-md transition hover:scale-110"
          @click="nextPortal"
        >
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>
      </div>

      <!-- Right Quick Reach Links -->
      <div class="hidden sm:flex items-center gap-3 text-xs font-medium">
        <a
          v-if="whatsappUrl"
          :href="whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="portal-pill portal-text rounded-full px-3.5 py-1.5 backdrop-blur-md transition hover:border-emerald-500/60"
        >
          WhatsApp
        </a>
        <a
          v-if="cleanPhone"
          :href="`tel:${cleanPhone}`"
          class="portal-pill portal-text rounded-full px-3.5 py-1.5 backdrop-blur-md transition"
        >
          Call
        </a>
        <a
          v-if="settings.company?.social?.linkedin"
          :href="settings.company.social.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="portal-pill portal-text rounded-full px-3.5 py-1.5 backdrop-blur-md transition hover:border-sky-500/60"
        >
          LinkedIn
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ══════════ RESPONSIVE PORTAL ARCH DIMENSIONS ══════════ */
.portal-hero {
  --arch-w: 220px;
  --arch-h: 315px;

  /* Dark Mode Defaults */
  --ph-bg: #050811;
  --ph-text: #f8fafc;
  --ph-text-muted: #e2e8f0;
  --ph-glass: rgba(10, 15, 28, 0.58);
  --ph-glass-border: rgba(255, 255, 255, 0.2);
  --ph-dot-bg: rgba(255, 255, 255, 0.35);
  --ph-progress-bg: rgba(255, 255, 255, 0.2);
  --ph-bevel-bg: linear-gradient(145deg, #2d3752 0%, #0b101d 48%, #1c253d 100%);
  --ph-front-scrim:
    linear-gradient(90deg, rgba(5, 8, 17, 0.88) 0%, rgba(5, 8, 17, 0.32) 45%, rgba(5, 8, 17, 0.32) 55%, rgba(5, 8, 17, 0.88) 100%),
    linear-gradient(180deg, rgba(5, 8, 17, 0.45) 0%, rgba(5, 8, 17, 0.12) 45%, rgba(5, 8, 17, 0.72) 100%);
  --ph-back-scrim: linear-gradient(180deg, rgba(5, 8, 17, 0.15) 0%, rgba(5, 8, 17, 0.35) 55%, rgba(5, 8, 17, 0.88) 100%);
  background-color: var(--ph-bg);
  color: var(--ph-text);
}

@media (min-width: 640px) {
  .portal-hero {
    --arch-w: 270px;
    --arch-h: 387px;
  }
}

@media (min-width: 1024px) {
  .portal-hero {
    --arch-w: 300px;
    --arch-h: 430px;
  }
}

/* Light Mode Overrides */
:global([data-theme='light']) .portal-hero {
  --ph-bg: #eef2f6;
  --ph-text: #0f172a;
  --ph-text-muted: #1e293b;
  --ph-glass: rgba(255, 255, 255, 0.78);
  --ph-glass-border: rgba(15, 23, 42, 0.14);
  --ph-dot-bg: rgba(15, 23, 42, 0.28);
  --ph-progress-bg: rgba(15, 23, 42, 0.16);
  --ph-bevel-bg: linear-gradient(145deg, #ffffff 0%, #cbd5e1 52%, #f8fafc 100%);
  --ph-front-scrim:
    linear-gradient(90deg, rgba(248, 250, 252, 0.9) 0%, rgba(248, 250, 252, 0.22) 44%, rgba(248, 250, 252, 0.22) 56%, rgba(248, 250, 252, 0.9) 100%),
    linear-gradient(180deg, rgba(248, 250, 252, 0.45) 0%, rgba(248, 250, 252, 0.08) 50%, rgba(248, 250, 252, 0.72) 100%);
  --ph-back-scrim: linear-gradient(180deg, rgba(15, 23, 42, 0.08) 0%, rgba(15, 23, 42, 0.25) 55%, rgba(15, 23, 42, 0.78) 100%);
}

/* ══════════ TRUE ARCH-SHAPED TRANSPARENT CUTOUT MASK ══════════ */
.portal-masked-scene {
  -webkit-mask-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 430'%3E%3Cpath d='M0,150 A150,150 0 0,1 300,150 L300,414 A16,16 0 0,1 284,430 L16,430 A16,16 0 0,1 0,414 Z' fill='%23fff'/%3E%3C/svg%3E"),
    linear-gradient(#fff, #fff);
  -webkit-mask-size: var(--arch-w) var(--arch-h), 100% 100%;
  -webkit-mask-position: center center, center center;
  -webkit-mask-repeat: no-repeat, no-repeat;
  -webkit-mask-composite: xor;

  mask-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 430'%3E%3Cpath d='M0,150 A150,150 0 0,1 300,150 L300,414 A16,16 0 0,1 284,430 L16,430 A16,16 0 0,1 0,414 Z' fill='%23fff'/%3E%3C/svg%3E"),
    linear-gradient(#fff, #fff);
  mask-size: var(--arch-w) var(--arch-h), 100% 100%;
  mask-position: center center, center center;
  mask-repeat: no-repeat, no-repeat;
  mask-composite: exclude;
}

/* ══════════ 3D ARCHWAY SHELL MATCHING CUTOUT EXACTLY ══════════ */
.portal-arch-shell {
  width: var(--arch-w);
  height: var(--arch-h);
  transform-style: preserve-3d;
}

.portal-arch-bevel {
  background: var(--ph-bevel-bg);
  -webkit-mask-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 430'%3E%3Cpath d='M0,150 A150,150 0 0,1 300,150 L300,414 A16,16 0 0,1 284,430 L16,430 A16,16 0 0,1 0,414 Z' fill='%23fff'/%3E%3C/svg%3E"),
    linear-gradient(#fff, #fff);
  -webkit-mask-size: var(--arch-w) var(--arch-h), 100% 100%;
  -webkit-mask-position: center center, center center;
  -webkit-mask-repeat: no-repeat, no-repeat;
  -webkit-mask-composite: xor;

  mask-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 430'%3E%3Cpath d='M0,150 A150,150 0 0,1 300,150 L300,414 A16,16 0 0,1 284,430 L16,430 A16,16 0 0,1 0,414 Z' fill='%23fff'/%3E%3C/svg%3E"),
    linear-gradient(#fff, #fff);
  mask-size: var(--arch-w) var(--arch-h), 100% 100%;
  mask-position: center center, center center;
  mask-repeat: no-repeat, no-repeat;
  mask-composite: exclude;
}

.portal-arch-jamb {
  border-width: 2px;
  border-style: solid;
  transform: translateZ(-12px);
}

.portal-text {
  color: var(--ph-text);
}
.portal-text-muted {
  color: var(--ph-text-muted);
}
.portal-pill {
  background: var(--ph-glass);
  border: 1px solid var(--ph-glass-border);
}
.portal-content-card {
  background: var(--ph-glass);
  border: 1px solid var(--ph-glass-border);
}
.portal-dot {
  background-color: var(--ph-dot-bg);
}
.portal-progress-track {
  background-color: var(--ph-progress-bg);
}
.portal-front-scrim {
  background: var(--ph-front-scrim);
}
.portal-back-scrim {
  background: var(--ph-back-scrim);
}
</style>
