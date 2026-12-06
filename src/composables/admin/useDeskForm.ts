import { computed, reactive, ref } from 'vue'
import type { VForm } from 'vuetify/components'
import { useDesksStore } from '../../stores/desks'
import type { Desk } from '../../types/desk'

const autoMode = ref(false)
const autoRotation = ref(0)

export function useDeskForm() {
  const desksStore = useDesksStore()
  const formRef = ref<VForm | null>(null)
  const showDialog = ref(false)
  const isEdit = ref(false)
  const currentDeskId = ref<string | null>(null)

  // Eliminamos officeId de aquí, ya que se inyecta desde el store
  const formData = reactive({
    code: '' as string | number,
    posX: 0,
    posY: 0,
    rotation: 0,
  })

  const getNextCode = () => {
    if (desksStore.listaDesks.length === 0) return 1
    const codes = desksStore.listaDesks
      .map((d) => Number.parseInt(String(d.code), 10))
      .filter((n) => !Number.isNaN(n))
    return codes.length > 0 ? Math.max(...codes) + 1 : 1
  }

  // Ahora no pedimos officeId en los parámetros de apertura
  const openCreateDialog = (code: string | number, x: number, y: number, rotation: number) => {
    isEdit.value = false
    currentDeskId.value = null
    formData.code = code
    formData.posX = x
    formData.posY = y
    formData.rotation = rotation
    showDialog.value = true
  }

  const openUpdateDialog = (desk: Desk) => {
    isEdit.value = true
    currentDeskId.value = desk.deskId
    formData.code = desk.code
    formData.posX = desk.posX
    formData.posY = desk.posY
    formData.rotation = desk.rotation
    showDialog.value = true
  }

  const submitDesk = async () => {
    // Recuperamos el officeId directamente del store
    const officeId = desksStore.officeId

    if (!officeId) {
      return { success: false, message: 'No hay una oficina seleccionada' }
    }

    const payload = {
      deskCode: Number(formData.code),
      posX: formData.posX,
      posY: formData.posY,
      rotation: formData.rotation,
      officeId: officeId, // Inyectado automáticamente
    }

    try {
      let result
      if (isEdit.value && currentDeskId.value) {
        result = await desksStore.updateDesk(currentDeskId.value, payload)
      } else {
        result = await desksStore.createDesk(payload)
      }

      if (result.success) {
        showDialog.value = false
      }
      return result
    } catch (error) {
      return { success: false, message: 'Error en la operación de red' }
    }
  }

  const quickSubmit = async (x: number, y: number, rotation: number = 0) => {
    const officeId = desksStore.officeId

    if (!officeId) return { success: false, message: 'Error: officeId no encontrado' }

    const payload = {
      deskCode: getNextCode(),
      posX: x,
      posY: y,
      rotation: rotation,
      officeId: officeId,
    }

    return await desksStore.createDesk(payload)
  }

  return {
    autoMode,
    autoRotation,
    formData,
    formRef,
    showDialog,
    isEdit,
    loading: computed(() => desksStore.loading),
    openCreateDialog,
    openUpdateDialog,
    submitDesk,
    quickSubmit,
    getNextCode,
  }
}
