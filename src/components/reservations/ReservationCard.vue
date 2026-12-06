<template>

    <v-card
        class="mb-4 reservation-card"
        elevation="2"
        rounded="lg"
    >

        <v-card-item>

            <div class="d-flex justify-space-between align-center">

                <div>
                    <v-card-title>
                        Desk {{ reservation.deskCode }}
                    </v-card-title>

                    <v-card-subtitle>
                        {{ reservation.date }}
                    </v-card-subtitle>
                </div>

                <v-chip
                    :color="statusColor"
                    variant="flat"
                >
                    {{ reservation.status }}
                </v-chip>

            </div>

        </v-card-item>

        <v-card-text>

            <div v-if="reservation.status === 'PENDING'">

                <span v-if="reservation.role === 'OWNER'">
                    Pendiente de tu confirmación
                </span>

                <span v-else>
                    Pendiente de confirmación por:
                    <strong>{{ reservation.ownerName }}</strong>
                </span>

            </div>

        </v-card-text>

        <v-card-actions>

            <v-btn
                v-if="
                    reservation.status === 'PENDING' &&
                    reservation.role === 'OWNER'
                "
                color="success"
                variant="flat"
                @click="$emit('confirm', reservation.id)"
            >
                Confirmar
            </v-btn>

            <v-btn
                color="error"
                variant="outlined"
                @click="$emit('cancel', reservation.id)"
            >
                Cancelar
            </v-btn>

        </v-card-actions>

    </v-card>

</template>

<script setup lang="ts">

import { computed } from 'vue'
import type { Reservation } from '@/types/reservation'

const props = defineProps<{
    reservation: Reservation
}>()

defineEmits([
    'confirm',
    'cancel'
])

const statusColor = computed(() => {

    switch (props.reservation.status) {

        case 'ACTIVE':
            return 'success'

        case 'PENDING':
            return 'warning'

        case 'CANCELLED':
            return 'grey'

        default:
            return 'primary'
    }
})

</script>

<style scoped>

.reservation-card {

    transition: all 0.2s ease;
}

.reservation-card:hover {

    transform: translateY(-2px);
}

</style>