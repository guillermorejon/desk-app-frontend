import { defineStore } from 'pinia'
import http from '../api/http'
import type { User } from '../types/user'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    loading: false,
    error: null as string | null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,

    isAdmin: (state) => state.user?.role === 'ADMIN',
    userId: (state) => state.user?.id,
  },

  // Funciones para interactuar con el Backend
  actions: {
    async checkSession() {
      this.loading = true
      try {
        const { data } = await http.get<User>('/api/users/me')

        this.user = data

        this.error = null
      } catch (err) {
        this.user = null
      } finally {
        this.loading = false
      }
    },

    async logout() {
      try {
        // Avisamos a Spring para que mate la JSESSIONID
        await http.post('/logout')
      } catch (err) {
        console.error('Error al cerrar sesión', err)
      } finally {
        this.user = null
        this.error = null
        window.location.href = 'http://localhost:8080/logout'
      }
    },
  },
})
