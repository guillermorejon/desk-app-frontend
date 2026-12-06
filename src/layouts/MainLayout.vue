<template>
    <div class="layout-container">
        <header class="main-header">
            <img src="@/assets/logo.png" alt="Logo de Desk App" class="logo">

            <nav class="nav-links">
                <router-link to="/">Inicio</router-link>
                <router-link to="/reservas" class="reservas-link">
    Reservas

    <span
        v-if="reservationStore.pendingToConfirmCount > 0"
        class="pending-badge"
    >
        {{ reservationStore.pendingToConfirmCount }}
    </span>
</router-link>
            </nav>

            <div class="auth-section">
                <template v-if="authStore.isAuthenticated">
                    <!-- Contenedor del Dropdown -->
                    <div class="user-dropdown">
                        <div class="user-pill">
                            <UserAvatar
                                :src="miFotoUrl"
                                :size="35"
                                            />
                            <!-- Hemos quitado la flecha de aquí -->
                            <span class="nav-username">{{ authStore.user?.fullName }}</span>
                        </div>

                        <!-- Menú Desplegable -->
                        <div class="dropdown-menu">
                            <router-link v-if="authStore.isAdmin" to="/admin" class="dropdown-item admin-item">
                                ⚙ Administración
                            </router-link>
                            <button @click="authStore.logout" class="dropdown-item logout-item">
                                🚪 Cerrar sesión
                            </button>
                        </div>
                    </div>
                </template>

                <a v-else :href="`${API_URL}/oauth2/authorization/azure`" class="btn-login">
                    Iniciar sesión
                </a>
            </div>
        </header>

        <main class="content">
            <router-view />
        </main>
    </div>
</template>

<script setup lang="ts">
import { API_URL } from '@/utils/api'
import { computed } from 'vue';
import { useAuthStore } from '../stores/auth';
import { onMounted } from 'vue'
import { useReservationsStore } from '@/stores/reservation'
import UserAvatar from '@/components/common/UserAvatar.vue'

const authStore = useAuthStore();
const reservationStore = useReservationsStore()
const miFotoUrl = computed(() => {
    const salt = authStore.userId || Date.now();
    return `${API_URL}/api/users/me/photo?v=${salt}`;
});

onMounted(() => {
    if (authStore.isAuthenticated) {
        reservationStore.loadReservations()
    }
})
</script>

<style scoped>
/* ESTRUCTURA BASE */
.layout-container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: var(--civi-fondo);
    color: var(--civi-texto);
}

.content {
    flex: 1;
    padding: 30px;
}

/* HEADER MÁS ESTRECHO */
.main-header {
    background: linear-gradient(to top, #FF5038, #FFA467);
    padding: 0.4rem 2rem;
    /* Reducido de 0.8rem a 0.4rem para hacerlo más estrecho */
    display: flex;
    justify-content: flex-start;
    align-items: center;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    height: 65px;
    /* Altura fija para control total de la estrechez */
}

.logo {
    width: 120px;
    /* Reducido un poco para acompañar la estrechez del header */
    height: auto;
}

.nav-links {
    display: flex;
    gap: 30px;
    margin-left: 40px;
}

.nav-links a {
    color: var(--civi-blanco);
    text-decoration: none;
    font-weight: 600;
    font-size: 1.2rem;
    /* Ajustado de 1.51rem para que no colapse el header estrecho */
    transition: color 0.3s ease;
    padding-bottom: 2px;
}

.nav-links a:hover {
    color: var(--civi-acento);
}

.nav-links a.router-link-active {
    color: var(--civi-blanco);
    border-bottom: 2px solid transparent;
}

/* SECCIÓN DE AUTENTICACIÓN Y DROPDOWN */
.auth-section {
    display: flex;
    align-items: center;
    gap: 15px;
    margin-left: auto;
}

.user-dropdown {
    position: relative;
    display: inline-block;
}

/* PILL DEL USUARIO CORREGIDO */
.user-pill {
    display: flex;
    align-items: center;
    gap: 10px;
    background-color: var(--civi-fondo);
    color: var(--civi-texto);
    padding: 4px 15px 4px 4px;
    /* Padding ajustado para ser más compacto */
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.2s ease;
}

/* FOTO SIN DESCUADRES */


.nav-username {
    font-weight: 600;
    font-size: 0.9rem;
    white-space: nowrap;
}

/* MENÚ DESPLEGABLE MEJORADO */
.dropdown-menu {
    display: none;
    position: absolute;
    top: 100%;
    right: 0;
    background-color: white;
    min-width: 200px;
    box-shadow: 0px 10px 25px rgba(0, 0, 0, 0.15);
    border-radius: 10px;
    z-index: 1000;
    overflow: hidden;
    margin-top: 8px;
    border: 1px solid rgba(0, 0, 0, 0.05);
    padding: 5px 0;
}

.user-dropdown:hover .dropdown-menu {
    display: block;
}

.dropdown-item {
    display: flex;
    align-items: center;
    padding: 10px 16px;
    text-decoration: none;
    color: var(--civi-texto);
    font-weight: 500;
    font-size: 0.9rem;
    transition: background 0.2s;
    border: none;
    width: 100%;
    text-align: left;
    cursor: pointer;
    background: none;
}

.dropdown-item:hover {
    background-color: #f8f9fa;
}

.admin-item {
    color: #ff5038;
    font-weight: 700;
    border-bottom: 1px solid #f0f0f0;
}

.logout-item {
    color: #d32f2f;
}

/* Puente invisible para suavizar el hover */
.user-dropdown::after {
    content: "";
    position: absolute;
    width: 100%;
    height: 15px;
    bottom: -15px;
}

/* BOTONES */
.btn-login {
    padding: 8px 18px;
    border-radius: 6px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
    text-decoration: none;
    border: none;
    font-size: 0.9rem;
    background-color: var(--civi-acento);
    color: var(--civi-blanco);
}

.btn-login:hover {
    filter: brightness(0.9);
    transform: translateY(-1px);
}

/* FOOTER */
.main-footer {
    text-align: center;
    padding: 15px;
    background: var(--civi-fondo);
    border-top: 1px solid var(--civi-secundario);
    font-size: 0.9rem;
    color: var(--civi-secundario);
}

.reservas-link {
    display: flex;
    align-items: center;
    gap: 8px;
}

.pending-badge {
    background-color: #d32f2f;
    color: white;

    min-width: 20px;
    height: 20px;

    border-radius: 999px;

    display: flex;
    align-items: center;
    justify-content: center;

    font-size: 0.75rem;
    font-weight: bold;

    padding: 0 6px;
}
</style>