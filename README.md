# ⏱️ ChronoGantt — AI-Powered Project Management & Gantt Platform

**ChronoGantt** is a full-stack, bilingual (**English / Persian**) project management and dynamic Gantt chart platform.  
It combines a **Management Dashboard** (users, tasks, categories, and PDF reports), an interactive **Gantt Chart** with **AI Task Assistant** (powered by OpenAI-compatible / Chabokan AI), a **Node.js + Express + MongoDB** backend with **Swagger (OpenAPI 3.0)** documentation, and **Nginx** reverse proxy — all containerized with **Docker Compose**.

---

## ✨ Key Features

- 📊 **Interactive Gantt Chart (`/Gant/`):** Real-time timeline visualization, day-color coding, task status tracking, and bilingual (`EN / FA`) UI.
- 🤖 **AI Task Assistant:** On-demand per-task AI modal for **Task Details**, **Task Breakdown**, **Risk Assessment**, and **Resource Suggestions** in both Persian and English.
- 🧩 **Admin & Worker Dashboard (`/`):** Manage users (`admin` / `worker`), tasks, report sub-categories, and PDF report links.
- 📡 **Swagger / OpenAPI Docs (`/api/api-docs/`):** Interactive API documentation and live testing.
- 🐳 **Dockerized Architecture:** One-command deployment with `docker compose up -d --build`.
- 🧪 **Demo & Testing Suite:** Includes an interactive Windows demo/seed menu (`demo-menu.bat`), Chrome Swagger automation (`swagger-demo.py`), and a full CRUD Postman collection (`Project-041.postman_collection.json`).

---

## 🏗️ Architecture

```text
Client (Browser / Postman)
 └──> Nginx Reverse Proxy (:80)
       ├──> /              → Admin & Worker Dashboard (React)
       ├──> /Gant/         → ChronoGantt Chart + AI Assistant (React)
       └──> /api/          → Node.js / Express Backend (:5000)
                              ├──> /api/api-docs/  (Swagger UI)
                              ├──> /api/samples/   (PDF Timetables & Reports)
                              └──> MongoDB (:27017)
```

---

## 🚀 Quick Start (Docker)

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AminDenizer/ChronoGantt.git
   cd ChronoGantt
   ```

2. **Start all services:**
   ```bash
   docker compose up -d --build
   ```

3. **Access the platform:**
   - **Dashboard:** `http://localhost/`
   - **Gantt Chart:** `http://localhost/Gant/`
   - **Swagger API Docs:** `http://localhost/api/api-docs/`

---

## 🧪 Demo, Seed & API Testing

- **Interactive Demo Menu (Windows):** Double-click `demo-menu.bat` (or run `demo-menu.ps1`) to step-by-step create the admin, workers, 20 tasks, report sub-categories, 6 PDF report links, run the Chrome Swagger demo, or reset the database.
- **Postman Collection:** Import `Project-041.postman_collection.json`, set `baseUrl` (default `http://localhost/api`), and click **Run** to execute the full CRUD test suite.

---

## 📁 Project Structure

```text
├── backend/                        # Express.js API, Mongoose models, Swagger & sample PDFs
├── admin-dashboard/                # React Admin & Worker Dashboard
├── gantt-frontend/                 # React ChronoGantt Chart & AI Assistant
├── .github/workflows/              # GitHub Actions CI (Docker build check)
├── nginx.conf                      # Nginx reverse proxy configuration
├── docker-compose.yml              # Multi-container orchestration
├── demo-menu.bat / demo-menu.ps1   # Interactive demo & database seed menu
├── swagger-demo.py                 # Playwright Chrome automation for Swagger UI
├── seed-data.json                  # Sample tasks, sub-categories & report links
└── Project-041.postman_collection.json
```

---

## 📘 License

Released under the **MIT License**.
