<script setup>
import { ref } from 'vue'

const statusOnline = ref(true)
</script>

<template>
  <header class="bg-gradient-to-r from-bg-secondary to-bg-card px-5 py-4 border-b border-border sticky top-0 z-50 shadow-lg">
    <div class="max-w-[1800px] mx-auto flex justify-between items-center flex-wrap gap-4">
      <!-- Logo -->
      <div class="flex items-center gap-3">
        <img
          src="/img/logo-anderson.png"
          alt="Logo Enside Madeiras"
          class="w-12 h-12 object-contain rounded-xl"
        />
        <div>
          <div class="text-xl font-bold text-accent">ENSIDE MADEIRAS ULTRA</div>
          <div class="text-xs text-text-muted">Eucalipto Tratado CCA | Sistema Completo</div>
        </div>
      </div>

      <!-- Status -->
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2 text-xs px-3 py-1.5 bg-bg-primary rounded-full">
          <div
            class="w-2 h-2 rounded-full"
            :class="statusOnline ? 'bg-success shadow-lg shadow-success animate-pulse-custom' : 'bg-danger'"
          ></div>
          <span class="text-text-muted">{{ statusOnline ? 'Sistema Online' : 'Offline' }}</span>
        </div>
      </div>
    </div>
  </header>
</template>
