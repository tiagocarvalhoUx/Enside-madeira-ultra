<script setup>
defineProps({
  variant: {
    type: String,
    default: 'info' // info, success, warning, danger
  },
  icon: String
})
</script>

<template>
  <div
    class="px-5 py-4 rounded-xl mb-5 flex items-center gap-3"
    :class="{
      'bg-accent/10 border border-accent/30 text-accent': variant === 'info',
      'bg-success/10 border border-success/30 text-success': variant === 'success',
      'bg-warning/10 border border-warning/30 text-warning': variant === 'warning',
      'bg-danger/10 border border-danger/30 text-danger': variant === 'danger'
    }"
  >
    <span v-if="icon" class="text-lg">{{ icon }}</span>
    <div>
      <slot></slot>
    </div>
  </div>
</template>
