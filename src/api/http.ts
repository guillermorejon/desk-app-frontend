import axios from 'axios'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

  // Permite que el navegador envíe la Cookie de sesion (JSESSIONID) a Spring
  withCredentials: true,

  headers: {
    'Content-Type': 'application/json',
  },
})

export default http
