import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useParametrosStore = defineStore('parametros', () => {
  // Matéria Prima (R$/st)
  const materiaPrima = ref({
    '6-14': 50,
    '15-25': 125,
    '26-35': 165,
    '36-45': 190
  })

  // Tratamento CCA (R$/st)
  const tratamentoCCA = ref({
    lenha: 15,
    '6-14': 25,
    '15-25': 45,
    '26-40': 75,
    '40-50': 100
  })

  // Fatores de Conversão
  const fatorConversao = ref({
    stParaM3: 0.65
  })

  // Densidades (Peso)
  const densidades = ref({
    seca: 325,      // kg/st
    verde: 1000,    // kg/m³
    murcha: 750     // kg/m³
  })

  // Comprimento padrão
  const comprimentoPadrao = ref(2.2)

  // Computed
  const m3ParaSt = computed(() => {
    return Number((1 / fatorConversao.value.stParaM3).toFixed(3))
  })

  // Obter custo da matéria prima baseado no diâmetro
  const getCustoMateriaPrima = (diametro) => {
    if (diametro <= 14) return materiaPrima.value['6-14']
    if (diametro <= 25) return materiaPrima.value['15-25']
    if (diametro <= 35) return materiaPrima.value['26-35']
    return materiaPrima.value['36-45']
  }

  // Obter custo do tratamento baseado no diâmetro
  const getCustoTratamento = (diametro, isLenha = false) => {
    if (isLenha) return tratamentoCCA.value.lenha
    if (diametro <= 14) return tratamentoCCA.value['6-14']
    if (diametro <= 25) return tratamentoCCA.value['15-25']
    if (diametro <= 40) return tratamentoCCA.value['26-40']
    return tratamentoCCA.value['40-50']
  }

  // Calcular custo total por st
  const getCustoTotalPorSt = (diametro, isLenha = false) => {
    return getCustoMateriaPrima(diametro) + getCustoTratamento(diametro, isLenha)
  }

  // Salvar no localStorage
  const salvar = () => {
    const dados = {
      materiaPrima: materiaPrima.value,
      tratamentoCCA: tratamentoCCA.value,
      fatorConversao: fatorConversao.value,
      densidades: densidades.value,
      comprimentoPadrao: comprimentoPadrao.value
    }
    localStorage.setItem('enside-parametros', JSON.stringify(dados))
  }

  // Carregar do localStorage
  const carregar = () => {
    const dados = localStorage.getItem('enside-parametros')
    if (dados) {
      const parsed = JSON.parse(dados)
      materiaPrima.value = parsed.materiaPrima || materiaPrima.value
      tratamentoCCA.value = parsed.tratamentoCCA || tratamentoCCA.value
      fatorConversao.value = parsed.fatorConversao || fatorConversao.value
      densidades.value = parsed.densidades || densidades.value
      comprimentoPadrao.value = parsed.comprimentoPadrao || comprimentoPadrao.value
    }
  }

  // Resetar para valores padrão
  const resetar = () => {
    materiaPrima.value = { '6-14': 50, '15-25': 125, '26-35': 165, '36-45': 190 }
    tratamentoCCA.value = { lenha: 15, '6-14': 25, '15-25': 45, '26-40': 75, '40-50': 100 }
    fatorConversao.value = { stParaM3: 0.65 }
    densidades.value = { seca: 325, verde: 1000, murcha: 750 }
    comprimentoPadrao.value = 2.2
    salvar()
  }

  // Auto-save quando valores mudam
  watch([materiaPrima, tratamentoCCA, fatorConversao, densidades, comprimentoPadrao], salvar, { deep: true })

  // Carregar dados ao inicializar
  carregar()

  return {
    materiaPrima,
    tratamentoCCA,
    fatorConversao,
    densidades,
    comprimentoPadrao,
    m3ParaSt,
    getCustoMateriaPrima,
    getCustoTratamento,
    getCustoTotalPorSt,
    salvar,
    carregar,
    resetar
  }
})
