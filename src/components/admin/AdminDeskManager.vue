<template>
    <div class="admin-page-wrapper bg-grey-lighten-5">
        <v-main style="min-height: 100vh; display: block;">
            <v-container fluid class="pa-4 pt-0">


                <div class="map-controls-top mb-0">
                    <v-card elevation="2" class="rounded-xl border-0 overflow-hidden">
                        <div class="d-flex align-center pa-4 flex-wrap" style="gap: 32px;">


                            <div class="d-flex align-center">
                                <v-avatar color="primary-lighten-5" size="48" class="mr-4">
                                    <v-icon icon="mdi-wrench" color="primary" size="28"></v-icon>
                                </v-avatar>
                                <div>
                                    <div class="text-h6 font-weight-bold mb-n1">Editor de Puestos</div>
                                    <div class="text-caption text-grey-darken-1">Configuración de asignación en plano
                                    </div>
                                </div>
                            </div>

                            <v-divider vertical class="mx-2 hidden-sm-and-down"></v-divider>


                            <div class="d-flex align-center bg-white px-4 py-2 rounded-pill border shadow-sm">

                                <v-switch v-model="autoMode" color="success" hide-details inset
                                    density="comfortable"></v-switch>
                                <div class="ml-3">
                                    <div class="text-body-2 font-weight-bold">Modo Automático</div>
                                    <div class="text-caption" :class="autoMode ? 'text-success' : 'text-grey'">
                                        {{ autoMode ? 'Activado: Clic para añadir' : 'Desactivado: Clic para editar' }}
                                    </div>
                                </div>
                            </div>


                            <v-expand-x-transition>
                                <div v-if="autoMode"
                                    class="d-flex align-center bg-grey-lighten-4 rounded-pill pa-2 pr-5 border shadow-inner">
                                    <span class="text-caption font-weight-black text-uppercase mx-4 text-grey-darken-2"
                                        style="letter-spacing: 1.2px;">
                                        Rotación Fija
                                    </span>

                                    <v-btn-toggle v-model="autoRotation" mandatory density="compact" color="primary"
                                        variant="flat" class="rounded-pill overflow-hidden border">
                                        <v-btn :value="0" icon="mdi-arrow-right" size="small"></v-btn>
                                        <v-btn :value="90" icon="mdi-arrow-up" size="small"></v-btn>
                                    </v-btn-toggle>

                                    <v-text-field v-model.number="autoRotation" type="number" suffix="º"
                                        density="compact" hide-details variant="outlined" bg-color="white"
                                        class="ml-4 font-weight-bold rounded-lg custom-degree-input"
                                        style="max-width: 90px"></v-text-field>
                                </div>
                            </v-expand-x-transition>
                        </div>
                    </v-card>
                </div>


                <div class="map-card-container">
                    <v-card class="rounded-lg border-0" style="overflow: visible !important; min-height: 600px;">
                        <div class="map-pull-up">

                            <DeskManager :isAdmin="true" :autoMode="autoMode" :autoRotation="autoRotation"
                                @desk-selected="onDeskSelected" />
                        </div>
                    </v-card>
                </div>

            </v-container>
        </v-main>


        <v-dialog v-model="showOptionsDialog" max-width="340px">
            <v-card class="rounded-xl pa-2">
                <v-card-title class="text-center font-weight-bold pt-4">
                    Puesto: {{ selectedDesk?.code }}
                </v-card-title>
                <v-card-text class="text-center text-body-2 text-medium-emphasis">
                    ¿Qué acción deseas realizar sobre este escritorio?
                </v-card-text>
                <v-card-actions class="flex-column ga-2 pb-4">
                    <v-btn block color="primary" variant="tonal" prepend-icon="mdi-pencil" class="rounded-pill"
                        @click="handleEditClick">
                        Modificar Diseño
                    </v-btn>
                    <v-btn block color="error" variant="text" prepend-icon="mdi-trash-can-outline"
                        @click="confirmDelete">
                        Eliminar Escritorio
                    </v-btn>
                    <v-btn block variant="plain" @click="showOptionsDialog = false">Cancelar</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>


        <v-dialog v-model="showDialog" max-width="450" persistent>
            <v-card class="rounded-xl pa-4">
                <v-card-title class="d-flex align-center font-weight-bold">
                    <v-icon :icon="isEdit ? 'mdi-pencil' : 'mdi-plus'" class="mr-2" color="primary"></v-icon>
                    {{ isEdit ? 'Editar Escritorio' : 'Nuevo Escritorio' }}
                </v-card-title>

                <v-card-text>
                    <v-form ref="formRef">
                        <v-text-field v-model="formData.code" label="Código del Puesto" variant="outlined" type="number"
                            prepend-inner-icon="mdi-numeric" class="mb-2" autofocus></v-text-field>

                        <div class="d-flex ga-4">
                            <v-text-field v-model="formData.posX" label="Coord X" variant="outlined" readonly
                                density="compact"></v-text-field>
                            <v-text-field v-model="formData.posY" label="Coord Y" variant="outlined" readonly
                                density="compact"></v-text-field>
                            <v-text-field v-model.number="formData.rotation" label="Rotación" variant="outlined"
                                suffix="º" density="compact" type="number"></v-text-field>
                        </div>
                    </v-form>
                </v-card-text>

                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn variant="text" @click="showDialog = false">Cancelar</v-btn>
                    <v-btn color="primary" variant="flat" class="px-6 rounded-pill" :loading="loading"
                        @click="submitDesk">
                        {{ isEdit ? 'Guardar Cambios' : 'Confirmar' }}
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<script setup lang="ts">
import { useDeskForm } from '../../composables/admin/useDeskForm';
import { useDeskActions } from '../../composables/admin/useEditOrDelete';
import { useDesksStore } from '../../stores/desks';
import type { Desk } from '../../types/desk';
import DeskManager from './DeskManager.vue';

const desksStore = useDesksStore();

// COMPOSABLE DE FORMULARIO
const {
    autoMode,
    autoRotation,
    formData,
    formRef,
    showDialog,
    isEdit,
    loading,
    openUpdateDialog,
    submitDesk
} = useDeskForm();


// Gestiona el menú intermedio y la eliminación
const {
    showOptionsDialog,
    selectedDesk,
    openOptions,
    confirmDelete
} = useDeskActions(desksStore);

/**
 * Evento capturado desde DeskManager al pinchar un escritorio existente
 */
const onDeskSelected = (desk: Desk) => {

    if (!autoMode.value) {
        openOptions(desk);
    }
};


// Al elegir "Modificar" en el menú de acciones

const handleEditClick = () => {
    if (selectedDesk.value) {
        showOptionsDialog.value = false; // Cerramos el menú pequeño
        openUpdateDialog(selectedDesk.value); // Abrimos el formulario cargando los datos del escritorio
    }
};
</script>

<style scoped>
.admin-page-wrapper {
    width: 100%;
    min-height: 100vh;
}

.v-container {
    max-width: 100% !important;
    padding-top: 0 !important;
}

.map-controls-top {
    position: relative;
    z-index: 10;
}

.map-card-container {
    width: 100%;
    margin-top: 7vh !important;
    position: relative;
    z-index: 1;
    transition: transform 0.3s ease;
}

.map-card-container :deep(.v-card) {
    margin-top: 0 !important;
    padding-top: 0 !important;
}

.shadow-inner {
    box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.05) !important;
}

.custom-degree-input :deep(.v-field__input) {
    padding-top: 4px !important;
    padding-bottom: 4px !important;
    min-height: 36px !important;
    text-align: center;
    font-size: 0.9rem;
}

:deep(.v-btn-group--density-compact.v-btn-group) {
    height: 38px;
    background-color: white !important;
}

.v-card--variant-elevated {
    box-shadow: 0 10px 30px -12px rgba(0, 0, 0, 0.1) !important;
}

:deep(.v-selection-control__wrapper) {
    margin-right: 0px !important;
}

:deep(.map-viewport),
:deep(.admin-map-container) {
    padding-top: 0 !important;
    margin-top: 0 !important;
    line-height: 0 !important;
}
</style>