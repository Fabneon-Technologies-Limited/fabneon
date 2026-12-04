<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue: string | number | null | undefined
  label?: string
  type?: 'text' | 'email' | 'password' | 'url' | 'number' | 'textarea'
  placeholder?: string
  rows?: number
  required?: boolean
  disabled?: boolean
}>(), {
  type: 'text',
  rows: 3,
  required: false,
  disabled: false,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: any): void
}>()

const onInput = (e: Event) => {
  const val = (e.target as HTMLInputElement | HTMLTextAreaElement).value
  emit('update:modelValue', props.type === 'number' ? (val === '' ? null : Number(val)) : val)
}
</script>

<template>
  <div class="form-group mb-0">
    <label v-if="label" class="form-label">
      {{ label }} <span v-if="required" class="text-rose-400">*</span>
    </label>
    <textarea
      v-if="type === 'textarea'"
      :value="modelValue ?? ''"
      :rows="rows"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      @input="onInput"
      class="form-control resize-y"
    ></textarea>
    <input
      v-else
      :type="type"
      :value="modelValue ?? ''"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      @input="onInput"
      class="form-control"
    />
  </div>
</template>
