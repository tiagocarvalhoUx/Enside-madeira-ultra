<script setup>
import { useCarrinhoStore } from '../stores/carrinho'
import { useNotificacao } from '../composables/useNotificacao'
import { BaseCard, BaseButton } from '../components/ui'
import { formatarMoeda, formatarNumero, formatarData } from '../utils/formatters'

const carrinho = useCarrinhoStore()
const { mostrar } = useNotificacao()

const removerItem = (id) => {
  carrinho.remover(id)
  mostrar('Item removido do carrinho', 'info')
}

const limparCarrinho = () => {
  if (confirm('Tem certeza que deseja limpar todo o carrinho?')) {
    carrinho.limpar()
    mostrar('Carrinho limpo!', 'info')
  }
}

const gerarOrcamento = () => {
  const resumo = carrinho.gerarResumo()

  let texto = `═══════════════════════════════════\n`
  texto += `       ENSIDE MADEIRAS ULTRA\n`
  texto += `      Eucalipto Tratado CCA\n`
  texto += `═══════════════════════════════════\n\n`
  texto += `📅 Data: ${formatarData(resumo.dataGeracao)}\n\n`
  texto += `ITENS DO ORÇAMENTO:\n`
  texto += `───────────────────────────────────\n`

  resumo.items.forEach((item, index) => {
    texto += `\n${index + 1}. ${item.bitolaNome} cm\n`
    texto += `   Quantidade: ${item.quantidade} ${item.unidade}\n`
    texto += `   Peças: ${item.pecas}\n`
    texto += `   Subtotal: ${formatarMoeda(item.subtotal)}\n`
  })

  texto += `\n───────────────────────────────────\n`
  texto += `RESUMO:\n`
  texto += `   Total de Itens: ${resumo.totalItems}\n`
  texto += `   Total de Peças: ${formatarNumero(resumo.totalPecas, 0)}\n`
  texto += `   Total em st: ${formatarNumero(resumo.totalSt, 2)}\n`
  texto += `   Total em m³: ${formatarNumero(resumo.totalM3, 2)}\n`
  texto += `\n═══════════════════════════════════\n`
  texto += `   VALOR TOTAL: ${formatarMoeda(resumo.totalGeral)}\n`
  texto += `═══════════════════════════════════\n`

  // Criar blob e download
  const blob = new Blob([texto], { type: 'text/plain;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `orcamento-${Date.now()}.txt`
  link.click()

  mostrar('Orçamento gerado com sucesso!', 'success')
}

const compartilharWhatsApp = () => {
  const resumo = carrinho.gerarResumo()

  let texto = `🌲 *ENSIDE MADEIRAS ULTRA*\n`
  texto += `_Eucalipto Tratado CCA_\n\n`
  texto += `📋 *ORÇAMENTO*\n\n`

  resumo.items.forEach((item, index) => {
    texto += `${index + 1}. *${item.bitolaNome} cm*\n`
    texto += `   ${item.quantidade} ${item.unidade} = ${item.pecas} pçs\n`
    texto += `   ${formatarMoeda(item.subtotal)}\n\n`
  })

  texto += `─────────────────\n`
  texto += `*TOTAL: ${formatarMoeda(resumo.totalGeral)}*\n`
  texto += `${formatarNumero(resumo.totalPecas, 0)} peças | ${formatarNumero(resumo.totalSt, 2)} st`

  const url = `https://wa.me/?text=${encodeURIComponent(texto)}`
  window.open(url, '_blank')
}
</script>

<template>
  <div class="animate-fade-in">
    <BaseCard title="Carrinho de Cotação" icon="🛒">
      <!-- Lista vazia -->
      <div v-if="carrinho.items.length === 0" class="text-center py-16">
        <div class="text-6xl mb-4">🛒</div>
        <p class="text-xl text-text-muted mb-2">Seu carrinho está vazio</p>
        <p class="text-text-muted">Use o Simulador para adicionar itens</p>
      </div>

      <!-- Lista de itens -->
      <div v-else>
        <div class="space-y-3 mb-8">
          <div
            v-for="item in carrinho.items"
            :key="item.id"
            class="flex items-center gap-4 p-5 bg-bg-card rounded-xl border border-border hover:border-accent transition-all"
          >
            <div class="flex-1">
              <div class="font-semibold text-accent mb-1">
                {{ item.bitolaNome }} cm
              </div>
              <div class="text-sm text-text-muted">
                {{ item.quantidade }} {{ item.unidade }} = {{ item.pecas }} peças
                <span class="mx-2">|</span>
                {{ formatarMoeda(item.precoUnitario) }}/pç
              </div>
            </div>
            <div class="text-xl font-bold text-accent min-w-[120px] text-right">
              {{ formatarMoeda(item.subtotal) }}
            </div>
            <button
              @click="removerItem(item.id)"
              class="text-danger hover:bg-danger/20 p-2 rounded-lg transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        <!-- Resumo -->
        <div class="bg-bg-card p-6 rounded-xl border border-border">
          <h3 class="text-lg font-semibold text-accent mb-5">Resumo da Cotação</h3>

          <div class="space-y-3">
            <div class="flex justify-between py-2 border-b border-border">
              <span class="text-text-muted">Total de Itens</span>
              <span class="font-medium">{{ carrinho.totalItems }}</span>
            </div>
            <div class="flex justify-between py-2 border-b border-border">
              <span class="text-text-muted">Total de Peças</span>
              <span class="font-medium">{{ formatarNumero(carrinho.totalPecas, 0) }}</span>
            </div>
            <div class="flex justify-between py-2 border-b border-border">
              <span class="text-text-muted">Total em st</span>
              <span class="font-medium">{{ formatarNumero(carrinho.totalSt, 2) }} st</span>
            </div>
            <div class="flex justify-between py-2 border-b border-border">
              <span class="text-text-muted">Total em m³</span>
              <span class="font-medium">{{ formatarNumero(carrinho.totalM3, 2) }} m³</span>
            </div>
            <div class="flex justify-between py-4 mt-3 border-t-4 border-accent text-2xl font-bold text-accent">
              <span>TOTAL</span>
              <span>{{ formatarMoeda(carrinho.totalGeral) }}</span>
            </div>
          </div>
        </div>

        <!-- Ações -->
        <div class="flex gap-3 mt-8 flex-wrap">
          <BaseButton icon="📄" @click="gerarOrcamento">
            Gerar Orçamento
          </BaseButton>
          <BaseButton variant="secondary" icon="📱" @click="compartilharWhatsApp">
            WhatsApp
          </BaseButton>
          <BaseButton variant="danger" icon="🗑️" @click="limparCarrinho">
            Limpar Carrinho
          </BaseButton>
        </div>
      </div>
    </BaseCard>
  </div>
</template>
