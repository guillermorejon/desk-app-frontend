export interface Desk {
  deskId: string
  reservationId?: string
  code: string
  available: boolean
  userId?: string
  userName?: string
  reservationStatus?: 'ACTIVE' | 'PENDING' | 'CANCELLED' | null
  posX: number
  posY: number
  rotation: number
}
