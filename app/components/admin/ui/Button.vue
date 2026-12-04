<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  loading?: boolean
  disabled?: boolean
}>(), {
  variant: 'primary',
  size: 'sm',
  type: 'button',
  loading: false,
  disabled: false,
})

const variantClass = computed(() => {
  switch (props.variant) {
    case 'secondary': return 'btn btn-secondary'
    case 'danger': return 'bg-red-500/15 text-red-400 border border-red-500/35 hover:bg-red-500/25 rounded-lg font-semibold inline-flex items-center justify-center gap-1.5 transition-all'
    case 'ghost': return 'btn btn-ghost'
    default: return 'btn btn-primary'
  }
})

const sizeClass = computed(() => {
  switch (props.size) {
    case 'xs': return 'text-xs py-1.5 px-3'
    case 'lg': return 'text-sm py-3 px-6'
    case 'md': return 'text-xs sm:text-sm py-2.5 px-5'
    default: return 'text-xs py-2 px-4'
  }
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
    :class="[variantClass, sizeClass]"
  >
    <svg v-if="loading" class="w-3.5 h-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" stroke-opacity="0.25" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>
    <slot />
  </button>
</template>
