import { reactive, ref } from 'vue'
import type { VForm } from 'vuetify/components'
import { useOfficeStore } from '../../stores/office'

export function useOfficeForm() {
  const officeStore = useOfficeStore()

  const formRef = ref<VForm | null>(null)

  const snackbar = reactive({ show: false, text: '', color: '' })

  const formData = reactive({
    name: '',
    location: '',
    mapSvg: '',
  })

  const rules = {
    required: (v: string | null) => !!v || 'Campo obligatorio',
    min: (v: string) => (v?.length || 0) >= 3 || 'Mínimo 3 caracteres',
  }

  const submitForm = async () => {
    if (formRef.value) {
      const { valid } = await formRef.value.validate()

      if (valid) {
        const result = await officeStore.createOffice({ ...formData })

        snackbar.text = result.message
        snackbar.color = result.success ? 'success' : 'error'
        snackbar.show = true

        if (result.success) {
          formRef.value.reset()
        }
      }
    }
  }

  return { formData, rules, formRef, submitForm, loading: officeStore.loading, snackbar }
}
