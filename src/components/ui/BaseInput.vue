<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: [String, Number],
  label: String,
  type: {
    type: String,
    default: 'text'
  },
  placeholder: String,
  readonly: Boolean,
  step: String,
  min: [String, Number],
  max: [String, Number]
})

const emit = defineEmits(['update:modelValue'])

const valor = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})
</script>

<template>
  <div class="mb-4">
    <label v-if="label" class="block text-xs text-text-muted mb-2 uppercase tracking-wide">
      {{ label }}
    </label>
    <input
      v-model="valor"
      :type="type"
      :placeholder="placeholder"
      :readonly="readonly"
      :step="step"
      :min="min"
      :max="max"
      class="bg-bg-primary border-2 border-border rounded-xl px-4 py-3 text-text text-sm transition-all duration-200 w-full focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(78,204,163,0.1)]"
      :class="[
        readonly && 'bg-bg-card cursor-not-allowed',
        type === 'number' && 'w-[120px] text-center'
      ]"
    />
  </div>
</template>
