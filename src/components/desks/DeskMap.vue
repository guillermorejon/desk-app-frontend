<template>
    <div class="mapa-container" :class="{ 'esta-cargando': deskStore.loading }">
        <div v-if="deskStore.loading" class="overlay-estado">
            <div class="spinner"></div>
            <span>Cargando plano...</span>
        </div>

        <div class="wrapper-relativo">
            <!-- Capa Fondo -->
            <div v-html="svgRawContent" class="mapa-svg-inyectado" @click="manejarClick"></div>

            <!-- Capa Interactiva (Rectángulos) -->
            <svg class="mapa-interactivo" :viewBox="dynamicViewBox" preserveAspectRatio="xMidYMid meet">

                <!-- ENVOLTORIO MÁGICO -->
                <g v-for="desk in deskStore.listaDesks" :key="desk.deskId"
                    :transform="`translate(${desk.posX / 100}, ${desk.posY / 100})`">

                    <defs>
                        <clipPath :id="`clip-${desk.deskId}`">
                            <rect x="-27" y="-16" width="54" height="32" rx="2"
                                :transform="`rotate(${desk.rotation || 0})`" />
                        </clipPath>
                    </defs>

                    <!-- Rectángulo del escritorio -->
                    <rect x="-27" y="-16" width="54" height="32" rx="2" class="rect-escritorio escritorio"
                        :class="{
                        'free': desk.available,
                        'pending': desk.reservationStatus === 'PENDING',
                        'active': desk.reservationStatus === 'ACTIVE',
                        'es-mio': esMiReserva(desk)
                    }"
                        :transform="`rotate(${desk.rotation || 0})`" @mouseenter="manejarMouseOverPunto($event, desk)"
                        @mouseleave="ocultarConRetardo" @click="ejecutarAccionMesa(desk, $event)" />

                    <!-- Imagen de usuario si está ocupado -->
                    <image v-if="desk.reservationStatus === 'ACTIVE'" :href="getUserPhotoUrl(desk.userId, true)" x="-32" y="-32" width="64"
                        height="64" preserveAspectRatio="xMidYMid slice" :clip-path="`url(#clip-${desk.deskId})`"
                        style="pointer-events: none;" />

                    <rect v-if="esMiReserva(desk)" x="-27" y="-16" width="54" height="32" rx="2"
                        class="borde-mi-reserva" :transform="`rotate(${desk.rotation || 0})`" />

                    <!-- Texto del código -->
                    <text v-if="desk.available || desk.reservationStatus === 'PENDING'" x="0" y="0" class="texto-codigo" text-anchor="middle"
                        dominant-baseline="central">
                        {{ desk.code }}
                    </text>

                </g>

            </svg>

            <!-- Tooltip -->
            <div v-if="deskConRatonEncima" class="contenedor-tooltip-flotante" :style="posicionTarjeta"
                @mouseenter="mantenerTarjeta" @mouseleave="ocultarConRetardo">
                <DeskCard :desk="deskConRatonEncima" :is-mine="esMiReserva(deskConRatonEncima)"
                    :photo-url="getUserPhotoUrl(deskConRatonEncima.userId, true)"
                    @cancel="confirmarCancelacion(deskConRatonEncima?.reservationId)" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {  nextTick, onMounted, ref, watch } from 'vue';
import { useTarjetaReserva } from '../../composables/useTarjetaReserva';
import { useAuthStore } from '../../stores/auth';
import { useDesksStore } from '../../stores/desks';
import type { Desk } from '../../types/desk';
import DeskCard from './DeskCard.vue';
import { getUserPhotoUrl } from '@/services/photoService'
import { useReservationsStore } from '@/stores/reservation.ts';

const dynamicViewBox = ref("0 0 1000 1000");
const deskStore = useDesksStore();
const authStore = useAuthStore();
const reservationStore = useReservationsStore();
const svgRawContent = ref('');
const props = defineProps<{ mapSvg: string, isAdmin?: boolean; }>();
const emit = defineEmits(['selectDesk']);
const {
    deskConRatonEncima,
    manejarMouseEnter,
    ocultarConRetardo,
    mantenerTarjeta,
    posicionTarjeta
} = useTarjetaReserva();



const cargarMapaYEstilos = async () => {
    if (!props.mapSvg) return;

    try {
        const res = await fetch(props.mapSvg);

        if (!res.ok) {
            console.error(`Error 404: No se encuentra el archivo en public${props.mapSvg}`);
            return;
        }

        const textoSvg = await res.text();
        const match = textoSvg.match(/viewBox=["']([^"']+)["']/);
        if (match && match[1]) {
            dynamicViewBox.value = match[1];
        } else {

            console.warn(" El SVG no tiene viewBox. Usando dimensiones por defecto.");
            dynamicViewBox.value = "0 0 1000 1000";
        }
        // Limpiamos y asignamos
        svgRawContent.value = textoSvg.replace(/^<\?xml.*\?>/g, "").trim();

        await nextTick();
        actualizarEstilosMapa();

    } catch (e) {
        console.error(e);
    }
};

const actualizarEstilosMapa = () => {
    const container = document.querySelector('.mapa-svg-inyectado')
    if (!container) return

    deskStore.listaDesks.forEach(desk => {
        // Buscamos el ID en el SVG (recuerda poner id="desk-XXXX" en el SVG)
        const el = container.querySelector(`#desk-${desk.deskId}`) ||
            container.querySelector(`[data-id="${desk.deskId}"]`)

        if (el) {
            el.classList.remove('libre', 'ocupado', 'es-mia')
            el.classList.add('desk-interactivo', desk.available ? 'libre' : 'ocupado')
            if (!desk.available && desk.userId === authStore.userId) {
                el.classList.add('es-mia')
            }
        }
    })
}

// --- EVENTOS ---

const manejarClick = (event: MouseEvent) => {
    if (props.isAdmin) return;

    const target = (event.target as HTMLElement).closest('.desk-interactivo');
    if (!target) return;

    const deskId = target.getAttribute('id')?.replace('desk-', '') || target.getAttribute('data-id');
    const desk = deskStore.listaDesks.find(d => d.deskId === deskId);

    if (desk?.available) {
    emit('selectDesk', desk)
}
};
const ejecutarAccionMesa = (desk: Desk, event: MouseEvent) => {
    if (props.isAdmin) {

        return;
    }

    // Si es usuario normal, sí frenamos el evento para que no se mueva el mapa
    event.stopPropagation();

    if (desk?.available) {
    emit('selectDesk', desk)
}
};

/**
 * Mantenemos el tooltip para que se vea la info al pasar el ratón
 */
const manejarMouseOverPunto = (event: MouseEvent, desk: Desk) => {
    if (desk) {
        manejarMouseEnter(event, desk);
    }
};

// --- WATCHERS Y LIFECYCLE ---

onMounted(async () => {
    await cargarMapaYEstilos();
});

watch(
    () => deskStore.listaDesks,
    () => {
        actualizarEstilosMapa();
    },
    { deep: true }
);

watch(
    () => props.mapSvg,
    async (nuevaUrl) => {
        if (nuevaUrl) {
            await cargarMapaYEstilos();
        }
    }
);

const esMiReserva = (desk: Desk) => !desk.available && desk.userId === authStore.userId;

const confirmarCancelacion = async (
    reservationId: string | undefined
) => {

    if (!reservationId) return;

    if (
        confirm('¿Deseas cancelar esta reserva?')
    ) {

        await reservationStore.cancelReservation(
            reservationId
        )

        await deskStore.checkDisponibilidad()

        deskConRatonEncima.value = null
    }
};
</script>

<style scoped>
/* 1. CONTENEDOR PRINCIPAL */
.mapa-container {
    flex: 1;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    min-height: 400px;
    background-color: #f5f5f5;
    overflow: hidden;
}

/* 2. WRAPPER DEL SVG (Contenedor de ambas capas) */
.wrapper-relativo {
    position: relative;
    width: 100%;
    height: auto;
    line-height: 0;
    /* Evita espacios extra debajo del SVG */
}

/* 3. CAPA DE FONDO (El SVG que entra por v-html) */
.mapa-svg-inyectado :deep(svg) {
    width: 100% !important;
    height: auto !important;
    display: block;
    margin: 0 auto;
}

/* Estilos para los muebles del fondo (capa de arquitectura) */
/* Esto es lo que detecta el Administrador al hacer clic */
.mapa-svg-inyectado :deep(.escritorio) {
    transition: all 0.2s ease;
    cursor: cell;
    /* Cursor especial para indicar "crear" */
    pointer-events: all !important;
    /* Vital para que el admin pueda clicarlo */
}

.mapa-svg-inyectado :deep(.escritorio:hover) {
    filter: brightness(0.9);
    /* Se oscurece un poco al pasar el ratón */
}

/* 4. NUEVA CAPA INTERACTIVA (Puntos de escritorios) */
.mapa-interactivo {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    /* Deja que los clics pasen al fondo, pero permite clics en los puntos */
    pointer-events: none;
    z-index: 2;
}


.rect-escritorio {
    fill: #9e9e9e;
    pointer-events: all !important;
    cursor: pointer !important;
    /* Gris por defecto */
    stroke: #333333;
    /* Borde oscuro */
    stroke-width: 2px;
    cursor: pointer;
    transition: fill 0.3s ease;
}

/* Color cuando ESTÁ DISPONIBLE (Verde) */
.rect-escritorio.free {
    fill: #4CAF50;
}

.rect-escritorio.active {
    fill: #F44336;
}

.rect-escritorio.pending {
    fill: #FFC107;
}


.borde-mi-reserva {
    fill: none;
    /* No tapamos la foto */
    stroke: #2196F3;
    /* Color azul de tu reserva */
    stroke-width: 4px;
    /* Un borde gruesito para que destaque */
    pointer-events: none;
    /* Importante: para que no bloquee los clics */
}

/* Estilos para el texto del código de la mesa */
.texto-codigo {
    fill: #FFFFFF !important;
    font-weight: bold;
    /* Texto en blanco para que contraste con el verde/rojo */
    font-size: 14px;
    font-weight: bold;
    pointer-events: none;

}

/* 5. TOOLTIP Y CARD */
.contenedor-tooltip-flotante {
    position: fixed;
    /* Se mantiene fixed para usar coordenadas de pantalla */
    z-index: 9999;
    pointer-events: auto;
    display: flex;
    flex-direction: column;
    animation: fadeIn 0.2s ease-out;
}

/* 6. ESTADOS DE CARGA */
.overlay-estado {
    position: absolute;
    inset: 0;
    background: rgba(255, 255, 255, 0.8);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    z-index: 10;
    gap: 12px;
}

.spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #2196F3;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

/* 7. ANIMACIONES */
@keyframes spin {
    100% {
        transform: rotate(360deg);
    }
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(5px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>