import http from '../api/http'
import type { EntityResponse, Office, OfficeRequest } from '../types/office'

export const officeService = {
  async addOffice(data: OfficeRequest): Promise<EntityResponse<Office>> {
    const response = await http.post<EntityResponse<Office>>('/api/offices/add', data)
    return response.data
  },

  async getAll(): Promise<Office[]> {
    const response = await http.get<EntityResponse<Office[]>>('/api/offices/all')
    return response.data.data
  },
}
