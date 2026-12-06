import http from '../api/http'

interface EntityResponse<T> {
  data: T
  message: string
  success: boolean
}
interface CreateReservationResponse {
  reservationId: string
}
export const reservationService = {
async createReservation(
    ownerId: string,
    deskId: string,
    date: string,
  ): Promise<EntityResponse<CreateReservationResponse>> {
    const response = await http.put<EntityResponse<CreateReservationResponse>>(
      '/api/reservations',
      {
        ownerId,
        deskId,
        date,
      },
    )
    return response.data
  },

  async cancelReservation(reservationId: string): Promise<EntityResponse<null>> {
    const response = await http.delete(`/api/reservations/cancel/${reservationId}`)
    return response.data
  },

  

  async getMyReservations() {
    const response = await http.get('/api/reservations/me')
    return response.data
},

  async confirmReservation(reservationId: string) {
    await http.post(`/api/reservations/${reservationId}/confirm`)
}
}