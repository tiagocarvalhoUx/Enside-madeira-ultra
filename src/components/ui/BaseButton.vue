<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary' // primary, secondary, danger
  },
  size: {
    type: String,
    default: 'md' // sm, md, lg
  },
  icon: String,
  disabled: Boolean
})

defineEmits(['click'])
</script>

<template>
  <button
    @click="$emit('click', $event)"
    :disabled="disabled"
    class="border-none rounded-xl cursor-pointer font-semibold transition-all duration-200 inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
    :class="[
      // Variants
      variant === 'primary' && 'bg-accent text-bg-primary hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/40',
      variant === 'secondary' && 'bg-bg-card text-text border border-border hover:bg-bg-secondary hover:border-accent',
      variant === 'danger' && 'bg-danger text-white hover:bg-red-600',
      // Sizes
      size === 'sm' && 'px-4 py-2 text-xs',
      size === 'md' && 'px-6 py-3 text-sm',
      size === 'lg' && 'px-8 py-4 text-base'
    ]"
  >
    <span v-if="icon">{{ icon }}</span>
    <slot></slot>
  </button>
</template>
