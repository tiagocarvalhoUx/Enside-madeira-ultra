import { ref, computed } from 'vue'
import { useProdutosStore } from '../stores/produtos'
import { useParametrosStore } from '../stores/parametros'
import { calcularConversoes } from '../utils/calculadora'

export function useSimulador() {
  const produtosStore = useProdutosStore()
  const parametrosStore = useParametrosStore()

  const bitolaId = ref(null)
  const quantidade = ref(1)
  const unidade = ref('st')
  const umidade = ref('verde')

  const bitolasSelecionaveis = computed(() => {
    return produtosStore.produtosCalculados.map(p => ({
      id: p.id,
      nome: `${p.nome} cm (Ø ${p.diametro} cm)`,
      diametro: p.diametro,
      comprimento: p.comprimento,
      precoVendaPeca: p.precoVendaPeca,
      precoVendaSt: p.precoVendaSt
    }))
  })

  const bitolaAtual = computed(() => {
    if (!bitolaId.value) return null
    return produtosStore.produtosCalculados.find(p => p.id === bitolaId.value)
  })

  const resultado = computed(() => {
    if (!bitolaAtual.value || !quantidade.value) return null

    const bitola = bitolaAtual.value

    return calcularConversoes({
      quantidade: quantidade.value,
      unidade: unidade.value,
      diametro: bitola.diametro,
      comprimento: bitola.comprimento,
      precoVendaPeca: bitola.precoVendaPeca,
      precoVendaSt: bitola.precoVendaSt,
      fatorConversao: parametrosStore.fatorConversao.stParaM3,
      densidades: parametrosStore.densidades
    })
  })

  const limpar = () => {
    bitolaId.value = null
    quantidade.value = 1
    unidade.value = 'st'
    umidade.value = 'verde'
  }

  const obterDadosParaCarrinho = () => {
    if (!resultado.value || !bitolaAtual.value) return null

    const bitola = bitolaAtual.value
    const res = resultado.value

    return {
      bitolaId: bitola.id,
      bitolaNome: bitola.nome,
      diametro: bitola.diametro,
      comprimento: bitola.comprimento,
      quantidade: quantidade.value,
      unidade: unidade.value,
      umidade: umidade.value,
      pecas: res.pecas,
      st: res.st,
      m3: res.m3,
      ml: res.ml,
      precoUnitario: res.valorPorPeca,
      subtotal: res.valorTotal
    }
  }

  return {
    bitolaId,
    quantidade,
    unidade,
    umidade,
    bitolasSelecionaveis,
    bitolaAtual,
    resultado,
    limpar,
    obterDadosParaCarrinho
  }
}
