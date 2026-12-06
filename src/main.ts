import { createPinia } from 'pinia'
import { createApp } from 'vue'

//Importaciones de Vuetify
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { es } from 'vuetify/locale'
import 'vuetify/styles'

import App from './App.vue'
import './assets/css/variables.css'
import router from './router'

// Crear la instancia de Vuetify
const vuetify = createVuetify({
  components,
  directives,
  locale: {
    locale: 'es',
    fallback: 'es',
    messages: { es },
  },
})

const app = createApp(App)

app.use(createPinia())
app.use(router)

// Inyectar Vuetify en la app
app.use(vuetify)

app.mount('#app')
