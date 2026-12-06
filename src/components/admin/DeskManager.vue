<template>
    <div class="admin-map-container">
        <div class="map-viewport" @click="onMapClick">
            <DeskMap v-if="mapUrl" :mapSvg="mapUrl" :isAdmin="isAdmin" />
            <div v-else class="loading-state">
                <v-progress-circular indeterminate color="primary"></v-progress-circular>
                <p>Cargando plano...</p>
            </div>
        </div>


        <v-snackbar v-model="snackbar.show" :color="snackbar.color" timeout="3000">
            {{ snackbar.text }}
            <template v-slot:actions>
                <v-btn variant="text" @click="snackbar.show = false">Cerrar</v-btn>
            </template>
        </v-snackbar>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue';
import DeskMap from '../../components/desks/DeskMap.vue';
import { useDeskForm } from '../../composables/admin/useDeskForm';
import { useDesksStore } from '../../stores/desks';
import { useOfficeStore } from '../../stores/office';

const props = defineProps<{
    isAdmin: boolean;
    autoMode: boolean;
    autoRotation: number;
}>();


const emit = defineEmits(['desk-selected']);

const deskStore = useDesksStore();
const officeStore = useOfficeStore();

const {
    openCreateDialog,
    quickSubmit,
    getNextCode,
} = useDeskForm();

const snackbar = reactive({
    show: false,
    text: '',
    color: ''
});

const mapUrl = computed(() => {
    const currentOffice = officeStore.offices.find(
        o => String(o.id) === String(deskStore.officeId)
    );
    return currentOffice?.mapSvg ? `/maps/${currentOffice.mapSvg}` : null;
});

const onMapClick = async (event: MouseEvent) => {
    const clickedElement = event.target as SVGElement;
    const target = clickedElement.closest('.escritorio') as SVGGraphicsElement | null;

    if (target) {
        const backgroundSvg = document.querySelector('.wrapper-relativo svg') as SVGSVGElement | null;
        if (!backgroundSvg) return;

        // --- CÁLCULO DE COORDENADAS ---
        const bbox = target.getBBox();
        const pt = backgroundSvg.createSVGPoint();
        pt.x = bbox.x + bbox.width / 2;
        pt.y = bbox.y + bbox.height / 2;

        const screenCTM = target.getScreenCTM();
        const svgInverseCTM = backgroundSvg.getScreenCTM()?.inverse();
        if (!screenCTM || !svgInverseCTM) return;

        const finalPoint = pt.matrixTransform(screenCTM).matrixTransform(svgInverseCTM);
        const x = Math.round(finalPoint.x * 100);
        const y = Math.round(finalPoint.y * 100);

        // BUSCAMOS EL OBJETO DESK REAL EN EL STORE
        const deskExistente = deskStore.listaDesks.find(d =>
            Math.abs(d.posX - x) < 50 && Math.abs(d.posY - y) < 50
        );

        if (!deskExistente) {

            if (props.autoMode) {
                const result = await quickSubmit(x, y, props.autoRotation);
                snackbar.text = result.success ? "Escritorio creado" : (result.message || "Error");
                snackbar.color = result.success ? "success" : "error";
                snackbar.show = true;
            } else {

                openCreateDialog(getNextCode(), x, y, props.autoRotation);
            }
        } else {

            emit('desk-selected', deskExistente);
        }
    }
};
</script>