<script setup>
import { useNotificacao } from '../../composables/useNotificacao'

const { mostrarNotificacao, mensagemNotificacao, tipoNotificacao } = useNotificacao()
</script>

<template>
  <Transition name="slide">
    <div
      v-if="mostrarNotificacao"
      class="fixed top-20 right-5 px-6 py-4 rounded-xl shadow-lg z-[1000] animate-slide-in flex items-center gap-2"
      :class="{
        'bg-success text-white': tipoNotificacao === 'success',
        'bg-danger text-white': tipoNotificacao === 'error',
        'bg-warning text-bg-primary': tipoNotificacao === 'warning',
        'bg-accent text-bg-primary': tipoNotificacao === 'info'
      }"
    >
      <span class="text-lg">
        {{ tipoNotificacao === 'success' ? '💾' : tipoNotificacao === 'error' ? '❌' : tipoNotificacao === 'warning' ? '⚠️' : 'ℹ️' }}
      </span>
      {{ mensagemNotificacao }}
    </div>
  </Transition>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(400px);
  opacity: 0;
}
</style>
