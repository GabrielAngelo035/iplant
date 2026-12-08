# Iplant

**Capstone project** (Computer Science, IFSULDEMINAS): a full-stack system for a company that implements software at client sites and trains the client's staff.

Managers register the software products and their training lessons, assign lessons to clients, schedule them on a calendar and collect a **signed proof of each lesson**. The client signs on screen, in the browser.

## Features

- JWT login with two roles: **manager** and **client**
- CRUD for software products and their lessons
- Client registration and editing
- Assigning lessons to clients
- Lesson schedule with calendar
- Digital proof of lesson with a drawn signature, stored compressed
- Clients see their own lessons and proofs

## Tech stack

| Layer | Technologies |
|---|---|
| Backend | Java 19, Spring Boot 3.1, Spring Security, JWT, Spring Data JPA, Lombok |
| Database | MySQL |
| Frontend | React 18, React Router, Axios, react-calendar, react-canvas-draw |

## Project structure

```
backend/    Spring Boot REST API (controllers, services, repositories, security)
frontend/   React single-page app
```

## Running locally

### Backend

1. Create a MySQL database called `iplant`.
2. Check the database settings in `backend/src/main/resources/application.properties` (default: user `root`, empty password).
3. Set the `JWT_SECRET` environment variable (used to sign the login tokens).
4. Start the API:

```bash
cd backend
./gradlew bootRun
```

The API runs on `http://localhost:8080`.

### Frontend

```bash
cd frontend
npm install
npm start
```

The app opens at `http://localhost:3000`.

## Main API routes

| Route | Purpose |
|---|---|
| `/auth/login`, `/auth/register` | Authentication |
| `/software` | Software products |
| `/aulas` | Lessons |
| `/dadosclientes` | Clients |
| `/agendas` | Schedule |
| `/comprovantes`, `/clienteaulacomprovante` | Proofs of lesson |
