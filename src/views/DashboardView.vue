<script setup>
import { computed } from 'vue'
import { useProdutosStore } from '../stores/produtos'
import { useCarrinhoStore } from '../stores/carrinho'
import { KpiCard, BaseCard } from '../components/ui'
import { formatarMoeda, formatarPorcentagem, formatarNumero } from '../utils/formatters'

const produtos = useProdutosStore()
const carrinho = useCarrinhoStore()

// KPIs calculados
const kpis = computed(() => {
  const prods = produtos.produtosCalculados

  const totalBitolas = prods.length
  const margemMedia = prods.reduce((acc, p) => acc + p.margemLucro, 0) / totalBitolas
  const maiorMargem = Math.max(...prods.map(p => p.margemLucro))
  const menorMargem = Math.min(...prods.map(p => p.margemLucro))
  const lucroMedioSt = prods.reduce((acc, p) => acc + p.lucroSt, 0) / totalBitolas

  const produtoMaiorMargem = prods.find(p => p.margemLucro === maiorMargem)
  const produtoMenorMargem = prods.find(p => p.margemLucro === menorMargem)

  return {
    totalBitolas,
    margemMedia,
    maiorMargem,
    menorMargem,
    lucroMedioSt,
    produtoMaiorMargem,
    produtoMenorMargem,
    itensCarrinho: carrinho.totalItems,
    valorCarrinho: carrinho.totalGeral
  }
})

// Insights
const insights = computed(() => {
  const prods = produtos.produtosCalculados
  const insights = []

  // Produtos com boa margem (> 50%)
  const boaMargem = prods.filter(p => p.margemLucro > 50)
  if (boaMargem.length > 0) {
    insights.push({
      type: 'success',
      icon: '💚',
      text: `${boaMargem.length} bitola(s) com margem acima de 50%`
    })
  }

  // Produtos com margem baixa (< 20%)
  const margemBaixa = prods.filter(p => p.margemLucro < 20)
  if (margemBaixa.length > 0) {
    insights.push({
      type: 'warning',
      icon: '⚠️',
      text: `${margemBaixa.length} bitola(s) com margem abaixo de 20%: ${margemBaixa.map(p => p.nome).join(', ')}`
    })
  }

  // Produto mais lucrativo por st
  const maisLucrativo = prods.reduce((a, b) => a.lucroSt > b.lucroSt ? a : b)
  insights.push({
    type: 'info',
    icon: '💰',
    text: `Bitola mais lucrativa por st: ${maisLucrativo.nome} cm (${formatarMoeda(maisLucrativo.lucroSt)}/st)`
  })

  return insights
})
</script>

<template>
  <div class="animate-fade-in">
    <!-- KPIs -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      <KpiCard
        title="Total de Bitolas"
        :value="kpis.totalBitolas"
        icon="📦"
      />
      <KpiCard
        title="Margem Média"
        :value="formatarPorcentagem(kpis.margemMedia)"
        icon="📊"
        :variant="kpis.margemMedia > 30 ? 'success' : kpis.margemMedia > 15 ? 'warning' : 'danger'"
      />
      <KpiCard
        title="Lucro Médio/st"
        :value="formatarMoeda(kpis.lucroMedioSt)"
        icon="💰"
        variant="success"
      />
      <KpiCard
        title="Itens no Carrinho"
        :value="kpis.itensCarrinho"
        icon="🛒"
        :change="kpis.valorCarrinho > 0 ? formatarMoeda(kpis.valorCarrinho) : null"
      />
    </div>

    <!-- Destaques -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
      <KpiCard
        title="Maior Margem"
        icon="🏆"
        variant="success"
      >
        <template #default>
          <span class="text-success">{{ formatarPorcentagem(kpis.maiorMargem) }}</span>
        </template>
        <template #content>
          <div class="mt-2 text-sm text-text-muted">
            Bitola: {{ kpis.produtoMaiorMargem?.nome }} cm
          </div>
        </template>
      </KpiCard>

      <KpiCard
        title="Menor Margem"
        icon="📉"
        variant="warning"
      >
        <template #default>
          <span class="text-warning">{{ formatarPorcentagem(kpis.menorMargem) }}</span>
        </template>
        <template #content>
          <div class="mt-2 text-sm text-text-muted">
            Bitola: {{ kpis.produtoMenorMargem?.nome }} cm
          </div>
        </template>
      </KpiCard>
    </div>

    <!-- Insights -->
    <BaseCard title="Visão Geral" icon="🎯">
      <div class="space-y-3">
        <div
          v-for="(insight, index) in insights"
          :key="index"
          class="flex items-center gap-3 p-4 rounded-xl"
          :class="{
            'bg-success/10 border border-success/30': insight.type === 'success',
            'bg-warning/10 border border-warning/30': insight.type === 'warning',
            'bg-accent/10 border border-accent/30': insight.type === 'info'
          }"
        >
          <span class="text-xl">{{ insight.icon }}</span>
          <span>{{ insight.text }}</span>
        </div>
      </div>
    </BaseCard>

    <!-- Tabela Resumo -->
    <BaseCard title="Resumo por Bitola" icon="📋">
      <div class="overflow-x-auto rounded-xl border border-border">
        <table class="w-full border-collapse">
          <thead>
            <tr>
              <th class="bg-bg-card px-4 py-3 text-left text-xs uppercase text-text-muted">Bitola</th>
              <th class="bg-bg-card px-4 py-3 text-right text-xs uppercase text-text-muted">Custo/st</th>
              <th class="bg-bg-card px-4 py-3 text-right text-xs uppercase text-text-muted">Venda/st</th>
              <th class="bg-bg-card px-4 py-3 text-right text-xs uppercase text-text-muted">Lucro/st</th>
              <th class="bg-bg-card px-4 py-3 text-right text-xs uppercase text-text-muted">Margem</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="prod in produtos.produtosCalculados"
              :key="prod.id"
              class="hover:bg-accent/5 transition-colors"
            >
              <td class="px-4 py-3 border-t border-border font-medium">{{ prod.nome }} cm</td>
              <td class="px-4 py-3 border-t border-border text-right text-text-muted">{{ formatarMoeda(prod.precoCompraSt) }}</td>
              <td class="px-4 py-3 border-t border-border text-right text-success">{{ formatarMoeda(prod.precoVendaSt) }}</td>
              <td class="px-4 py-3 border-t border-border text-right text-accent font-semibold">{{ formatarMoeda(prod.lucroSt) }}</td>
              <td
                class="px-4 py-3 border-t border-border text-right font-semibold"
                :class="{
                  'text-success': prod.margemLucro > 30,
                  'text-warning': prod.margemLucro >= 15 && prod.margemLucro <= 30,
                  'text-danger': prod.margemLucro < 15
                }"
              >
                {{ formatarPorcentagem(prod.margemLucro) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </BaseCard>
  </div>
</template>
