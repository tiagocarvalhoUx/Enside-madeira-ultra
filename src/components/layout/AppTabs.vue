<script setup>
import { computed } from 'vue'
import { useCarrinhoStore } from '../../stores/carrinho'

const props = defineProps({
  modelValue: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:modelValue'])

const carrinho = useCarrinhoStore()

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'parametros', label: 'Parâmetros', icon: '⚙️' },
  { id: 'compra-venda', label: 'Compra & Venda', icon: '💰' },
  { id: 'simulador', label: 'Simulador', icon: '🧮' },
  { id: 'carrinho', label: 'Carrinho', icon: '🛒', badge: true },
  { id: 'relatorios', label: 'Relatórios', icon: '📈' }
]

const tabAtiva = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const selecionarTab = (tabId) => {
  tabAtiva.value = tabId
}
</script>

<template>
  <div class="flex gap-1.5 mb-5 flex-wrap bg-bg-secondary p-2.5 rounded-xl">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      @click="selecionarTab(tab.id)"
      class="px-4 py-3 border-none rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer"
      :class="tabAtiva === tab.id
        ? 'bg-accent text-bg-primary shadow-lg shadow-accent/30'
        : 'bg-transparent text-text-muted hover:bg-bg-card hover:text-text'"
    >
      <span class="text-base">{{ tab.icon }}</span>
      <span>{{ tab.label }}</span>
      <span
        v-if="tab.badge && carrinho.totalItems > 0"
        class="bg-danger text-white text-xs px-2 py-0.5 rounded-full min-w-[20px] text-center"
      >
        {{ carrinho.totalItems }}
      </span>
    </button>
  </div>
</template>
