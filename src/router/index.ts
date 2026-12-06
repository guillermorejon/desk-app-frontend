import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

// Layouts
import MainLayout from '../layouts/MainLayout.vue'

// Vistas Principales (Nivel 1)
import AdminView from '../views/AdminView.vue'
import HomeView from '../views/HomeView.vue'
import ReservasView from '../views/ReservasView.vue'

// Componentes de Administración (Nivel 2 - Hijos de Admin)
import AdminDeskManager from '@/components/admin/AdminDeskManager.vue'
import AdminPanel from '@/components/admin/AdminPanel.vue'
import OfficeCreateForm from '@/components/admin/OfficeCreateForm.vue'

import { API_URL } from '@/utils/api'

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
