import { computed, onUnmounted, ref } from 'vue'
import type { Desk } from '../types/desk'

export function useTarjetaReserva() {
  const deskConRatonEncima = ref<Desk | null>(null)
  let timeoutOcultar: number | undefined

  const posicionTarjeta = ref<Record<string, string>>({ display: 'none' })

  const manejarMouseEnter = (event: MouseEvent, desk: Desk): void => {
    if (desk.available) return
    if (timeoutOcultar) clearTimeout(timeoutOcultar)

    deskConRatonEncima.value = desk

    posicionTarjeta.value = {
      display: 'flex',
      left: `${event.clientX}px`,

      top: `${event.clientY}px`,
      transform: abreHaciaArriba.value ? 'translate(-50%, -130%)' : 'translate(-50%, 25px)',
    }
  }

  const ocultarConRetardo = () => {
    if (timeoutOcultar) clearTimeout(timeoutOcultar)
    timeoutOcultar = window.setTimeout(() => {
      deskConRatonEncima.value = null
      posicionTarjeta.value = { display: 'none' }
    }, 100)
  }

  const mantenerTarjeta = () => {
    if (timeoutOcultar) clearTimeout(timeoutOcultar)
  }

  const abreHaciaArriba = computed(() => {
    if (!deskConRatonEncima.value) return false

    return deskConRatonEncima.value.posY / 874 > 0.7
  })

  onUnmounted(() => {
    if (timeoutOcultar) clearTimeout(timeoutOcultar)
  })

  return {
    deskConRatonEncima,
    manejarMouseEnter,
    ocultarConRetardo,
    mantenerTarjeta,
    abreHaciaArriba,
    posicionTarjeta,
  }
}
