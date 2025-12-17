// Funções de cálculo para madeira

/**
 * Calcula o volume de uma peça cilíndrica
 * @param {number} diametro - Diâmetro em cm
 * @param {number} comprimento - Comprimento em metros
 * @returns {number} Volume em m³
 */
export const calcularVolumePeca = (diametro, comprimento) => {
  const raio = (diametro / 100) / 2
  return Math.PI * raio * raio * comprimento
}

/**
 * Calcula quantas peças cabem em um metro estéreo
 * @param {number} diametro - Diâmetro em cm
 * @param {number} comprimento - Comprimento em metros
 * @param {number} fatorConversao - Fator de conversão st para m³ (padrão 0.65)
 * @returns {number} Quantidade de peças por st
 */
export const calcularPecasPorSt = (diametro, comprimento, fatorConversao = 0.65) => {
  const volumePeca = calcularVolumePeca(diametro, comprimento)
  return Math.floor(fatorConversao / volumePeca)
}

/**
 * Converte st para m³
 * @param {number} st - Quantidade em metro estéreo
 * @param {number} fator - Fator de conversão (padrão 0.65)
 * @returns {number} Quantidade em m³
 */
export const stParaM3 = (st, fator = 0.65) => {
  return st * fator
}

/**
 * Converte m³ para st
 * @param {number} m3 - Quantidade em metro cúbico
 * @param {number} fator - Fator de conversão (padrão 0.65)
 * @returns {number} Quantidade em st
 */
export const m3ParaSt = (m3, fator = 0.65) => {
  return m3 / fator
}

/**
 * Calcula o peso da madeira
 * @param {number} quantidade - Quantidade
 * @param {string} unidade - Unidade (st, m3)
 * @param {string} umidade - Tipo de umidade (verde, seca, murcha)
 * @param {object} densidades - Objeto com densidades
 * @returns {number} Peso em kg
 */
export const calcularPeso = (quantidade, unidade, umidade, densidades) => {
  let volumeM3

  if (unidade === 'st') {
    volumeM3 = quantidade * 0.65
  } else {
    volumeM3 = quantidade
  }

  const densidadeMap = {
    verde: densidades.verde || 1000,
    seca: (densidades.seca || 325) / 0.65, // Converter de kg/st para kg/m³
    murcha: densidades.murcha || 750
  }

  return volumeM3 * (densidadeMap[umidade] || densidadeMap.verde)
}

/**
 * Calcula conversões completas para simulador
 * @param {object} params - Parâmetros do cálculo
 * @returns {object} Objeto com todas as conversões
 */
export const calcularConversoes = ({
  quantidade,
  unidade,
  diametro,
  comprimento,
  precoVendaPeca,
  precoVendaSt,
  fatorConversao = 0.65,
  densidades = {}
}) => {
  const volumePeca = calcularVolumePeca(diametro, comprimento)
  const pecasPorSt = Math.floor(fatorConversao / volumePeca)

  let st, m3, pecas, ml

  switch (unidade) {
    case 'st':
      st = quantidade
      m3 = quantidade * fatorConversao
      pecas = Math.floor(quantidade * pecasPorSt)
      ml = pecas * comprimento
      break
    case 'm3':
      m3 = quantidade
      st = quantidade / fatorConversao
      pecas = Math.floor(st * pecasPorSt)
      ml = pecas * comprimento
      break
    case 'pc':
      pecas = quantidade
      st = quantidade / pecasPorSt
      m3 = st * fatorConversao
      ml = pecas * comprimento
      break
    case 'ml':
      ml = quantidade
      pecas = Math.floor(quantidade / comprimento)
      st = pecas / pecasPorSt
      m3 = st * fatorConversao
      break
    default:
      st = quantidade
      m3 = quantidade * fatorConversao
      pecas = Math.floor(quantidade * pecasPorSt)
      ml = pecas * comprimento
  }

  // Calcular valores
  const valorPorPeca = precoVendaPeca || 0
  const valorPorSt = precoVendaSt || (valorPorPeca * pecasPorSt)
  const valorTotal = valorPorPeca * pecas

  // Calcular pesos
  const pesoVerde = m3 * (densidades.verde || 1000)
  const pesoSeco = st * (densidades.seca || 325)
  const pesoMurcha = m3 * (densidades.murcha || 750)

  return {
    st,
    m3,
    pecas,
    ml,
    volumePeca,
    pecasPorSt,
    valorPorPeca,
    valorPorSt,
    valorTotal,
    pesoVerde,
    pesoSeco,
    pesoMurcha
  }
}
