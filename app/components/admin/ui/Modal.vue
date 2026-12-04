<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue: boolean
  title?: string
  subtitle?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}>(), {
  size: 'md',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const sizeClass = computed(() => {
  switch (props.size) {
    case 'sm': return 'max-w-sm'
    case 'lg': return 'max-w-2xl'
    case 'xl': return 'max-w-4xl'
    default: return 'max-w-lg'
  }
})

const close = () => emit('update:modelValue', false)

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.modelValue) close()
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => window.removeEventListener('keydown', onKeyDown))
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        @click.self="close"
      >
        <div
          class="w-full rounded-2xl border shadow-2xl overflow-hidden my-auto"
          :class="sizeClass"
          style="background: var(--admin-surface, #16181D); border-color: var(--admin-border, #242730); color: var(--admin-text-main, #FFFFFF);"
          role="dialog"
          aria-modal="true"
        >
          <div
            v-if="title || $slots.header"
            class="flex items-start justify-between gap-4 px-6 py-4 border-b"
            style="border-color: var(--admin-border, #242730); background: var(--admin-surface-2, #1C1F26);"
          >
            <slot name="header">
              <div>
                <h3 class="text-lg font-extrabold m-0" style="color: var(--admin-text-main, #FFFFFF);">{{ title }}</h3>
                <p v-if="subtitle" class="text-xs mt-0.5 m-0" style="color: var(--admin-text-muted, #9A9EAB);">{{ subtitle }}</p>
              </div>
            </slot>
            <button
              type="button"
              @click="close"
              aria-label="Close modal"
              class="w-8 h-8 rounded-lg flex items-center justify-center text-lg leading-none cursor-pointer transition-colors hover:bg-white/10"
              style="color: var(--admin-text-muted, #9A9EAB);"
            >
              &times;
            </button>
          </div>

          <div class="p-6 max-h-[75vh] overflow-y-auto">
            <slot />
          </div>

          <div
            v-if="$slots.footer"
            class="px-6 py-4 border-t flex items-center justify-end gap-2.5"
            style="border-color: var(--admin-border, #242730); background: var(--admin-surface-2, #1C1F26);"
          >
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
