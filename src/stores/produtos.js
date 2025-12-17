import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { useParametrosStore } from './parametros'

export const useProdutosStore = defineStore('produtos', () => {
  const parametros = useParametrosStore()

  // Dados das bitolas
  const bitolas = ref([
    { id: 1, nome: '6-8', diametro: 7, comprimento: 2.2, precoPeca: null, precoVendaPeca: 3.50 },
    { id: 2, nome: '8-10', diametro: 9, comprimento: 2.2, precoPeca: null, precoVendaPeca: 5.00 },
    { id: 3, nome: '10-12', diametro: 11, comprimento: 2.2, precoPeca: null, precoVendaPeca: 7.50 },
    { id: 4, nome: '12-14', diametro: 13, comprimento: 2.2, precoPeca: null, precoVendaPeca: 10.00 },
    { id: 5, nome: '14-16', diametro: 15, comprimento: 2.2, precoPeca: null, precoVendaPeca: 18.00 },
    { id: 6, nome: '16-18', diametro: 17, comprimento: 2.2, precoPeca: null, precoVendaPeca: 22.00 },
    { id: 7, nome: '18-20', diametro: 19, comprimento: 2.2, precoPeca: null, precoVendaPeca: 28.00 },
    { id: 8, nome: '20-22', diametro: 21, comprimento: 2.2, precoPeca: null, precoVendaPeca: 35.00 },
    { id: 9, nome: '22-25', diametro: 23.5, comprimento: 2.2, precoPeca: null, precoVendaPeca: 45.00 },
    { id: 10, nome: '25-28', diametro: 26.5, comprimento: 2.2, precoPeca: null, precoVendaPeca: 60.00 },
    { id: 11, nome: '28-30', diametro: 29, comprimento: 2.2, precoPeca: null, precoVendaPeca: 75.00 },
    { id: 12, nome: '30-35', diametro: 32.5, comprimento: 2.2, precoPeca: null, precoVendaPeca: 95.00 },
    { id: 13, nome: '35-40', diametro: 37.5, comprimento: 2.2, precoPeca: null, precoVendaPeca: 130.00 },
    { id: 14, nome: '40-45', diametro: 42.5, comprimento: 2.2, precoPeca: null, precoVendaPeca: 170.00 }
  ])

  // Calcular volume de uma peça (m³)
  const calcularVolumePeca = (diametro, comprimento) => {
    const raio = (diametro / 100) / 2
    return Math.PI * raio * raio * comprimento
  }

  // Calcular peças por st
  const calcularPecasPorSt = (diametro, comprimento) => {
    const volumePeca = calcularVolumePeca(diametro, comprimento)
    const volumeSt = parametros.fatorConversao.stParaM3
    return Math.floor(volumeSt / volumePeca)
  }

  // Produtos calculados com todos os dados
  const produtosCalculados = computed(() => {
    return bitolas.value.map(bitola => {
      const volumePeca = calcularVolumePeca(bitola.diametro, bitola.comprimento)
      const pecasPorSt = calcularPecasPorSt(bitola.diametro, bitola.comprimento)
      const custoMateria = parametros.getCustoMateriaPrima(bitola.diametro)
      const custoTratamento = parametros.getCustoTratamento(bitola.diametro)
      const custoTotalSt = custoMateria + custoTratamento
      const custoTotalM3 = custoTotalSt / parametros.fatorConversao.stParaM3

      // Custo por peça
      const custoPeca = custoTotalSt / pecasPorSt

      // Preço de compra
      const precoCompraPeca = bitola.precoPeca || custoPeca
      const precoCompraSt = precoCompraPeca * pecasPorSt
      const precoCompraM3 = precoCompraSt / parametros.fatorConversao.stParaM3

      // Preço de venda
      const precoVendaPeca = bitola.precoVendaPeca
      const precoVendaSt = precoVendaPeca * pecasPorSt
      const precoVendaM3 = precoVendaSt / parametros.fatorConversao.stParaM3

      // Lucro
      const lucroSt = precoVendaSt - precoCompraSt
      const lucroM3 = precoVendaM3 - precoCompraM3
      const margemLucro = ((precoVendaSt - precoCompraSt) / precoCompraSt) * 100

      return {
        ...bitola,
        volumePeca,
        pecasPorSt,
        custoMateria,
        custoTratamento,
        custoTotalSt,
        custoTotalM3,
        custoPeca,
        precoCompraPeca,
        precoCompraSt,
        precoCompraM3,
        precoVendaPeca,
        precoVendaSt,
        precoVendaM3,
        lucroSt,
        lucroM3,
        margemLucro
      }
    })
  })

  // Atualizar preço de compra
  const atualizarPrecoCompra = (id, campo, valor) => {
    const index = bitolas.value.findIndex(b => b.id === id)
    if (index !== -1) {
      bitolas.value[index][campo] = valor
      salvar()
    }
  }

  // Atualizar preço de venda
  const atualizarPrecoVenda = (id, valor) => {
    const index = bitolas.value.findIndex(b => b.id === id)
    if (index !== -1) {
      bitolas.value[index].precoVendaPeca = valor
      salvar()
    }
  }

  // Adicionar nova bitola
  const adicionarBitola = (bitola) => {
    const novoId = Math.max(...bitolas.value.map(b => b.id)) + 1
    bitolas.value.push({
      id: novoId,
      nome: bitola.nome || 'Nova Bitola',
      diametro: bitola.diametro || 10,
      comprimento: bitola.comprimento || parametros.comprimentoPadrao,
      precoPeca: null,
      precoVendaPeca: bitola.precoVendaPeca || 10
    })
    salvar()
  }

  // Remover bitola
  const removerBitola = (id) => {
    const index = bitolas.value.findIndex(b => b.id === id)
    if (index !== -1) {
      bitolas.value.splice(index, 1)
      salvar()
    }
  }

  // Salvar no localStorage
  const salvar = () => {
    localStorage.setItem('enside-produtos', JSON.stringify(bitolas.value))
  }

  // Carregar do localStorage
  const carregar = () => {
    const dados = localStorage.getItem('enside-produtos')
    if (dados) {
      bitolas.value = JSON.parse(dados)
    }
  }

  // Carregar dados ao inicializar
  carregar()

  return {
    bitolas,
    produtosCalculados,
    calcularVolumePeca,
    calcularPecasPorSt,
    atualizarPrecoCompra,
    atualizarPrecoVenda,
    adicionarBitola,
    removerBitola,
    salvar,
    carregar
  }
})
