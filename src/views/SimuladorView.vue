<script setup>
import { useSimulador } from '../composables/useSimulador'
import { useCarrinhoStore } from '../stores/carrinho'
import { useNotificacao } from '../composables/useNotificacao'
import { BaseCard, BaseButton, BaseSelect, BaseInput, ResultCard } from '../components/ui'
import { formatarMoeda, formatarNumero } from '../utils/formatters'

const {
  bitolaId,
  quantidade,
  unidade,
  umidade,
  bitolasSelecionaveis,
  bitolaAtual,
  resultado,
  limpar,
  obterDadosParaCarrinho
} = useSimulador()

const carrinho = useCarrinhoStore()
const { mostrar } = useNotificacao()

const unidadesOptions = [
  { value: 'st', label: 'st (metro estéreo)' },
  { value: 'm3', label: 'm³ (metro cúbico)' },
  { value: 'pc', label: 'Peças' },
  { value: 'ml', label: 'ml (metro linear)' }
]

const umidadeOptions = [
  { value: 'verde', label: 'Verde' },
  { value: 'seca', label: 'Seca' },
  { value: 'murcha', label: 'Murcha' }
]

const bitolaOptions = bitolasSelecionaveis.value.map(b => ({
  value: b.id,
  label: b.nome
}))

const adicionarAoCarrinho = () => {
  const dados = obterDadosParaCarrinho()
  if (dados) {
    carrinho.adicionar(dados)
    mostrar('Item adicionado ao carrinho!', 'success')
    limpar()
  } else {
    mostrar('Selecione uma bitola e quantidade primeiro', 'warning')
  }
}
</script>

<template>
  <div class="animate-fade-in">
    <BaseCard title="Simulador de Cotação" icon="🧮">
      <!-- Inputs -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <BaseSelect
          v-model="bitolaId"
          label="Bitola"
          :options="bitolaOptions"
          placeholder="Selecione..."
        />

        <BaseInput
          v-model.number="quantidade"
          label="Quantidade"
          type="number"
          min="1"
        />

        <BaseSelect
          v-model="unidade"
          label="Unidade"
          :options="unidadesOptions"
        />

        <BaseSelect
          v-model="umidade"
          label="Umidade"
          :options="umidadeOptions"
        />
      </div>

      <!-- Botões -->
      <div class="flex gap-3 flex-wrap mb-8">
        <BaseButton icon="🛒" @click="adicionarAoCarrinho">
          Adicionar ao Carrinho
        </BaseButton>
        <BaseButton variant="secondary" icon="🔄" @click="limpar">
          Limpar
        </BaseButton>
      </div>

      <!-- Resultados -->
      <div v-if="resultado && bitolaAtual" class="bg-gradient-to-br from-bg-card to-bg-secondary p-8 rounded-2xl border border-border">
        <h3 class="text-xl font-bold text-accent mb-6 flex items-center gap-2">
          <span>📊</span> Resultado da Simulação
        </h3>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
          <ResultCard label="Peças" :value="formatarNumero(resultado.pecas, 0)" icon="📦" />
          <ResultCard label="Metro Estéreo (st)" :value="formatarNumero(resultado.st, 3)" icon="📐" />
          <ResultCard label="Metro Cúbico (m³)" :value="formatarNumero(resultado.m3, 3)" icon="📏" />
          <ResultCard label="Metro Linear (ml)" :value="formatarNumero(resultado.ml, 1)" icon="📍" />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <ResultCard label="Peso Verde (kg)" :value="formatarNumero(resultado.pesoVerde, 0)" icon="🌿" />
          <ResultCard label="Peso Seco (kg)" :value="formatarNumero(resultado.pesoSeco, 0)" icon="🪵" />
          <ResultCard label="Peso Murcha (kg)" :value="formatarNumero(resultado.pesoMurcha, 0)" icon="🍂" />
        </div>

        <div class="bg-accent/20 p-6 rounded-xl border border-accent/40">
          <div class="text-center">
            <div class="text-sm text-text-muted mb-2">💰 VALOR TOTAL</div>
            <div class="text-4xl font-bold text-accent">
              {{ formatarMoeda(resultado.valorTotal) }}
            </div>
            <div class="text-sm text-text-muted mt-2">
              {{ formatarMoeda(resultado.valorPorPeca) }}/peça × {{ formatarNumero(resultado.pecas, 0) }} peças
            </div>
          </div>
        </div>
      </div>

      <!-- Estado vazio -->
      <div v-else class="text-center py-12 text-text-muted">
        <div class="text-5xl mb-4">🧮</div>
        <p>Selecione uma bitola e quantidade para simular</p>
      </div>
    </BaseCard>
  </div>
</template>
