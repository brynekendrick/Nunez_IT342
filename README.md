# IT342 Service Request Application

Full-stack web app with a React frontend and Spring Boot backend. Users can register, log in with JWT authentication, and manage their own service requests (create, view, update, delete).

## Project structure

```
IT342-Nunez-Laboratory/
├── Nunez_Backend_IT342/          # Spring Boot REST API (port 8080)
└── Nunez_Frontend_IT342/frontend/ # React + Vite UI (port 5173)
```

## Prerequisites

- Java 21+
- Maven (or use the included `mvnw` wrapper)
- Node.js 18+ and npm
- MySQL (e.g. XAMPP on port 3307)

## Database setup

1. Start MySQL (XAMPP or standalone).
2. Create the database:

```sql
CREATE DATABASE IF NOT EXISTS buhian_database;
```

3. Configure connection in `Nunez_Backend_IT342/src/main/resources/application.properties`, or set environment variables:

| Variable | Default |
|---|---|
| `DB_URL` | `jdbc:mysql://localhost:3307/buhian_database` |
| `DB_USERNAME` | (see `application.properties`) |
| `DB_PASSWORD` | (see `application.properties`) |
| `JWT_SECRET` | (see `application.properties`) |

Tables (`users`, `service_requests`) are created automatically via JPA `ddl-auto=update`.

## Run the backend

```bash
cd Nunez_Backend_IT342
.\mvnw.cmd spring-boot:run
```

API base URL: **http://localhost:8080**

## Run the frontend

```bash
cd Nunez_Frontend_IT342/frontend
npm install
npm run dev
```

Frontend URL: **http://localhost:5173**

## Features

- **Registration & login** — returns a JWT stored in `localStorage`
- **Dashboard** — landing page after login
- **My Service Requests** — CRUD for the logged-in user's requests only
- **JWT security** — `Authorization: Bearer <token>` on protected API calls
- **Ownership enforcement** — backend filters requests by authenticated user ID

## API endpoints

| Method | Endpoint | Auth required |
|---|---|---|
| POST | `/api/register` | No |
| POST | `/api/login` | No |
| GET | `/api/me` | Yes |
| POST | `/api/requests` | Yes |
| GET | `/api/requests` | Yes |
| GET | `/api/requests/{id}` | Yes |
| PUT | `/api/requests/{id}` | Yes |
| DELETE | `/api/requests/{id}` | Yes |

## Repository

https://github.com/brynekendrick/IT342-Nunez-Laboratory.git
