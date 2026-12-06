// composables/useCalendario.ts
import { computed, ref } from 'vue'
import { useDesksStore } from '../stores/desks'

export function useCalendar() {
  const deskStore = useDesksStore()
  const menuCalendario = ref(false)

  // Reglas para la fecha
  const hoy = new Date()

  const minDate = computed(() => hoy.toISOString().split('T')[0])

  const maxDate = computed(() => {
    const fecha = new Date(hoy)
    let diasAgregados = 0
    while (diasAgregados < 10) {
      fecha.setDate(fecha.getDate() + 1)
      const diaSemana = fecha.getDay()
      if (diaSemana !== 0 && diaSemana !== 6) {
        diasAgregados++
      }
    }
    return fecha.toISOString().split('T')[0]
  })

  const diasPermitidos = (val: unknown) => {
    const date = new Date(val as string | number | Date)
    const diaSemana = date.getDay()
    return diaSemana !== 0 && diaSemana !== 6
  }

  // Vista d la fecha
  const fechaVisible = computed(() => {
    if (!deskStore.fechaSeleccionada) return ''
    const partes = deskStore.fechaSeleccionada.split('-')
    if (partes.length === 3) {
      return `${partes[2]}/${partes[1]}/${partes[0]}`
    }
    return deskStore.fechaSeleccionada
  })

  const alCambiarFecha = (nuevaFecha: unknown) => {
    if (!nuevaFecha) return

    const valorFecha = nuevaFecha as Date | string
    const d = new Date(valorFecha)
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')

    deskStore.fechaSeleccionada = `${y}-${m}-${day}`
    menuCalendario.value = false
    deskStore.checkDisponibilidad()
  }

  return {
    menuCalendario,
    minDate,
    maxDate,
    diasPermitidos,
    fechaVisible,
    alCambiarFecha,
  }
}
