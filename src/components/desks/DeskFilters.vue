<template>
    <div class="header-section">
        <div class="filtros-container">



            <div class="filtro-grupo">
                <office-list />
                <v-menu v-model="menuCalendario" :close-on-content-click="false" transition="scale-transition" offset-y>

                    <template v-slot:activator="{ props }">
                        <v-text-field class="input-calendario" :model-value="fechaVisible" label="Día"
                            prepend-inner-icon="mdi-calendar" readonly v-bind="props" density="compact"
                            variant="outlined" hide-details :disabled="deskStore.loading">
                        </v-text-field>
                    </template>

                    <v-date-picker :min="minDate" :max="maxDate" :allowed-dates="diasPermitidos"
                        @update:modelValue="alCambiarFecha" hide-header first-day-of-week="1" color="primary"
                        show-adjacent-months>
                    </v-date-picker>
                </v-menu>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useCalendar } from '../../composables/useCalendar';
import { useDesksStore } from '../../stores/desks';
import officeList from '../offices/OfficeList.vue';
const deskStore = useDesksStore();

const {
    menuCalendario,
    minDate,
    maxDate,
    diasPermitidos,
    fechaVisible,
    alCambiarFecha
} = useCalendar();
</script>

<style scoped>
.header-section {
    flex-shrink: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid #eee;
    background: white;
    z-index: 30;
}

.header-section h2 {
    font-size: 1.1rem;
    margin: 0;
    color: #333;
}

.subtitulo {
    font-size: 0.8rem;
    margin: 0;
    color: #666;
}


.filtros-container {
    display: flex;
    gap: 1rem;
}

.filtro-grupo {
    display: flex;
    align-items: flex-end;
    gap: 8px;
}

.filtro-grupo label {
    font-size: 0.8rem;
    font-weight: 600;
}

.input-control {
    padding: 4px 8px;
    font-size: 0.9rem;
    height: 32px;
    border-radius: 6px;
    border: 1px solid #ddd;
}

.input-calendario {
    min-width: 150px;
}

:deep(.v-date-picker-controls__year) {
    visibility: hidden !important;
}
</style>