# ChronoGantt

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-Reverse_Proxy-009639?style=flat-square&logo=nginx&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-OpenAPI_3.0-85EA2D?style=flat-square&logo=swagger&logoColor=black)

ChronoGantt is a full-stack, bilingual (English / Persian) project management and dynamic Gantt chart platform. It is designed for teams that need an administrative control panel for managing users, tasks, and PDF reports, paired with an interactive Gantt timeline and an on-demand AI task assistant.

## Architecture

```mermaid
flowchart LR
    Client["Browser / Postman"] --> Nginx["Nginx Reverse Proxy (:80)"]
    Nginx -->|"/"| Admin["Admin & Worker Dashboard (React)"]
    Nginx -->|"/Gant/"| Gantt["ChronoGantt Timeline & AI (React)"]
    Nginx -->|"/api/"| API["Backend API (Node.js / Express :5000)"]
    API -->|"/api/api-docs/"| Swagger["Swagger UI (OpenAPI 3.0)"]
    API -->|"/api/samples/"| Samples["Static PDF Reports & Timetables"]
    API --> Mongo["MongoDB (:27017)"]
```

## Features & Panels

### 1. Admin Panel (`/`)
The administrative interface provides full CRUD control over the platform:
- **User Management:** Create, edit, and delete `admin` and `worker` accounts, toggle account active status, and assign individual timetable PDFs (`timeTableUrl`).
- **Task Management:** Create, update, and delete project tasks with bilingual titles (`fa` / `en`), Jalali and Gregorian date pickers, worker assignment (`ownerId`), completion status, and day-color categorization.
- **Report Sub-Categories:** Organize report sections by creating and managing custom bilingual sub-categories.
- **Report Links:** Attach categorized PDF report links (e.g., monthly reports, work logs) to specific workers and sub-categories.

### 2. Worker Dashboard (`/`)
When a `worker` logs in, they receive a focused workspace:
- **Personal Timetable:** Direct access to their assigned timetable PDF.
- **Assigned Tasks:** View their scheduled tasks, timelines, and completion status.
- **Reports:** Browse and open categorized PDF reports relevant to their work.

### 3. ChronoGantt Timeline & AI Assistant (`/Gant/`)
- **Interactive Gantt Chart:** Visualize project tasks across **Daily**, **Weekly**, and **Monthly** views with color-coded bars and hover tooltips.
- **Bilingual UI (EN / FA):** Switch seamlessly between English (LTR) and Persian (RTL) with automatic date formatting (Gregorian / Jalali).
- **On-Demand AI Task Assistant:** Clicking any task opens a 4-tab AI modal powered by an OpenAI-compatible LLM endpoint:
  - **Task Details:** Executive summary, goal, and expected deliverable.
  - **Task Breakdown:** 3 to 4 actionable sub-tasks.
  - **Risk Assessment:** Key risks and practical mitigation strategies.
  - **Resource Suggestions:** Essential tools, skills, and resources.

### 4. AI Integration (Context-Aware / RAG-Ready)
- **Semi-RAG / Context Injection:** Every AI request dynamically injects the selected task's metadata, title, and active language into structured system prompts. This architecture is **RAG-ready** and can be extended to retrieve project documents or historical logs from a vector store without changing the UI flow.
- **On-Demand Execution:** AI requests are triggered strictly for the selected task and active tab only, preventing unnecessary bulk calls and keeping response times fast.
- **Bilingual & Concise:** Uses language-aware system prompts (`fa` / `en`) with a 350-token cap to return short, actionable bullet points rather than long essays.
- **Clean Rendering:** Responses are parsed from Markdown to styled HTML with automatic RTL/LTR directionality.
- **Configuration:** Uses a standard OpenAI-compatible chat completions endpoint configured via environment variables.

### 5. Backend API & Swagger (`/api/api-docs/`)
- Built with Node.js, Express 5, and Mongoose (MongoDB).
- Exposes REST endpoints for `Users`, `Tasks`, `ReportSubCategories`, and `ReportLinks`.
- Interactive **Swagger UI (OpenAPI 3.0)** is available at `/api/api-docs/` for live testing.

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Admin Dashboard** | React 18, Tailwind CSS, React Router, Axios |
| **Gantt Frontend** | React 18, Tailwind CSS, OpenAI-compatible LLM |
| **Backend API** | Node.js 18, Express 5, Mongoose, Swagger (`swagger-ui-express`) |
| **Database** | MongoDB |
| **Reverse Proxy** | Nginx |
| **Containerization** | Docker & Docker Compose |
| **CI** | GitHub Actions (`docker compose build`) |

## Quick Start

### Prerequisites

- Docker and Docker Compose

### Run with Docker Compose

```bash
git clone https://github.com/AminDenizer/ChronoGantt.git
cd ChronoGantt
docker compose up -d --build
```

Once the containers are running, the services are available at:

- **Admin & Worker Dashboard:** `http://localhost/`
- **Gantt Chart:** `http://localhost/Gant/`
- **Swagger API Documentation:** `http://localhost/api/api-docs/`

## Demo, Seeding, and API Testing

- **Interactive Demo Menu (Windows):** Run `demo-menu.bat` (or `demo-menu.ps1`) to step through creating the admin user, worker accounts, 20 sample tasks, report sub-categories, and 6 PDF report links, or to reset the database. You can also switch the target `Base URL` from `localhost` to a remote VPS/domain directly from the menu.
- **Swagger Chrome Automation:** Option 6 in `demo-menu.bat` launches `swagger-demo.py` (Playwright + Chrome) to open Swagger UI, execute `GET /users/{appId}`, and scroll to the live response.
- **Postman Collection:** Import `Project-041.postman_collection.json` into Postman, set the `baseUrl` collection variable (default `http://localhost/api`), and run the collection to test all CRUD endpoints with automated cleanup.

## Project Structure

```text
├── backend/                        # Express API, Mongoose models, Swagger spec, and sample PDFs
├── admin-dashboard/                # React Admin & Worker Dashboard
├── gantt-frontend/                 # React ChronoGantt Timeline & AI Task Assistant
├── .github/workflows/              # GitHub Actions Docker build workflow
├── nginx.conf                      # Nginx reverse proxy routing
├── docker-compose.yml              # Multi-container service definitions
├── demo-menu.bat / demo-menu.ps1   # Interactive demo and database seed menu
├── swagger-demo.py                 # Playwright Chrome automation for Swagger UI
├── seed-data.json                  # Sample tasks, sub-categories, and report links
└── Project-041.postman_collection.json
```

## License

This project is released under the MIT License.
