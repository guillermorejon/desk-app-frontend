export type Reservation = {
    id: string
    deskId: string
    deskCode: number
    ownerId?: string
    ownerName?: string
    date: string
    status: 'ACTIVE' | 'PENDING' | 'CANCELLED'
    role: 'OWNER' | 'CREATOR'
}