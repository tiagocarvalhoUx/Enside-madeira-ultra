import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useCarrinhoStore = defineStore('carrinho', () => {
  const items = ref([])

  // Total de itens
  const totalItems = computed(() => items.value.length)

  // Total geral
  const totalGeral = computed(() => {
    return items.value.reduce((acc, item) => acc + item.subtotal, 0)
  })

  // Total em peças
  const totalPecas = computed(() => {
    return items.value.reduce((acc, item) => acc + (item.pecas || 0), 0)
  })

  // Total em st
  const totalSt = computed(() => {
    return items.value.reduce((acc, item) => acc + (item.st || 0), 0)
  })

  // Total em m³
  const totalM3 = computed(() => {
    return items.value.reduce((acc, item) => acc + (item.m3 || 0), 0)
  })

  // Adicionar item
  const adicionar = (item) => {
    const novoItem = {
      id: Date.now(),
      ...item,
      dataAdicionado: new Date().toISOString()
    }
    items.value.push(novoItem)
    salvar()
    return novoItem
  }

  // Remover item
  const remover = (id) => {
    const index = items.value.findIndex(item => item.id === id)
    if (index !== -1) {
      items.value.splice(index, 1)
      salvar()
    }
  }

  // Atualizar quantidade
  const atualizarQuantidade = (id, quantidade) => {
    const item = items.value.find(item => item.id === id)
    if (item) {
      item.quantidade = quantidade
      // Recalcular subtotal baseado na unidade
      item.subtotal = item.precoUnitario * quantidade
      salvar()
    }
  }

  // Limpar carrinho
  const limpar = () => {
    items.value = []
    salvar()
  }

  // Salvar no localStorage
  const salvar = () => {
    localStorage.setItem('enside-carrinho', JSON.stringify(items.value))
  }

  // Carregar do localStorage
  const carregar = () => {
    const dados = localStorage.getItem('enside-carrinho')
    if (dados) {
      items.value = JSON.parse(dados)
    }
  }

  // Gerar resumo para orçamento
  const gerarResumo = () => {
    return {
      items: items.value,
      totalItems: totalItems.value,
      totalGeral: totalGeral.value,
      totalPecas: totalPecas.value,
      totalSt: totalSt.value,
      totalM3: totalM3.value,
      dataGeracao: new Date().toISOString()
    }
  }

  // Carregar dados ao inicializar
  carregar()

  return {
    items,
    totalItems,
    totalGeral,
    totalPecas,
    totalSt,
    totalM3,
    adicionar,
    remover,
    atualizarQuantidade,
    limpar,
    salvar,
    carregar,
    gerarResumo
  }
})
