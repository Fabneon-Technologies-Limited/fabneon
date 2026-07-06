<script setup lang="ts">
import { projects } from '../data/site'
</script>

<template>
  <section id="work" class="work-section">
    <div class="site-container">
      <header class="section-heading section-heading--work reveal">
        <div>
          <span class="section-kicker">Selected systems</span>
          <h2>Software people can<br /><em>actually enjoy using.</em></h2>
        </div>
        <p>
          We design around the work people need to complete—not around feature lists. Here are three types of operational products we know deeply.
        </p>
      </header>

      <div class="project-list">
        <article
          v-for="project in projects"
          :key="project.number"
          class="project-story reveal"
          :class="[`project-story--${project.accent}`]"
        >
          <div class="project-copy">
            <div class="project-meta">
              <span>{{ project.number }}</span>
              <span>{{ project.eyebrow }}</span>
            </div>
            <h3>{{ project.title }}</h3>
            <p>{{ project.summary }}</p>
            <ul class="feature-list" :aria-label="`${project.title} features`">
              <li v-for="feature in project.features" :key="feature">
                <svg viewBox="0 0 18 18" aria-hidden="true"><path d="m4 9 3 3 7-7" /></svg>
                {{ feature }}
              </li>
            </ul>
            <div class="project-tags">
              <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
            </div>
          </div>

          <div class="project-visual">
            <div class="visual-noise"></div>
            <span class="visual-label">Fabneon / {{ project.number }}</span>
            <div class="project-screen">
              <div class="window-bar"><span></span><span></span><span></span></div>
              <img :src="project.image" :alt="`${project.eyebrow} interface`" loading="lazy" />
            </div>
          </div>
        </article>
      </div>

      <div class="work-note reveal">
        <span class="work-note-mark">✦</span>
        <p>
          Have an existing product that feels harder than it should?
          <a href="#contact">Let’s untangle it together.</a>
        </p>
      </div>
    </div>
  </section>
</template>
