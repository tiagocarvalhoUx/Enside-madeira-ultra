<script setup>
import { ref } from 'vue'
import { AppHeader, AppTabs, SaveIndicator } from './components/layout'
import {
  DashboardView,
  ParametrosView,
  CompraVendaView,
  SimuladorView,
  CarrinhoView,
  RelatoriosView
} from './views'

const tabAtiva = ref('dashboard')
</script>

<template>
  <div class="min-h-screen bg-bg-primary">
    <!-- Notificação de salvamento -->
    <SaveIndicator />

    <!-- Header -->
    <AppHeader />

    <!-- Container Principal -->
    <div class="max-w-[1800px] mx-auto p-5">
      <!-- Tabs -->
      <AppTabs v-model="tabAtiva" />

      <!-- Painéis -->
      <div class="animate-fade-in">
        <DashboardView v-if="tabAtiva === 'dashboard'" />
        <ParametrosView v-if="tabAtiva === 'parametros'" />
        <CompraVendaView v-if="tabAtiva === 'compra-venda'" />
        <SimuladorView v-if="tabAtiva === 'simulador'" />
        <CarrinhoView v-if="tabAtiva === 'carrinho'" />
        <RelatoriosView v-if="tabAtiva === 'relatorios'" />
      </div>
    </div>
  </div>
</template>
