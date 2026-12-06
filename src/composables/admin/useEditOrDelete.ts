import { ref } from 'vue'
import type { useDesksStore } from '../../stores/desks'
import type { Desk } from '../../types/desk'

export function useDeskActions(deskStore: ReturnType<typeof useDesksStore>) {
  const showOptionsDialog = ref(false)
  const selectedDesk = ref<Desk | null>(null)

  const openOptions = (desk: Desk) => {
    selectedDesk.value = desk
    showOptionsDialog.value = true
  }

  const confirmDelete = async () => {
    if (!selectedDesk.value) return
    const identificador = selectedDesk.value.code || 'sin código'
    if (confirm(`¿Estás seguro de eliminar la mesa ${identificador}?`)) {
      const res = await deskStore.deleteDesk(selectedDesk.value.deskId)
      if (res.success) showOptionsDialog.value = false
      return res
    }
  }

  return {
    showOptionsDialog,
    selectedDesk,
    openOptions,
    confirmDelete,
  }
}
