import axios from 'axios'
import { defineStore } from 'pinia'
import { officeService } from '../services/officeService'
import type { Office, OfficeRequest } from '../types/office'
interface OfficeState {
  offices: Office[]
  loading: boolean
  error: string | null
}

export const useOfficeStore = defineStore('office', {
  state: (): OfficeState => ({
    offices: [],
    loading: false,
    error: null,
  }),

  actions: {
    async fetchOffices() {
      this.loading = true
      this.error = null
      try {
        const data = await officeService.getAll()
        this.offices = data
      } catch (err) {
        this.error = 'Error al cargar las oficinas'
        console.error(err)
      } finally {
        this.loading = false
      }
    },

    async createOffice(officeData: OfficeRequest) {
      this.loading = true
      this.error = null
      try {
        const response = await officeService.addOffice(officeData)
        if (response.success) {
          this.offices.push(response.data)
          return { success: true, message: response.message }
        }
        return { success: false, message: response.message }
      } catch (err) {
        let errorMessage = 'Error al conectar con el servidor'

        if (axios.isAxiosError(err)) {
          errorMessage = err.response?.data?.message || errorMessage
        }

        this.error = errorMessage
        return { success: false, message: errorMessage }
      } finally {
        this.loading = false
      }
    },
  },

  getters: {
    totalOffices: (state) => state.offices.length,
    getOfficeById: (state) => {
      return (id: string) => state.offices.find((o) => o.id === id)
    },
  },
})
