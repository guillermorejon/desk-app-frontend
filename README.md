# Desk App – Frontend

Web application for booking office desks (*hot desking*). Users pick an office and a date, see the free desks on the floor map and manage their own bookings. It includes an admin panel for offices and desks.

The API lives in the [desk-app-backend](https://github.com/guillermorejon/desk-app-backend) repository.

## Context

Project developed during my internship. This repository holds its final state and is kept closed as a sample of that work.

Only these changes were made to publish it, with no new functionality:

- Renamed the project and replaced the logo with an unbranded one.
- Removed the real office floor plan and the environment configuration (`.env`).
- Lazy-loaded the router views to reduce the initial bundle.

## Features

- **Home**: office and date filters, and a floor map with the available desks.
- **Bookings**: list of your own bookings with their actions (confirm, cancel).
- **Admin**: create offices and manage the desks of each one.
- **Session**: sign-in with Microsoft (OAuth2 handled by the backend) and the user's profile photo.

## Stack

- Vue 3 and TypeScript
- Vite
- Vuetify and Material Design Icons
- Pinia (state) and Vue Router
- Axios

## Getting started

Requirements: Node.js `^20.19.0` or `>=22.12.0`, and the backend running.

1. Copy `.env.example` to `.env` and set the backend URL (`VITE_API_URL`).
2. Install the dependencies and start the dev server:

```powershell
npm install
npm run dev
```

The app opens at `http://localhost:5173`.

Floor plans are not included in the repository: put your SVG files in `public/maps/` (see [public/maps/README.md](public/maps/README.md)).

## Scripts

| Command           | Description                     |
| ----------------- | ------------------------------- |
| `npm run dev`     | Dev server with hot reload      |
| `npm run build`   | Type-check and production build |
| `npm run preview` | Serves the production build     |
| `npm run lint`    | Linter                          |
