import { ref } from 'vue'

const mostrarNotificacao = ref(false)
const mensagemNotificacao = ref('')
const tipoNotificacao = ref('success')

export function useNotificacao() {
  const mostrar = (mensagem, tipo = 'success', duracao = 3000) => {
    mensagemNotificacao.value = mensagem
    tipoNotificacao.value = tipo
    mostrarNotificacao.value = true

    setTimeout(() => {
      mostrarNotificacao.value = false
    }, duracao)
  }

  const salvoAutomaticamente = () => {
    mostrar('Dados salvos automaticamente!', 'success', 2000)
  }

  const erro = (mensagem) => {
    mostrar(mensagem, 'error', 4000)
  }

  const aviso = (mensagem) => {
    mostrar(mensagem, 'warning', 3000)
  }

  const info = (mensagem) => {
    mostrar(mensagem, 'info', 3000)
  }

  return {
    mostrarNotificacao,
    mensagemNotificacao,
    tipoNotificacao,
    mostrar,
    salvoAutomaticamente,
    erro,
    aviso,
    info
  }
}
