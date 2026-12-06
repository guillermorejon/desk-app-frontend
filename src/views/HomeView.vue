<template>
    <div class="disponibilidad-view">
        <DeskFilters />

        <main class="mapa-wrapper-principal">
            <DeskMap
  v-if="oficinaSeleccionada"
  :mapSvg="`/maps/${oficinaSeleccionada!.mapSvg}`"
  @selectDesk="onSelectDesk"
/>
        </main>
        <div v-if="showModal" style="position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; justify-content: center; align-items: center; z-index: 999;">
    
    <div style="background: white; padding: 20px; border-radius: 8px; width: 300px;">
        
        <h3>Reservar escritorio {{ selectedDesk?.code }}</h3>

        <button @click="reservarParaMi" style="margin-top: 10px; width: 100%;">
            Reservar para mí
        </button>

        <button @click="modoOtro = true" style="margin-top: 10px; width: 100%;">
            Reservar para otro
        </button>

        <button @click="cerrarModal" style="margin-top: 10px; width: 100%;">
            Cancelar
        </button>

        <div v-if="modoOtro" style="margin-top: 15px;">
    
    <input 
        v-model="searchQuery"
        placeholder="Buscar usuario..."
        style="width: 100%; padding: 5px;"
    />

    <ul v-if="searchResults.length">
        <li 
            v-for="user in searchResults" 
            :key="user.id"
            @click="seleccionarUsuario(user)"
            style="cursor: pointer; padding: 5px;"
        >
            {{ user.fullName }}
        </li>
    </ul>
    <button
    v-if="modoOtro && selectedUser"
    @click="reservar(selectedUser.id)"
    style="margin-top: 10px; width: 100%;"
>
    Confirmar reserva
</button>

</div>

    </div>
</div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useDesksStore } from '../stores/desks';
import { searchUsers } from '../services/userService';
import { useOfficeStore } from '@/stores/office';
import DeskFilters from '../components/desks/DeskFilters.vue';
import DeskMap from '../components/desks/DeskMap.vue';
import type { Desk } from '../types/desk'
import { useAuthStore } from '@/stores/auth';
import { useReservationsStore } from '@/stores/reservation.ts';
import type { UserSearch } from '@/types/userSearch'


const deskStore = useDesksStore();
const officeStore = useOfficeStore();
const reservationStore = useReservationsStore()

onMounted(() => {
    deskStore.checkDisponibilidad();
});

const oficinaSeleccionada = computed(() => {
    return officeStore.offices.find(o => o.id === deskStore.officeId);
});

const selectedDesk = ref<Desk | null>(null)
const showModal = ref(false)

const onSelectDesk = (desk : Desk) => {
    selectedDesk.value = desk
    showModal.value = true

}
const modoOtro = ref(false)
const authStore = useAuthStore()
const reservarParaMi = () => {
    if (!selectedDesk.value) return
    if (!authStore.userId) {
        console.error('Usuario no autenticado')
        return
    }

    reservar(authStore.userId)
}
const cerrarModal = () => {
    showModal.value = false
    selectedDesk.value = null
    modoOtro.value = false
}

const searchQuery = ref<string>('')
const searchResults = ref<UserSearch[]>([])
const selectedUser = ref<UserSearch  | null>(null)

const buscarUsuarios = async (query: string) => {

    if (!query || query.length < 2) {
        searchResults.value = []
        return
    }

    try {

        searchResults.value = await searchUsers(query)

    } catch (e) {

        console.error(
            'Error buscando usuarios',
            e
        )

    }
}
watch(searchQuery, (value) => {
    buscarUsuarios(value)
})
const seleccionarUsuario = (user : UserSearch) => {
    selectedUser.value = user
    searchQuery.value = user.fullName
    searchResults.value = []
}

const reservar = async (ownerId: string) => {
    if (!selectedDesk.value) return

    try {
        await reservationStore.createReservation(
            ownerId,
            selectedDesk.value.deskId,
            deskStore.fechaSeleccionada
        )


        cerrarModal()
        await deskStore.checkDisponibilidad()

    } catch (e) {
        console.error('Error creando reserva', e)
    }
}
</script>

<style scoped>
.disponibilidad-view {

    height: calc(100dvh - 70px);
    width: 100vw;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    margin: 0;
    padding: 0 20px;
    box-sizing: border-box;
    background-color: #fff;
}


.mapa-wrapper-principal {

    flex: 1;

    min-height: 0;
    position: relative;
    width: 100%;
    display: flex;
    flex-direction: column;
}
</style>