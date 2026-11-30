# Mandatory II - Fullstack Auth

Fullstack auth-system med Svelte på frontend og Node.js/Express på backend. Projektet er en MTG Commander-side, hvor man kan oprette en bruger, logge ind og se beskyttede sider.

## Disclaimer

Der er massere af tomme filer i projektet, selvom det går imod clean code.
Projektet er heller ikke anset for at være fuldstændig færdigt, da jeg
formodentlig kan tage det videre til eksamensprojektet og rent faktisk
fylde resten ud. Det er ment som placeholder og er subject to change.

## Funktioner

- **Signup** med hashet password (bcrypt) og velkomstmail (Nodemailer + Ethereal)
- **Login/logout** med sessions (express-session)
- **Authorization i backend:** `isAuthenticated` middleware som beskytter `/api/favorites`
- **Authorization i frontend:** `PrivateRoute` sender brugere, der ikke er logget ind, til `/login`
- **Notifikationer** med svelte-sonner ved login, logout, signup og fejl

## Tech stack

- **Client:** Svelte 5, Vite, svelte-routing, svelte-sonner
- **Server:** Node.js, Express 5, express-session, bcrypt, Nodemailer, SQLite (`node:sqlite`)

## Struktur

```
client/   # Svelte + Vite frontend
server/   # Express API (routers, middleware, database, util)
```

## Kom i gang

### 1. Server

```bash
cd server
npm install
```

Kopiér `.env.example` til `.env` og udfyld værdierne:

```
PORT=9090
SESSION_SECRET=<lang tilfældig streng>
```

En tilfældig `SESSION_SECRET` kan genereres med:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Opret databasen og start serveren:

```bash
npm run create-tables   # opretter server/database/mtg.db med tabellerne users og favorites
npm run start-dev       # udvikling med nodemon
```

### 2. Client

```bash
cd client
npm install
npm run dev             # starter Vite dev-server på http://localhost:5173
```

Vite proxyer alle `/api`-kald videre til serveren på port 9090, så frontend og backend deler origin, og session-cookien virker uden CORS.

## Email

Velkomstmailen sendes via [Ethereal](https://ethereal.email/), en test-SMTP-server, så mailen ikke når en rigtig indbakke. Efter signup logger serveren et preview-link i terminalen:

```
Welcome email preview: https://ethereal.email/message/...
```

Åbn linket for at se mailen.

## Test af API'et (PowerShell)

Opret en bruger:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:9090/api/auth/signup -ContentType "application/json" -Body '{"email":"ny@test.dk","password":"hunter12"}'
```

Login, `/me`, en beskyttet rute og logout i samme session (`-SessionVariable` gemmer cookien, `-WebSession` sender den med):

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:9090/api/auth/login -ContentType "application/json" -Body '{"email":"ny@test.dk","password":"hunter12"}' -SessionVariable s
Invoke-RestMethod -Uri http://localhost:9090/api/auth/me -WebSession $s
Invoke-RestMethod -Uri http://localhost:9090/api/favorites -WebSession $s
Invoke-RestMethod -Method Post -Uri http://localhost:9090/api/auth/logout -WebSession $s
```

## Forfatter

Felix Llambias
