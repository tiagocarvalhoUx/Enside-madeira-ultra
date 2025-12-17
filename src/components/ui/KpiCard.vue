<script setup>
defineProps({
  title: String,
  value: [String, Number],
  icon: String,
  variant: {
    type: String,
    default: 'default' // default, success, warning, danger
  },
  change: String,
  changeDirection: String // up, down
})
</script>

<template>
  <div
    class="bg-bg-secondary rounded-2xl p-6 border border-border transition-all duration-300 relative overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/20"
  >
    <!-- Top bar -->
    <div
      class="absolute top-0 left-0 right-0 h-1"
      :class="{
        'bg-accent': variant === 'default',
        'bg-success': variant === 'success',
        'bg-warning': variant === 'warning',
        'bg-danger': variant === 'danger'
      }"
    ></div>

    <div class="text-xs text-text-muted uppercase tracking-wider mb-2.5 flex items-center gap-2">
      <span v-if="icon">{{ icon }}</span>
      {{ title }}
    </div>

    <div class="text-4xl font-bold text-text mb-1.5">
      <slot>{{ value }}</slot>
    </div>

    <div
      v-if="change"
      class="text-xs flex items-center gap-1.5"
      :class="{
        'text-success': changeDirection === 'up',
        'text-danger': changeDirection === 'down',
        'text-text-muted': !changeDirection
      }"
    >
      <span v-if="changeDirection === 'up'">↑</span>
      <span v-else-if="changeDirection === 'down'">↓</span>
      {{ change }}
    </div>

    <slot name="content"></slot>
  </div>
</template>
