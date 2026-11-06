# Exam Template

Fullstack-skabelon med Svelte på frontend og Node.js/Express på backend.

## Tech stack

- **Client:** Svelte 5, Vite, svelte-routing
- **Server:** Node.js, Express 5, dotenv, nodemon

## Struktur

```
client/   # Svelte + Vite frontend
server/   # Express API (routers, middleware, services, database, util)
```

## Kom i gang

### Server

```bash
cd server
npm install
npm run start-dev   # udvikling med nodemon
npm start           # almindelig start
```

Lav en `.env`-fil i `server/` med de nødvendige miljøvariabler.

### Client

```bash
cd client
npm install
npm run dev         # starter Vite dev-server
npm run build       # bygger til produktion
```

## Forfatter

Felix Llambias
