import http from '../api/http'
import type { Desk } from '../types/desk'
import { API_URL } from '@/utils/api'
import { getUserPhotoUrl } from './photoService'

interface EntityResponse<T> {
  data: T
  message: string
  success: boolean
}
interface CreateReservationResponse {
  reservationId: string
}

export const deskService = {
  // Trae todos los escritorios y quién los ocupa.

  async getDeskMap(officeId: string, fecha: string): Promise<Desk[]> {
    // Axios espera un EntityResponse que dentro tiene un Array de Desks
    const response = await http.get<EntityResponse<Desk[]>>('/api/desks/map', {
      params: { officeId, date: fecha },
    })

    return response.data.data
  },

  //Trae una version sin datos del usuario.

  async getAvailableDesks(officeId: string, fecha: string): Promise<Desk[]> {
    const response = await http.get<EntityResponse<Desk[]>>('/api/desks/available', {
      params: { officeId, date: fecha },
    })

    return response.data.data
  },

  //Crear escritorio

  async createDesk(payload: {
    deskCode: number
    officeId: string
    posX: number
    posY: number
    rotation: number
  }): Promise<EntityResponse<Desk>> {
    const response = await http.post<EntityResponse<Desk>>('/api/desks/add', payload)

    return response.data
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
  ): Promise<EntityResponse<Desk>> {
    const response = await http.put<EntityResponse<Desk>>(`/api/desks/update/${id}`, payload)

    return response.data
  },
  deleteDesk: async (deskId: string) => {
    try {
      const response = await http.delete(`api/desks/delete/${deskId}`)
      return response.data
    } catch (error) {
      throw error
    }
  },

}
