<script setup>
defineProps({
  title: String,
  icon: String
})
</script>

<template>
  <div class="bg-bg-secondary rounded-2xl p-6 border border-border mb-5">
    <div v-if="title" class="flex justify-between items-center mb-5 pb-4 border-b border-border">
      <h2 class="text-lg font-semibold text-text flex items-center gap-2.5">
        <span v-if="icon" class="text-accent">{{ icon }}</span>
        {{ title }}
      </h2>
      <div>
        <slot name="actions"></slot>
      </div>
    </div>
    <slot></slot>
  </div>
</template>
