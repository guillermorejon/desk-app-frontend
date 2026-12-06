import { defineStore } from 'pinia'
import { deskService } from '../services/deskService'
import type { Desk } from '../types/desk'

export const useDesksStore = defineStore('desks', {
  state: () => ({
    officeId: '' as string,

    // fecha de hoy en formato YYYY-MM-DD
    fechaSeleccionada: new Date().toISOString().split('T')[0] as string,

    //  lo que nos devuelve el backend
    listaDesks: [] as Desk[],

    loading: false,
    error: null as string | null,
  }),

  getters: {
    totalLibres: (state) => {
      return state.listaDesks.filter((desk) => desk.available).length
    },
  },

  actions: {
    setOffice(id: string) {
      this.officeId = id
      this.checkDisponibilidad()
    },

    

    async createDesk(payload: {
      deskCode: number
      officeId: string
      posX: number
      posY: number
      rotation: number
    }) {
      this.loading = true
      this.error = null

      try {
        const response = await deskService.createDesk(payload)

        if (response.success) {
          this.listaDesks.push(response.data)
          return { success: true, message: response.message }
        } else {
          this.error = response.message
          return { success: false, message: response.message }
        }
      } catch (err: unknown) {
        console.error('Error al crear escritorio:', err)
        this.error = 'No se pudo crear el escritorio.'
        return { success: false, message: this.error }
      } finally {
        this.loading = false
      }
    },

    async updateDesk(
      id: string,
      payload: {
        deskCode: number
        officeId: string
        posX: number
        posY: number
        rotation: number
      },
    ) {
      this.loading = true
      this.error = null

      try {
        const response = await deskService.updateDesk(id, payload)

        if (response.success) {
          // Buscamos el escritorio usando 'deskId' porque es el que usa tu tipo Desk
          const index = this.listaDesks.findIndex((desk) => desk.deskId === id)

          if (index !== -1) {
            // Actualizamos el objeto en la lista
            this.listaDesks[index] = response.data
          }

          return { success: true, message: response.message }
        } else {
          this.error = response.message
          return { success: false, message: response.message }
        }
      } catch (err: unknown) {
        console.error('Error al actualizar escritorio:', err)
        this.error = 'No se pudo actualizar el escritorio.'
        return { success: false, message: this.error }
      } finally {
        this.loading = false
      }
    },

    async deleteDesk(deskId: string) {
      this.loading = true
      this.error = null

      try {
        await deskService.deleteDesk(deskId)

        this.listaDesks = this.listaDesks.filter((desk) => desk.deskId !== deskId)

        return { success: true, message: 'Escritorio eliminado correctamente' }
      } catch (err: unknown) {
        console.error('Error al eliminar escritorio:', err)
        this.error = 'No se pudo eliminar el escritorio.'

        await this.checkDisponibilidad()

        return { success: false, message: this.error }
      } finally {
        this.loading = false
      }
    },

    async checkDisponibilidad() {
      if (!this.officeId || !this.fechaSeleccionada) return

      this.loading = true
      this.error = null

      try {
        this.listaDesks = await deskService.getDeskMap(this.officeId, this.fechaSeleccionada)
      } catch (err) {
        this.error = 'No se pudo conectar con el servidor. Inténtalo de nuevo.'
        console.error('Error al obtener el mapa de escritorios:', err)
      } finally {
        this.loading = false
      }
    },
  },
})
