# ⚡ Tharusha Sangeeth — Developer Portfolio & DevOps Platform

<div align="center">

[![CI/CD Pipeline](https://github.com/Tharusha2002-s/my-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Tharusha2002-s/my-portfolio/actions/workflows/ci.yml)
[![Live Site](https://img.shields.io/badge/Live-tharushasangeeth.live-00c8ff?style=flat&logo=google-chrome&logoColor=white)](https://tharushasangeeth.live)
[![Uptime](https://img.shields.io/badge/Uptime-24%2F7%20Monitored-2ea44f?style=flat&logo=statuspage&logoColor=white)](https://tharushasangeeth.live/api/health)
[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=flat&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=flat&logo=docker&logoColor=white)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

**A high-performance, containerized developer portfolio and production-grade cloud platform showcasing Full-Stack Engineering, AI/ML development with Python, and an automated end-to-end DevOps lifecycle.**

[🌐 Explore Live Production](https://tharushasangeeth.live) • [🚀 View Health Endpoint](https://tharushasangeeth.live/api/health) • [📁 Source Code](https://github.com/Tharusha2002-s/my-portfolio)

</div>

---

## 🏛️ System Architecture

This project is built as a production-grade, multi-tier cloud application running on a **Hetzner Cloud VPS (Ubuntu 24.04)** behind an **Nginx Reverse Proxy** with automated **SSL/TLS encryption**, orchestrated via **Docker Compose**, and checked on every push by **GitHub Actions**.

```mermaid
graph TD
    Client["👤 Global Visitors & Recruiters"] -->|HTTPS / 443| Nginx["🛡️ Nginx Reverse Proxy (Host)"]
    
    subgraph VPS["Hetzner Cloud VPS (Ubuntu 24.04 - 37.27.148.21)"]
        Nginx -->|Proxy /| FE["🌐 Next.js 16 Frontend (Port 3000)"]
        Nginx -->|Proxy /api/| BE["🚀 Express API (Port 5001)"]
        
        subgraph DockerCompose["Docker Compose Isolated Network (portfolio-network)"]
            FE
            BE -->|TCP 5432| DB[("🐘 PostgreSQL 16 (portfolio_db)")]
        end
        
        Cron["⏰ Nightly Cron (02:00 AM UTC)"] -->|pg_dump + gzip| Backups["💾 /var/backups/portfolio-db (7-Day Retention)"]
    end

    subgraph Automation["DevOps & Reliability"]
        Dev["💻 Local Machine"] -->|git push origin main| GHA["🤖 GitHub Actions CI/CD"]
        UR["📡 UptimeRobot Cloud"] -.->|Health Check / 5m| Nginx
    end
```

---

## ✨ Features

- **🎨 Dark and Light Themes**: Follows the system setting on the first visit, remembers the choice, and loads without a flash. Responsive from 320px phones to wide desktops.
- **⚡ Command Palette (`Ctrl + K`)**: Rapid keyboard-accessible navigation and quick project switching.
- **🛠️ AI/ML & Python Focus**: Showcasing full-stack scalable web architecture alongside ongoing engineering in Artificial Intelligence and Machine Learning.
- **📂 Real-World Projects**: Detailed showcases including:
  - **TitanCore Construction**: MERN website and admin dashboard for a construction company.
  - **RoadAware**: Road hazard reporting and tracking platform.
- **🔒 Protected Admin Panel**: Authenticated portal (`/admin`) for managing projects and skills, editing the site's links and texts (**Site Content**), and viewing visitor messages.
- **📬 Contact API**: Interactive contact form with input validation and persistent PostgreSQL storage.
- **📄 Dedicated Resume & Blog**: Comprehensive career timeline, downloadable CV, and technical articles.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | **Next.js 16** (App Router, Turbopack, Standalone Output), **React 19**, **TypeScript**, **TailwindCSS** |
| **Backend** | **Node.js 22**, **Express.js**, **TypeScript**, **Prisma ORM** |
| **Database** | **PostgreSQL 16** (Docker containerized with persistent named volume) |
| **Containerization** | **Docker Engine**, **Multi-stage Dockerfiles**, **Docker Compose** |
| **Cloud Hosting** | **Hetzner Cloud VPS** (Ubuntu 24.04 LTS, Falkenstein/Nuremberg Datacenter) |
| **Web Server & SSL** | **Nginx** (Host Reverse Proxy), **Certbot / Let's Encrypt** (Auto-renewing TLS/SSL) |
| **CI/CD Pipeline** | **GitHub Actions** (Automated linting, API tests, TypeScript build, Docker buildx) |
| **Disaster Recovery** | Bash automated `pg_dump` with gzip compression, cron scheduling & 7-day retention |
| **Monitoring & Logs** | **UptimeRobot** (24/7 global pings), Docker `json-file` log rotation (`max-size: 10m`) |

---

## ⚙️ DevOps Lifecycle Highlights

### 1. Multi-Stage Docker Containerization
- **Frontend** (`frontend/Dockerfile`): Utilizes a 3-stage build (`deps`, `builder`, `runner`). Produces a minimal Next.js Standalone container (~80MB) running as a non-privileged `nextjs` user.
- **Backend** (`backend/Dockerfile`): Multi-stage TypeScript build generating Prisma clients and running compiled JavaScript in production.
- **Docker Compose** (`docker-compose.yml`): Private bridge network, healthcheck dependencies (`pg_isready`), and volume persistence.

### 2. Automated CI Pipeline
Every push to `main` and every pull request executes [.github/workflows/ci.yml](.github/workflows/ci.yml):
1. **Backend CI**: Validates Prisma schema, generates clients, and compiles TypeScript.
2. **Frontend CI**: Executes TypeScript type-checks (`tsc --noEmit`) and compiles Next.js with Turbopack.
3. **Docker Buildx**: Builds and validates backend & frontend container images in parallel.

### 3. Production Reliability & Operations (SRE)
- **Container Log Limits**: Configured `json-file` logging (`max-size: "10m"`, `max-file: "3"`) across all services to prevent disk exhaustion.
- **Automated Database Backups**: Nightly cron job (`scripts/backup-db.sh`) running at `02:00 AM UTC` compressing dumps and auto-purging backups older than 7 days.
- **One-Command Restoration**: Emergency disaster recovery script (`scripts/restore-db.sh`) to restore any snapshot in seconds.
- **24/7 Uptime Monitoring**: External cloud monitor pinging `/api/health` every 5 minutes with instant email alerting.

---

## 🚀 Local Development Setup

### Prerequisites
- [Node.js 22+](https://nodejs.org/)
- [Docker & Docker Compose](https://www.docker.com/)
- [Git](https://git-scm.com/)

### 1. Clone Repository
```bash
git clone https://github.com/Tharusha2002-s/my-portfolio.git
cd my-portfolio
```

### 2. Environment Variables
Create `.env` file in the root based on [.env.docker.example](.env.docker.example):
```bash
cp .env.docker.example .env
```

### 3. Run with Docker Compose (Recommended)
```bash
# Build and launch all services (Frontend, Backend, PostgreSQL)
docker compose up -d --build

# View logs
docker compose logs -f

# Stop containers
docker compose down
```
When updating a server that already has a database, apply migrations before restarting: `docker compose run --rm backend npx prisma migrate deploy`. The first time only, run `docker compose run --rm backend npx prisma migrate resolve --applied 0_init` beforehand.

The application will be available at:
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:5001/api`
- **Health Check**: `http://localhost:5001/api/health`

---

### Manual Development Setup (Without Docker)

#### Backend Setup:
```bash
cd backend
npm install
cp .env.example .env          # then fill in DATABASE_URL, DIRECT_URL and JWT_SECRET
npm run db:migrate            # creates the tables
ADMIN_PASSWORD='choose-a-password' npm run admin:manage -- set <username> <email> "<name>"
npm run dev
```

#### Frontend Setup:
```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

### Tests

```bash
cd backend
TEST_DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/disposable_db npm test
```
The API tests write to the database, so they only run against `localhost`. Apply the migrations to it first.

---

## ▲ Deploying to Vercel and Neon

The site runs as **two Vercel projects** from this repository: `frontend` (Next.js) and `backend` (Express). The browser only talks to the frontend, which forwards `/api/*` to the backend.

### 1. Neon database
1. Create a Neon project and copy both connection strings: **pooled** (host contains `-pooler`) and **direct**.
2. In `backend/.env`, set `DATABASE_URL` to the pooled string with `&pgbouncer=true&connect_timeout=15` appended, and `DIRECT_URL` to the direct string.
3. Create the tables:
   - **New, empty database:** `npm run db:migrate`
   - **Moving existing data:** restore the dump into Neon with `psql "<direct string>" -f dump.sql`, then run `npx prisma migrate resolve --applied 0_init` once, followed by `npm run db:migrate`.
4. For a new database, create the admin account with `npm run admin:manage` as shown above.

### 2. Backend project
Import the repository with **Root Directory** `backend` and set `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `INTERNAL_API_SECRET` and `FRONTEND_URL`. After deploying, `/api/health` should report `"database":"connected"`.

### 3. Frontend project
Import the repository again with **Root Directory** `frontend` and set `BACKEND_INTERNAL_URL` (`https://<backend-project>.vercel.app/api`) and the same `INTERNAL_API_SECRET`. Set `NEXT_PUBLIC_SITE_URL` when using a custom domain.

### Later schema changes
Create a migration locally with `npx prisma migrate dev --name <change>`, commit it, and run `npm run db:migrate` against Neon **before** deploying code that needs it.

---

## 💾 Disaster Recovery & Backup Scripts

### Run Manual Database Backup
```bash
chmod +x scripts/backup-db.sh
./scripts/backup-db.sh
# Output saved to /var/backups/portfolio-db/db_backup_YYYY-MM-DD_HHMMSS.sql.gz
```

### Restore Database from Backup
```bash
chmod +x scripts/restore-db.sh
./scripts/restore-db.sh /var/backups/portfolio-db/db_backup_2026-10-19_020000.sql.gz
```

---

## 👤 Author & Contact

**Tharusha Sangeeth**
- **Website**: [tharushasangeeth.live](https://tharushasangeeth.live)
- **LinkedIn**: [linkedin.com/in/tharusha-sangeeth-3b2665306](https://www.linkedin.com/in/tharusha-sangeeth-3b2665306/)
- **GitHub**: [@Tharusha2002-s](https://github.com/Tharusha2002-s)

---

## 📄 License
This project is licensed under the **ISC License**.
