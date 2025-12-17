<script setup>
defineProps({
  label: String,
  value: [String, Number],
  icon: String
})
</script>

<template>
  <div class="bg-accent/10 p-5 rounded-xl text-center border border-accent/30">
    <div class="text-sm text-text-muted mb-2 flex items-center justify-center gap-2">
      <span v-if="icon">{{ icon }}</span>
      {{ label }}
    </div>
    <div class="text-3xl font-bold text-accent">
      <slot>{{ value }}</slot>
    </div>
  </div>
</template>
