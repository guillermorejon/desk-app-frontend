<template>
    <div class="reservas-view">

        <h1 class="mb-6">Mis reservas</h1>

        <div v-if="reservationStore.loading">
            Cargando reservas...
        </div>

        <v-container fluid class="reservas-view">

    

    <v-row>

        <!-- OWNER -->
        <v-col cols="12" md="6">

            <h2 class="mb-4">Reservas recibidas</h2>

            <ReservationCard
                v-for="reservation in ownerReservations"
                :key="reservation.id"
                :reservation="reservation"
                @confirm="confirmReservation"
                @cancel="cancelReservation"
            />

        </v-col>

        <!-- CREATOR -->
        <v-col cols="12" md="6">

            <h2 class="mb-4">Reservas creadas</h2>

            <ReservationCard
                v-for="reservation in creatorReservations"
                :key="reservation.id"
                :reservation="reservation"
                @confirm="confirmReservation"
                @cancel="cancelReservation"
            />

        </v-col>

    </v-row>

</v-container>

    </div>
</template>

<script setup lang="ts">
import { computed, onMounted} from 'vue'
import { deskService } from '@/services/deskService'
import { useDesksStore } from '../stores/desks';
import { useReservationsStore } from '@/stores/reservation'
import ReservationCard from '@/components/reservations/ReservationCard.vue'

const deskStore = useDesksStore()
const reservationStore = useReservationsStore()
const ownerReservations = computed(() => {
    return reservationStore.activeReservations.filter(
        reservation => reservation.role === 'OWNER'
    )
})

const creatorReservations = computed(() => {
    return reservationStore.activeReservations.filter(
        reservation => reservation.role === 'CREATOR'
    )
})


const confirmReservation = async (
    reservationId: string
) => {

    try {

        await reservationStore.confirmReservation(
            reservationId
        )

        await deskStore.checkDisponibilidad()

    } catch (e) {
        console.error(
            'Error confirmando reserva',
            e
        )
    }
}

const cancelReservation = async (
    reservationId: string
) => {

    const confirmed = confirm(
        '¿Deseas cancelar esta reserva?'
    )

    if (!confirmed) return

    try {

        await reservationStore.cancelReservation(
            reservationId
        )

        await deskStore.checkDisponibilidad()

    } catch (e) {

        console.error(
            'Error cancelando reserva',
            e
        )

    }
}

onMounted(() => {
    reservationStore.loadReservations()
})
</script>

<style scoped>
.reservas-view {
    min-height: 100%;
    padding: 24px;
    background: #f7f8fa;
}

.reservation-card {
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 16px;
    margin-top: 12px;
}

.reservations-grid {

    display: grid;

    grid-template-columns: 1fr 1fr;

    gap: 18px;

    align-items: start;
}

.reservation-column {

    display: flex;

    flex-direction: column;

    gap: 16px;
}

.reservation-column h2 {

    margin-bottom: 8px;
}
</style>