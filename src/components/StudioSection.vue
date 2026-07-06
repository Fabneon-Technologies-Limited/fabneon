<script setup lang="ts">
import { capabilities, processSteps, team } from '../data/site'
</script>

<template>
  <section id="capabilities" class="capabilities-section">
    <div class="site-container">
      <header class="section-heading reveal">
        <div>
          <span class="section-kicker">What we bring</span>
          <h2>Strategy, design, and engineering—<em>in one room.</em></h2>
        </div>
        <p>
          Fewer handoffs. Clearer decisions. A small cross-functional team stays close to the problem from first sketch to release.
        </p>
      </header>

      <div class="capability-grid">
        <article
          v-for="capability in capabilities"
          :key="capability.number"
          class="capability-card reveal"
          :class="`capability-card--${capability.accent}`"
        >
          <div class="capability-topline">
            <span>{{ capability.number }}</span>
            <span class="capability-spark">✦</span>
          </div>
          <h3>{{ capability.title }}</h3>
          <p>{{ capability.description }}</p>
          <small>{{ capability.note }}</small>
        </article>
      </div>

      <div class="process-block reveal">
        <div class="process-intro">
          <span class="section-kicker">The working rhythm</span>
          <h2>Serious process.<br /><em>Zero theatre.</em></h2>
          <p>You see the work early, make decisions with context, and always know what comes next.</p>
        </div>
        <ol class="process-list">
          <li v-for="step in processSteps" :key="step.number">
            <span class="process-number">{{ step.number }}</span>
            <div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.description }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>

  <section id="studio" class="studio-section">
    <div class="site-container">
      <div class="studio-intro reveal">
        <span class="section-kicker section-kicker--light">The people behind the pixels</span>
        <h2>Small enough to care.<br /><em>Experienced enough to deliver.</em></h2>
        <div class="studio-intro-copy">
          <p>
            Fabneon is a hands-on product and engineering studio in Rajshahi. The people you meet are the people thinking, designing, and building alongside you.
          </p>
          <a class="text-link text-link--light" href="#contact">Meet us through a project <span>→</span></a>
        </div>
      </div>

      <div class="team-track" aria-label="Fabneon team">
        <article v-for="(member, index) in team" :key="member.name" class="team-card reveal">
          <div class="team-photo">
            <img :src="member.image" :alt="member.name" loading="lazy" />
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
          </div>
          <h3>{{ member.name }}</h3>
          <p>{{ member.role }}</p>
        </article>
      </div>

      <div class="studio-belief reveal">
        <span>Our belief</span>
        <blockquote>
          “The best business software should feel less like software—and more like the clearest way to get something done.”
        </blockquote>
      </div>
    </div>
  </section>
</template>
