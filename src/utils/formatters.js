// Formatadores de valores

export const formatarMoeda = (valor) => {
  if (valor === null || valor === undefined) return '-'
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(valor)
}

export const formatarNumero = (valor, decimais = 2) => {
  if (valor === null || valor === undefined) return '-'
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimais,
    maximumFractionDigits: decimais
  }).format(valor)
}

export const formatarPorcentagem = (valor, decimais = 1) => {
  if (valor === null || valor === undefined) return '-'
  return `${formatarNumero(valor, decimais)}%`
}

export const formatarData = (data) => {
  if (!data) return '-'
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(data))
}

export const formatarDataCurta = (data) => {
  if (!data) return '-'
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(new Date(data))
}
