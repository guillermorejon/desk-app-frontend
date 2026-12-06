<template>

    <v-card
        class="desk-card"
        elevation="6"
        rounded="lg"
    >

        <v-card-text class="d-flex align-center ga-3">
            

          

            <!-- Info -->
            <div class="flex-grow-1">

                <div class="desk-title">
                    Desk {{ desk.code }}
                </div>

                <div
                    v-if="!desk.available && desk.userName"
                    class="desk-user"
                >
                    {{ desk.userName }}
                </div>

                <div
                    v-else
                    class="desk-zone"
                >
                    Planta principal
                </div>

            </div>

            <!-- Estado -->
            <v-chip
                :color="desk.available ? 'success' : 'error'"
                size="small"
                variant="flat"
            >
                {{ desk.available ? 'Libre' : 'Ocupado' }}
            </v-chip>

            <!-- Cancel -->
            <v-btn
                v-if="isMine"
                color="error"
                size="small"
                variant="flat"
                @click.stop="$emit('cancel')"
            >
                Cancelar
            </v-btn>

        </v-card-text>

    </v-card>

</template>

<script setup lang="ts">

import type { Desk } from '../../types/desk'


defineProps<{
    desk: Desk
    isMine?: boolean
    photoUrl?: string
}>()

defineEmits<{
    (e: 'cancel'): void
}>()

</script>

<style scoped>

.desk-card {

    min-width: 320px;

    max-width: 380px;

    backdrop-filter: blur(10px);

    transition: all 0.2s ease;
}

.desk-card:hover {

    transform: translateY(-2px);
}

.desk-title {

    font-weight: 700;

    font-size: 0.95rem;
}

.desk-user {

    font-size: 0.85rem;

    color: #555;

    margin-top: 2px;
}

.desk-zone {

    font-size: 0.8rem;

    color: #888;

    margin-top: 2px;
}

</style>