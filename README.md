# KEYSTONE — Field Service Management Platform

Official Engineering Brief v1.0 implementation (Meridian / Zidio).

## Architecture

- **Frontend:** React 19 + TypeScript + Vite + MUI (`frontend/`)
- **Backend:** Spring Boot 3.5 / Java 21 / Spring Security JWT / JPA (`backend/`)
- **Database:** PostgreSQL + Flyway migrations
- **API docs:** Springdoc OpenAPI at `/swagger-ui.html`

## Official roles

| Role | Capabilities |
|------|----------------|
| **DISPATCHER** | Customers/sites/WOs create+edit; assign engineers; Kanban; **cannot** CLOSE/CANCEL, user mgmt, or parts inventory |
| **TECHNICIAN** | Assigned WOs only; Start / Hold / Complete; parts/time/photos; **cannot** reassign or CLOSE |
| **MANAGER** | Dispatcher ops + CLOSE/CANCEL + users + parts inventory + reports |
| **ADMIN** | Same elevated permissions as MANAGER for this brief |
| **CUSTOMER** | Own sites/WOs; raise requests; view own history |

Public registration always creates **CUSTOMER** only (no privilege escalation).

## Work-order lifecycle

Statuses: `NEW` → `ASSIGNED` → `IN_PROGRESS` ↔ `ON_HOLD` → `COMPLETED` → `CLOSED`  
Also: `CANCELLED`. Terminal: `CLOSED`, `CANCELLED`.

Illegal transitions return **HTTP 409**. Every transition writes `work_order_status_history`.

APIs:

- Official: `/api/work-orders/**`
- Compatibility alias: `/api/service-requests/**`

## SLA rules

Brief does not specify exact numeric durations. Implemented defaults:

| Priority | Due after creation |
|----------|--------------------|
| HIGH / CRITICAL | 4 hours |
| MEDIUM (default) | 24 hours |
| LOW | 72 hours |

`slaDueAt` is set on create. A scheduled job (`SlaBreachScheduler`):

1. Flags work orders **at risk** when remaining time until due is within **2 hours** (`keystone.sla.at-risk-hours`) — this threshold is an **implementation assumption** because the Engineering Brief requires “at risk of, or in, breach” but does not define a numeric window.
2. Marks `slaBreached` when past due and still open (not COMPLETED/CLOSED/CANCELLED).
3. Sends an **idempotent** email notification to enabled MANAGER/ADMIN users once per breach (`sla_breach_notified`).

SLA due / breach / at-risk are shown on the **Kanban board** and **Dashboard**. Reports expose overdue + breach counts via `GET /api/reports/summary`.

Work-order responses include rollups: `totalPartsCost` (sum of part usages × unit cost) and `totalLabourMinutes` (sum of time logs).

List endpoints support **server-side** `search` (and for work orders also `status`, `priority`, `customerId`, `engineerId`) with Spring pagination.

## Demo users

Seeded at startup if missing (BCrypt via `PasswordEncoder`). Password for all:

```text
Password1!
```

| Email | Role |
|-------|------|
| `admin@keystone.local` | ADMIN |
| `manager@keystone.local` | MANAGER |
| `dispatcher@keystone.local` | DISPATCHER |
| `tech@keystone.local` | TECHNICIAN (linked engineer) |
| `customer@keystone.local` | CUSTOMER (linked customer) |

Seeding is idempotent: existing users, the demo customer, and the demo site are not overwritten or duplicated.

---

## Local development

### Backend

Requirements: JDK 21, Maven Wrapper, PostgreSQL.

Create the database (example using the local Docker Postgres on port 5433):

```bash
createdb -h localhost -p 5433 keystone_db
```

Or start Postgres only:

```bash
docker compose up -d
```

From `backend/`:

```bash
# Optional env overrides — never commit real secrets
set SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5433/keystone_db
set SPRING_DATASOURCE_USERNAME=postgres
set SPRING_DATASOURCE_PASSWORD=postgres
set JWT_SECRET=your-local-dev-secret-at-least-32-characters

./mvnw spring-boot:run
```

Windows: `.\mvnw.cmd spring-boot:run`

If env vars are omitted, `application.properties` uses local-development defaults (Postgres on `localhost:5433`, database `keystone_db`).

**Flyway** runs automatically on startup from `classpath:db/migration` (V1–V15). Schema is owned by Flyway (`spring.jpa.hibernate.ddl-auto=none`). Do not edit historical migrations.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:5173

API base defaults to `http://localhost:8080/api` via `VITE_API_BASE_URL` (see `frontend/.env.development`).

Auth: token + role + userId + customerId + engineerId in local/session storage. Logout clears both. Axios 401 clears auth and redirects to `/login`.

### Local Swagger

- UI: http://localhost:8080/swagger-ui.html
- OpenAPI JSON: http://localhost:8080/v3/api-docs

Authorize with Bearer JWT from `POST /api/auth/login`.

### Docker (local Postgres)

Root `docker-compose.yml` starts **PostgreSQL for local development** only.

```bash
docker compose up -d
```

Point `SPRING_DATASOURCE_URL` at the published port (`5433`).

---

## Production deployment

Intended public architecture (do not put secrets in Git):

```text
GitHub
  ↓
Render PostgreSQL
  ↓
Render Spring Boot backend (Docker)
  ↓
Vercel React frontend
```

Render does **not** provide a native Java runtime. This Spring Boot backend is deployed to Render **using Docker** (`backend/Dockerfile` multi-stage Maven build).

Vercel Root Directory: `frontend`.

### Backend environment variables (Render)

Set these on the Render web service. Do not commit values.

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | Render Postgres URL (`postgresql://...` or `postgres://...`). Converted automatically to `jdbc:postgresql://...` at startup. |
| `DATABASE_USERNAME` | DB user (optional if user is in `DATABASE_URL`) |
| `DATABASE_PASSWORD` | DB password (optional if password is in `DATABASE_URL`) |
| `JWT_SECRET` | HMAC secret (required in production; min ~32 characters) |
| `JWT_EXPIRATION` | Token TTL in milliseconds (default `86400000`) |
| `FRONTEND_ORIGIN` | Vercel origin, e.g. `https://<app>.vercel.app` (no trailing slash) |
| `SMTP_HOST` | SMTP host (optional) |
| `SMTP_PORT` | SMTP port (optional, default `587`) |
| `SMTP_USERNAME` | SMTP username (optional) |
| `SMTP_PASSWORD` | SMTP password (optional) |
| `SMTP_AUTH` | SMTP auth flag (optional, default `true`) |
| `SMTP_STARTTLS` | SMTP STARTTLS flag (optional, default `true`) |
| `PORT` | Set automatically by Render |

Aliases (same meaning): `SPRING_DATASOURCE_URL` / `SPRING_DATASOURCE_USERNAME` / `SPRING_DATASOURCE_PASSWORD`, and `SPRING_MAIL_*`.

Suggested Render settings:

- **Language / runtime:** Docker
- **Root Directory:** `backend`
- **Dockerfile Path:** `Dockerfile`
- **Branch:** `main`
- **Health check:** `/swagger-ui.html` or `/v3/api-docs`

The image builds with `./mvnw -B -DskipTests package` inside Docker and starts with `java -jar app.jar`. The app binds to Render’s `$PORT` via `server.port=${PORT:8080}`.

If using Render’s External Database URL, append `?sslmode=require` when required by the provider.

### Frontend environment variables (Vercel)

| Variable | Purpose |
|----------|---------|
| `VITE_API_BASE_URL` | Backend API root including `/api`, e.g. `https://<render-host>/api` |

Suggested Vercel settings:

- **Root Directory:** `frontend`
- **Framework:** Vite
- **Build:** `npm run build`
- **Output:** `dist`

Set `VITE_API_BASE_URL` **before** the production build. Then set Render `FRONTEND_ORIGIN` to the Vercel URL so CORS allows the live frontend.

### Production Swagger

After the backend is live:

- UI: `https://<render-backend-host>/swagger-ui.html`
- OpenAPI JSON: `https://<render-backend-host>/v3/api-docs`

### Key APIs

- `POST /api/auth/login` → token, role, userId, customerId, engineerId
- `GET /api/auth/me`
- `POST /api/auth/register` → CUSTOMER only
- `GET/POST /api/work-orders`, status, assign-engineer, history, parts, time
- `GET /api/reports/summary`
- `GET/POST/PUT /api/users` (MANAGER/ADMIN)
- `GET/POST/PUT /api/parts`

## Tests & builds

```bash
cd backend
./mvnw test
./mvnw -DskipTests package

cd ../frontend
npm run build
```

Windows: `.\mvnw.cmd test` and `.\mvnw.cmd -DskipTests package`.

## Out of scope (brief)

Payments, invoicing engine, native mobile apps, GPS/route optimization, ERP integrations. Placeholder enterprise pages remain UI-only.
