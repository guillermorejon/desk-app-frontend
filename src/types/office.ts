export interface Office {
  id: string
  name: string
  location: string
  mapSvg: string
}

export interface OfficeRequest {
  name: string
  location: string
  mapSvg: string
}

export interface EntityResponse<T> {
  data: T
  message: string
  success: boolean
}
