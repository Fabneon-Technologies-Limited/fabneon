<script setup lang="ts">
export interface SelectOption {
  label: string
  value: string | number | boolean | null
}

const props = withDefaults(defineProps<{
  modelValue: string | number | boolean | null | undefined
  options: (SelectOption | string)[]
  label?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
}>(), {
  required: false,
  disabled: false,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: any): void
}>()

const normalizedOptions = computed<SelectOption[]>(() =>
  props.options.map((opt) => (typeof opt === 'string' ? { label: opt, value: opt } : opt))
)

const onChange = (e: Event) => {
  const raw = (e.target as HTMLSelectElement).value
  const match = normalizedOptions.value.find((o) => String(o.value) === raw)
  emit('update:modelValue', match ? match.value : raw)
}
</script>

<template>
  <div class="form-group mb-0">
    <label v-if="label" class="form-label">
      {{ label }} <span v-if="required" class="text-rose-400">*</span>
    </label>
    <div class="relative">
      <select
        :value="modelValue === null || modelValue === undefined ? '' : String(modelValue)"
        :required="required"
        :disabled="disabled"
        @change="onChange"
        class="form-control appearance-none pr-9 cursor-pointer"
      >
        <option v-if="placeholder" value="">{{ placeholder }}</option>
        <option
          v-for="(opt, idx) in normalizedOptions"
          :key="idx"
          :value="opt.value === null ? '' : String(opt.value)"
        >
          {{ opt.label }}
        </option>
      </select>
      <svg
        class="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-60"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  </div>
</template>
