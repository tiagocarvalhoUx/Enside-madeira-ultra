<script setup>
import { useProdutosStore } from '../stores/produtos'
import { useNotificacao } from '../composables/useNotificacao'
import { BaseCard, BaseButton } from '../components/ui'
import { formatarMoeda, formatarPorcentagem, formatarNumero } from '../utils/formatters'

const produtos = useProdutosStore()
const { salvoAutomaticamente } = useNotificacao()

const atualizarVenda = (id, valor) => {
  produtos.atualizarPrecoVenda(id, parseFloat(valor) || 0)
  salvoAutomaticamente()
}

const adicionarLinha = () => {
  const nome = prompt('Nome da nova bitola (ex: 45-50):')
  const diametro = parseFloat(prompt('Diâmetro médio (cm):') || '0')
  const preco = parseFloat(prompt('Preço de venda por peça (R$):') || '0')

  if (nome && diametro > 0) {
    produtos.adicionarBitola({
      nome,
      diametro,
      precoVendaPeca: preco
    })
    salvoAutomaticamente()
  }
}

const removerLinha = (id) => {
  if (confirm('Tem certeza que deseja remover esta bitola?')) {
    produtos.removerBitola(id)
    salvoAutomaticamente()
  }
}

const exportarTabela = () => {
  const dados = produtos.produtosCalculados.map(p => ({
    Bitola: p.nome,
    'Diâmetro (cm)': p.diametro,
    'Comprimento (m)': p.comprimento,
    'Custo/st': p.custoTotalSt,
    'Compra/peça': p.precoCompraPeca,
    'Compra/st': p.precoCompraSt,
    'Venda/peça': p.precoVendaPeca,
    'Venda/st': p.precoVendaSt,
    'Lucro/st': p.lucroSt,
    'Margem (%)': p.margemLucro
  }))

  const csv = [
    Object.keys(dados[0]).join(';'),
    ...dados.map(row => Object.values(row).join(';'))
  ].join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = 'tabela-compra-venda.csv'
  link.click()
}
</script>

<template>
  <div class="animate-fade-in">
    <BaseCard title="Tabela de Compra e Venda" icon="💰">
      <template #actions>
        <div class="flex gap-2">
          <BaseButton size="sm" icon="➕" @click="adicionarLinha">Nova Bitola</BaseButton>
          <BaseButton variant="secondary" size="sm" icon="📥" @click="exportarTabela">Exportar</BaseButton>
        </div>
      </template>

      <!-- Legenda -->
      <div class="flex gap-5 mb-5 flex-wrap">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded bg-warning/30 border-2 border-border"></div>
          <span><strong>COMPRA</strong> - Calculado</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded bg-success/30 border-2 border-border"></div>
          <span><strong>VENDA</strong> - Editável</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded bg-accent/30 border-2 border-border"></div>
          <span><strong>LUCRO</strong> - Automático</span>
        </div>
      </div>

      <!-- Tabela -->
      <div class="overflow-x-auto rounded-xl border border-border">
        <table class="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th class="bg-bg-card px-3 py-3 text-left text-xs uppercase text-text-muted sticky top-0">Bitola</th>
              <th class="bg-bg-card px-3 py-3 text-center text-xs uppercase text-text-muted sticky top-0">Ø (cm)</th>
              <th class="bg-bg-card px-3 py-3 text-center text-xs uppercase text-text-muted sticky top-0">Comp (m)</th>
              <th class="bg-bg-card px-3 py-3 text-center text-xs uppercase text-text-muted sticky top-0">Pç/st</th>
              <th class="bg-warning/20 px-3 py-3 text-center text-xs uppercase text-text-muted sticky top-0">Compra/pç</th>
              <th class="bg-warning/20 px-3 py-3 text-center text-xs uppercase text-text-muted sticky top-0">Compra/st</th>
              <th class="bg-success/20 px-3 py-3 text-center text-xs uppercase text-text-muted sticky top-0">Venda/pç</th>
              <th class="bg-success/20 px-3 py-3 text-center text-xs uppercase text-text-muted sticky top-0">Venda/st</th>
              <th class="bg-accent/20 px-3 py-3 text-center text-xs uppercase text-text-muted sticky top-0">Lucro/st</th>
              <th class="bg-accent/20 px-3 py-3 text-center text-xs uppercase text-text-muted sticky top-0">Margem</th>
              <th class="bg-bg-card px-3 py-3 text-center text-xs uppercase text-text-muted sticky top-0">Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="prod in produtos.produtosCalculados"
              :key="prod.id"
              class="hover:bg-accent/5 transition-colors"
            >
              <td class="px-3 py-3 border-t border-border font-semibold text-accent">
                {{ prod.nome }} cm
              </td>
              <td class="px-3 py-3 border-t border-border text-center">{{ prod.diametro }}</td>
              <td class="px-3 py-3 border-t border-border text-center">{{ prod.comprimento }}</td>
              <td class="px-3 py-3 border-t border-border text-center font-medium">{{ prod.pecasPorSt }}</td>

              <!-- Compra -->
              <td class="px-3 py-3 border-t border-border text-center bg-warning/10">
                {{ formatarMoeda(prod.precoCompraPeca) }}
              </td>
              <td class="px-3 py-3 border-t border-border text-center bg-warning/10">
                {{ formatarMoeda(prod.precoCompraSt) }}
              </td>

              <!-- Venda (editável) -->
              <td class="px-3 py-3 border-t border-border text-center bg-success/10">
                <input
                  type="number"
                  :value="prod.precoVendaPeca"
                  @change="atualizarVenda(prod.id, $event.target.value)"
                  step="0.01"
                  min="0"
                  class="w-20 bg-transparent border-none text-center text-text font-semibold focus:outline-none focus:bg-bg-primary focus:rounded"
                />
              </td>
              <td class="px-3 py-3 border-t border-border text-center bg-success/10 font-medium text-success">
                {{ formatarMoeda(prod.precoVendaSt) }}
              </td>

              <!-- Lucro -->
              <td class="px-3 py-3 border-t border-border text-center bg-accent/10 font-bold text-accent">
                {{ formatarMoeda(prod.lucroSt) }}
              </td>
              <td
                class="px-3 py-3 border-t border-border text-center bg-accent/10 font-bold"
                :class="{
                  'text-success': prod.margemLucro > 30,
                  'text-warning': prod.margemLucro >= 15 && prod.margemLucro <= 30,
                  'text-danger': prod.margemLucro < 15
                }"
              >
                {{ formatarPorcentagem(prod.margemLucro) }}
              </td>

              <td class="px-3 py-3 border-t border-border text-center">
                <button
                  @click="removerLinha(prod.id)"
                  class="text-danger hover:bg-danger/20 p-2 rounded-lg transition-colors"
                  title="Remover"
                >
                  🗑️
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </BaseCard>
  </div>
</template>
