<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  email: '',
  company: '',
  projectType: '',
  message: '',
})

const formStatus = ref('')

const submitBrief = () => {
  const subject = encodeURIComponent(`Project inquiry from ${form.name}${form.company ? ` at ${form.company}` : ''}`)
  const body = encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || 'Not provided'}\nProject type: ${form.projectType || 'Not selected'}\n\nProject context:\n${form.message}`,
  )
  formStatus.value = 'Opening your email app with the project brief…'
  window.location.href = `mailto:business@fabneon.com?subject=${subject}&body=${body}`
}
</script>

<template>
  <section id="contact" class="contact-section">
    <div class="contact-glow"></div>
    <div class="site-container contact-layout">
      <div class="contact-copy reveal">
        <span class="section-kicker section-kicker--light">Start a conversation</span>
        <h2>Bring us the messy version.</h2>
        <p class="contact-lead">
          You don’t need a polished brief. Tell us where the friction is, what better would look like, and what you already know.
        </p>
        <div class="contact-direct">
          <span>Prefer email or a call?</span>
          <a href="mailto:business@fabneon.com">business@fabneon.com</a>
          <a href="tel:+8801569149839">+880 1569-149839</a>
        </div>
        <div class="contact-promise">
          <span class="promise-mark">✦</span>
          <p>A thoughtful first conversation. No aggressive sales script.</p>
        </div>
      </div>

      <form class="project-form reveal" @submit.prevent="submitBrief">
        <div class="form-heading">
          <span>Project brief</span>
          <small>Usually takes 3 minutes</small>
        </div>

        <div class="form-row">
          <label>
            <span>Your name</span>
            <input v-model.trim="form.name" type="text" name="name" autocomplete="name" placeholder="Jane Smith" required />
          </label>
          <label>
            <span>Work email</span>
            <input v-model.trim="form.email" type="email" name="email" autocomplete="email" placeholder="jane@company.com" required />
          </label>
        </div>

        <div class="form-row">
          <label>
            <span>Company <small>Optional</small></span>
            <input v-model.trim="form.company" type="text" name="company" autocomplete="organization" placeholder="Company name" />
          </label>
          <label>
            <span>What are we making?</span>
            <select v-model="form.projectType" name="projectType">
              <option value="" disabled>Select one</option>
              <option>Custom business software</option>
              <option>ERP or operational system</option>
              <option>New digital product</option>
              <option>Existing product redesign</option>
              <option>Not sure yet</option>
            </select>
          </label>
        </div>

        <label>
          <span>What should we know?</span>
          <textarea
            v-model.trim="form.message"
            name="message"
            rows="5"
            placeholder="A few sentences about the problem, users, or opportunity…"
            required
          ></textarea>
        </label>

        <button class="button button--form" type="submit">
          Send the brief
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 6l4 4-4 4" /></svg>
        </button>
        <p class="form-note" role="status">{{ formStatus || 'Submitting opens your email app. Your details are not stored on this website.' }}</p>
      </form>
    </div>
  </section>
</template>
