import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import { reservationService } from '@/services/reservationService'
import type { Reservation } from '@/types/reservation'

export const useReservationsStore = defineStore('reservations', () => {

    const reservations = ref<Reservation[]>([])
    const loading = ref(false)

    const activeReservations = computed(() => {
        return reservations.value.filter(
        reservation => reservation.status !== 'CANCELLED'
        )
    })

    const pendingToConfirmCount = computed(() => {
        return reservations.value.filter(
            reservation =>
                reservation.status === 'PENDING' &&
                reservation.role === 'OWNER'
        ).length
    })

    const loadReservations = async () => {
        loading.value = true

        try {
            reservations.value = await reservationService.getMyReservations()
        } catch (e) {
            console.error('Error cargando reservas', e)
        } finally {
            loading.value = false
        }
    }

    const createReservation = async (
        ownerId: string,
        deskId: string,
        date: string
    ) => {

        await reservationService.createReservation(
            ownerId,
            deskId,
            date
        )

        await loadReservations()
    }

    const confirmReservation = async (
        reservationId: string
    ) => {

        await reservationService.confirmReservation(
            reservationId
        )

        await loadReservations()
    }

    const cancelReservation = async (
        reservationId: string
    ) => {

        await reservationService.cancelReservation(
            reservationId
        )

        await loadReservations()
    }

    return {
        reservations,
        loading,

        pendingToConfirmCount,
        activeReservations,

        loadReservations,
        createReservation,
        confirmReservation,
        cancelReservation
    }
})