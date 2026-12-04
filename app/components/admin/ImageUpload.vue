<script setup lang="ts">
const props = defineProps<{ modelValue?: string | null; label?: string }>()
const emit = defineEmits(['update:modelValue'])
const toast = useToast()
const uploading = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

const handleFile = async (e: Event) => {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  uploading.value = true
  try {
    const fd = new FormData()
    fd.append('file', file)
    const res = await $fetch<any>('/api/admin/upload', { method: 'POST', body: fd })
    if (res.url) {
      emit('update:modelValue', res.url)
      toast.success('Uploaded & optimized to WebP!')
    }
  } catch (err: any) {
    toast.error(err?.data?.message || 'Upload failed')
  } finally {
    uploading.value = false
    input.value = ''
  }
}
</script>

<template>
  <div class="space-y-2">
    <div class="flex items-center gap-3">
      <input
        type="text"
        :value="modelValue || ''"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        placeholder="/assets/images/... or upload WebP"
        class="form-control flex-1 text-xs"
      />
      <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="handleFile" />
      <button type="button" @click="fileInput?.click()" :disabled="uploading" class="btn btn-secondary text-xs py-2 px-3 flex-shrink-0 cursor-pointer">
        {{ uploading ? 'Optimizing...' : 'Upload Image' }}
      </button>
    </div>
    <img v-if="modelValue" :src="modelValue" alt="Preview" class="h-24 rounded-lg object-cover border border-[var(--admin-border)]" />
  </div>
</template>
