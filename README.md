# Desk App – Frontend

Aplicación web para la reserva de puestos de trabajo en oficina (*hot desking*). Desde ella se elige oficina y fecha, se ven los puestos libres sobre el mapa de la planta y se gestionan las reservas propias. Incluye un panel de administración para oficinas y puestos.

La API está en el repositorio [desk-app-backend](https://github.com/guillermorejon/desk-app-backend).

## Stack

- Vue 3 y TypeScript
- Vite
- Vuetify y Material Design Icons
- Pinia (estado) y Vue Router
- Axios

## Puesta en marcha

Requisitos: Node.js `^20.19.0` o `>=22.12.0`, y el backend en marcha.

1. Copia `.env.example` a `.env` y ajusta la URL del backend (`VITE_API_URL`).
2. Instala las dependencias y arranca el servidor de desarrollo:

```powershell
npm install
npm run dev
```

La aplicación se abre en `http://localhost:5173`.

Los planos de planta no se incluyen en el repositorio: coloca tus SVG en `public/maps/` (ver [public/maps/README.md](public/maps/README.md)).

## Scripts

| Comando           | Descripción                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga en caliente |
| `npm run build`   | Type-check y build de producción              |
| `npm run preview` | Sirve el build de producción                  |
| `npm run lint`    | Linter                                        |
