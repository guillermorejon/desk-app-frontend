import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

// Layout: se carga siempre, por eso va en el bundle principal
import MainLayout from '../layouts/MainLayout.vue'

import { API_URL } from '@/utils/api'

// Vistas cargadas bajo demanda (code-splitting): cada una genera su propio chunk
// Vistas Principales (Nivel 1)
const HomeView = () => import('../views/HomeView.vue')
const ReservasView = () => import('../views/ReservasView.vue')
const AdminView = () => import('../views/AdminView.vue')

// Componentes de Administración (Nivel 2 - Hijos de Admin)
const AdminPanel = () => import('@/components/admin/AdminPanel.vue')
const AdminDeskManager = () => import('@/components/admin/AdminDeskManager.vue')
const OfficeCreateForm = () => import('@/components/admin/OfficeCreateForm.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'home',
          component: HomeView,
        },
        {
          path: 'reservas',
          name: 'reservas',
          component: ReservasView,
        },
        {
          path: 'admin',
          component: AdminView,
          children: [
            {
              path: '',
              name: 'admin-panel',
              component: AdminPanel,
            },
            {
              path: 'desk-manager',
              name: 'AdminDeskManager',
              component: AdminDeskManager,
            },
            {
              path: 'offices',
              name: 'OfficeAdministrator',
              component: OfficeCreateForm,
            },
          ],
        },
      ],
    },
  ],
})

// --- Guardia de Navegación ---
let isFirstLoad = true
router.beforeEach(async (to) => {
  const authStore = useAuthStore()
  if (isFirstLoad) {
    await authStore.checkSession()
    isFirstLoad = false
  }
  const needsAuth = to.matched.some((record) => record.meta.requiresAuth)
  if (needsAuth && !authStore.isAuthenticated) {
    window.location.href = `${API_URL}/oauth2/authorization/azure`
    return false
  }
  return true
})

export default router
