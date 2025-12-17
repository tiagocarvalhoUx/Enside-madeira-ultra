<script setup>
import { computed } from 'vue'
import { useProdutosStore } from '../stores/produtos'
import { useParametrosStore } from '../stores/parametros'
import { BaseCard, KpiCard, ResultCard } from '../components/ui'
import { formatarMoeda, formatarPorcentagem, formatarNumero } from '../utils/formatters'

const produtos = useProdutosStore()
const parametros = useParametrosStore()

// Análise de produtos
const analise = computed(() => {
  const prods = produtos.produtosCalculados

  // Ordenar por margem
  const porMargem = [...prods].sort((a, b) => b.margemLucro - a.margemLucro)

  // Ordenar por lucro/st
  const porLucroSt = [...prods].sort((a, b) => b.lucroSt - a.lucroSt)

  // Totais
  const totalCustoBase = prods.reduce((acc, p) => acc + p.custoTotalSt, 0)
  const totalVendaSt = prods.reduce((acc, p) => acc + p.precoVendaSt, 0)
  const totalLucroSt = prods.reduce((acc, p) => acc + p.lucroSt, 0)
  const margemMedia = prods.reduce((acc, p) => acc + p.margemLucro, 0) / prods.length

  // Faixas de margem
  const margemAlta = prods.filter(p => p.margemLucro > 50).length
  const margemMedia2 = prods.filter(p => p.margemLucro >= 20 && p.margemLucro <= 50).length
  const margemBaixa = prods.filter(p => p.margemLucro < 20).length

  return {
    porMargem,
    porLucroSt,
    totalCustoBase,
    totalVendaSt,
    totalLucroSt,
    margemMedia,
    margemAlta,
    margemMedia: margemMedia2,
    margemBaixa,
    totalProdutos: prods.length
  }
})
</script>

<template>
  <div class="animate-fade-in">
    <!-- KPIs Gerais -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      <KpiCard
        title="Total de Produtos"
        :value="analise.totalProdutos"
        icon="📦"
      />
      <KpiCard
        title="Margem Média"
        :value="formatarPorcentagem(analise.margemMedia)"
        icon="📊"
        :variant="analise.margemMedia > 30 ? 'success' : 'warning'"
      />
      <KpiCard
        title="Lucro Total/st"
        :value="formatarMoeda(analise.totalLucroSt)"
        icon="💰"
        variant="success"
      />
      <KpiCard
        title="Fator st→m³"
        :value="parametros.fatorConversao.stParaM3"
        icon="📐"
      />
    </div>

    <!-- Distribuição de Margens -->
    <BaseCard title="Distribuição de Margens" icon="📊">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div class="bg-success/20 p-6 rounded-xl border border-success/40 text-center">
          <div class="text-4xl font-bold text-success mb-2">{{ analise.margemAlta }}</div>
          <div class="text-sm text-text-muted">Margem Alta (&gt;50%)</div>
        </div>
        <div class="bg-warning/20 p-6 rounded-xl border border-warning/40 text-center">
          <div class="text-4xl font-bold text-warning mb-2">{{ analise.margemMedia }}</div>
          <div class="text-sm text-text-muted">Margem Média (20-50%)</div>
        </div>
        <div class="bg-danger/20 p-6 rounded-xl border border-danger/40 text-center">
          <div class="text-4xl font-bold text-danger mb-2">{{ analise.margemBaixa }}</div>
          <div class="text-sm text-text-muted">Margem Baixa (&lt;20%)</div>
        </div>
      </div>
    </BaseCard>

    <!-- Top 5 por Margem -->
    <BaseCard title="Top 5 - Maior Margem de Lucro" icon="🏆">
      <div class="space-y-3">
        <div
          v-for="(prod, index) in analise.porMargem.slice(0, 5)"
          :key="prod.id"
          class="flex items-center gap-4 p-4 rounded-xl"
          :class="{
            'bg-yellow-500/10 border border-yellow-500/30': index === 0,
            'bg-gray-400/10 border border-gray-400/30': index === 1,
            'bg-orange-600/10 border border-orange-600/30': index === 2,
            'bg-bg-card border border-border': index > 2
          }"
        >
          <div class="text-2xl font-bold w-8">
            {{ index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.` }}
          </div>
          <div class="flex-1">
            <div class="font-semibold">{{ prod.nome }} cm</div>
            <div class="text-sm text-text-muted">
              Lucro: {{ formatarMoeda(prod.lucroSt) }}/st
            </div>
          </div>
          <div
            class="text-2xl font-bold"
            :class="{
              'text-success': prod.margemLucro > 50,
              'text-warning': prod.margemLucro >= 20 && prod.margemLucro <= 50,
              'text-danger': prod.margemLucro < 20
            }"
          >
            {{ formatarPorcentagem(prod.margemLucro) }}
          </div>
        </div>
      </div>
    </BaseCard>

    <!-- Top 5 por Lucro/st -->
    <BaseCard title="Top 5 - Maior Lucro por st" icon="💰">
      <div class="space-y-3">
        <div
          v-for="(prod, index) in analise.porLucroSt.slice(0, 5)"
          :key="prod.id"
          class="flex items-center gap-4 p-4 rounded-xl"
          :class="{
            'bg-accent/10 border border-accent/30': index === 0,
            'bg-bg-card border border-border': index > 0
          }"
        >
          <div class="text-2xl font-bold w-8">
            {{ index === 0 ? '💎' : `${index + 1}.` }}
          </div>
          <div class="flex-1">
            <div class="font-semibold">{{ prod.nome }} cm</div>
            <div class="text-sm text-text-muted">
              Margem: {{ formatarPorcentagem(prod.margemLucro) }}
            </div>
          </div>
          <div class="text-2xl font-bold text-accent">
            {{ formatarMoeda(prod.lucroSt) }}
          </div>
        </div>
      </div>
    </BaseCard>

    <!-- Parâmetros Atuais -->
    <BaseCard title="Parâmetros Atuais do Sistema" icon="⚙️">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div class="bg-bg-card p-5 rounded-xl border border-border">
          <div class="text-sm text-text-muted mb-3">Matéria Prima (R$/st)</div>
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span>6-14 cm:</span>
              <span class="font-medium">{{ formatarMoeda(parametros.materiaPrima['6-14']) }}</span>
            </div>
            <div class="flex justify-between">
              <span>15-25 cm:</span>
              <span class="font-medium">{{ formatarMoeda(parametros.materiaPrima['15-25']) }}</span>
            </div>
            <div class="flex justify-between">
              <span>26-35 cm:</span>
              <span class="font-medium">{{ formatarMoeda(parametros.materiaPrima['26-35']) }}</span>
            </div>
            <div class="flex justify-between">
              <span>36-45 cm:</span>
              <span class="font-medium">{{ formatarMoeda(parametros.materiaPrima['36-45']) }}</span>
            </div>
          </div>
        </div>

        <div class="bg-bg-card p-5 rounded-xl border border-border">
          <div class="text-sm text-text-muted mb-3">Tratamento CCA (R$/st)</div>
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span>Lenha:</span>
              <span class="font-medium">{{ formatarMoeda(parametros.tratamentoCCA.lenha) }}</span>
            </div>
            <div class="flex justify-between">
              <span>6-14 cm:</span>
              <span class="font-medium">{{ formatarMoeda(parametros.tratamentoCCA['6-14']) }}</span>
            </div>
            <div class="flex justify-between">
              <span>15-25 cm:</span>
              <span class="font-medium">{{ formatarMoeda(parametros.tratamentoCCA['15-25']) }}</span>
            </div>
            <div class="flex justify-between">
              <span>26-40 cm:</span>
              <span class="font-medium">{{ formatarMoeda(parametros.tratamentoCCA['26-40']) }}</span>
            </div>
          </div>
        </div>

        <div class="bg-bg-card p-5 rounded-xl border border-border">
          <div class="text-sm text-text-muted mb-3">Conversões</div>
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span>st → m³:</span>
              <span class="font-medium">{{ parametros.fatorConversao.stParaM3 }}</span>
            </div>
            <div class="flex justify-between">
              <span>m³ → st:</span>
              <span class="font-medium">{{ parametros.m3ParaSt }}</span>
            </div>
          </div>
        </div>

        <div class="bg-bg-card p-5 rounded-xl border border-border">
          <div class="text-sm text-text-muted mb-3">Densidades</div>
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span>Seca:</span>
              <span class="font-medium">{{ parametros.densidades.seca }} kg/st</span>
            </div>
            <div class="flex justify-between">
              <span>Verde:</span>
              <span class="font-medium">{{ parametros.densidades.verde }} kg/m³</span>
            </div>
            <div class="flex justify-between">
              <span>Murcha:</span>
              <span class="font-medium">{{ parametros.densidades.murcha }} kg/m³</span>
            </div>
          </div>
        </div>
      </div>
    </BaseCard>
  </div>
</template>
