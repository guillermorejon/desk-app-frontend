# Desk App – Frontend

Aplicación web para la reserva de puestos de trabajo en oficina (*hot desking*). Desde ella se elige oficina y fecha, se ven los puestos libres sobre el mapa de la planta y se gestionan las reservas propias. Incluye un panel de administración para oficinas y puestos.

La API está en el repositorio [desk-app-backend](https://github.com/guillermorejon/desk-app-backend).

## Contexto

Proyecto desarrollado durante mis prácticas formativas. Este repositorio recoge su estado final y se mantiene cerrado como muestra de ese trabajo.

Para publicarlo solo se han hecho estos cambios, sin añadir funcionalidad:

- Renombrado del proyecto y sustitución del logo por uno sin marca.
- Retirada del plano real de la oficina y de la configuración de entorno (`.env`).
- Carga bajo demanda de las vistas del router para reducir el bundle inicial.

## Funcionalidades

- **Inicio**: filtros de oficina y fecha, y mapa de la planta con los puestos disponibles.
- **Reservas**: listado de las reservas propias con sus acciones (confirmar, cancelar).
- **Administración**: alta de oficinas y gestión de los puestos de cada una.
- **Sesión**: inicio de sesión con Microsoft (OAuth2 gestionado por el backend) y foto de perfil del usuario.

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
