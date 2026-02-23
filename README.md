# 🚀 Full Stack Developer Technical Test

This project consists of:

- 🖥 Frontend: Next.js + TailwindCSS + React Query + React Hook Form + Zod
- ⚙️ Backend: NestJS + Prisma + PostgreSQL + Redis
- 🤖 AI Microservice: FastAPI (Python)
- 🐳 Dockerized (Development & Production ready)

---

# 📦 Architecture Overview

Services:

- frontend → Next.js app
- backend → NestJS REST API
- worker → Redis queue consumer
- ai-servics → Python FastAPI sentiment service
- db → PostgreSQL
- redis → Redis queue

All services run via Docker Compose.

---

# 🛠 Requirements

Make sure you have installed:

- Docker
- Docker Compose (v2 recommended)

Check:

```bash
docker -v
docker compose version
```
---

# 🚀 HOW TO RUN (Development)

Development mode includes:
- Hot reload (backend, frontend, AI)
- Volume mounting
- prisma migrate dev

## 1️⃣ Make script executable

```
chmod +x script.sh
```

## 2️⃣ Start Development Environment

```
./script.sh dev
```

## 3️⃣ Access Services

Frontend: http://localhost:3000  
Backend: http://localhost:3010  
AI Service: http://localhost:8000  
PostgreSQL: localhost:5433  

## 4️⃣ Stop Services

```
./script.sh down
```
---

# 🔵 HOW TO RUN (Production Mode)

Production mode includes:
- Optimized build
- No hot reload
- prisma migrate deploy
- Immutable containers

## 1️⃣ Start Production

```
./script.sh prod
```

Runs in detached mode.

## 2️⃣ View Logs

```
docker compose logs -f
```

## 3️⃣ Stop Production

```
./script.sh down
```