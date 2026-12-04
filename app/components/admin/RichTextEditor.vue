<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue: string
  placeholder?: string
}>(), {
  modelValue: '',
  placeholder: 'Write rich HTML content...',
})
const emit = defineEmits(['update:modelValue'])

const editorRef = ref<HTMLElement | null>(null)
const isHtml = ref(false)

const exec = (cmd: string, val?: string) => {
  if (isHtml.value) return
  document.execCommand(cmd, false, val)
  editorRef.value?.focus()
  sync()
}

const sync = () => {
  if (!isHtml.value && editorRef.value) {
    emit('update:modelValue', editorRef.value.innerHTML)
  }
}

watch(() => props.modelValue, (val) => {
  if (!isHtml.value && editorRef.value && val !== editorRef.value.innerHTML) {
    editorRef.value.innerHTML = val || ''
  }
})

onMounted(() => {
  if (editorRef.value) editorRef.value.innerHTML = props.modelValue || ''
})
</script>

<template>
  <div class="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg)] overflow-hidden">
    <div class="flex flex-wrap items-center gap-1 p-2 border-b border-[var(--admin-border)] bg-[var(--admin-surface-2)]">
      <template v-if="!isHtml">
        <button type="button" @mousedown.prevent="exec('bold')" class="rte-btn font-bold">B</button>
        <button type="button" @mousedown.prevent="exec('italic')" class="rte-btn italic">I</button>
        <button type="button" @mousedown.prevent="exec('underline')" class="rte-btn underline">U</button>
        <button type="button" @mousedown.prevent="exec('formatBlock', 'H2')" class="rte-btn">H2</button>
        <button type="button" @mousedown.prevent="exec('formatBlock', 'H3')" class="rte-btn">H3</button>
        <button type="button" @mousedown.prevent="exec('insertUnorderedList')" class="rte-btn">• List</button>
        <button type="button" @mousedown.prevent="exec('insertOrderedList')" class="rte-btn">1. List</button>
      </template>
      <span v-else class="text-xs font-mono text-[var(--admin-text-muted)] px-2">HTML Source</span>
      <div class="flex-1"></div>
      <button type="button" @click="isHtml = !isHtml" class="rte-btn font-mono text-xs">
        {{ isHtml ? 'Visual Mode' : '</> HTML' }}
      </button>
    </div>

    <textarea
      v-if="isHtml"
      :value="modelValue"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
      rows="10"
      class="w-full p-3 bg-transparent text-xs font-mono text-[var(--admin-text-main)] focus:outline-none"
      :placeholder="placeholder"
    ></textarea>
    <div
      v-else
      ref="editorRef"
      contenteditable="true"
      @input="sync"
      @blur="sync"
      class="min-h-[220px] max-h-[420px] overflow-y-auto p-4 text-sm text-[var(--admin-text-main)] focus:outline-none"
    ></div>
  </div>
</template>

<style scoped>
.rte-btn {
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  font-size: 0.78rem;
  border: 1px solid var(--admin-border);
  background: var(--admin-bg);
  color: var(--admin-text-main);
  cursor: pointer;
}
.rte-btn:hover {
  border-color: var(--admin-primary);
}
</style>
