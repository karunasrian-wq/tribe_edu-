# EDU TRIBE – Smart Learning Platform
**One Platform. Unlimited Learning.**

A runnable MVP starter with separate React frontend and Node.js/Express/MongoDB backend.

## Included
- Responsive React + Vite student portal with dashboard, course catalogue, learning library, quizzes, AI tutor UI, and login/register.
- Express REST API with MongoDB/Mongoose, JWT authentication, password hashing, role-based route protection.
- Starter models for users, courses, lessons, quizzes, quiz attempts, learning progress, and API health logs.
- Seed script for demo courses and an admin account.
- AI provider failover adapter (Gemini → Groq → OpenRouter) configured only on the backend.
- Health endpoint and API provider status endpoint.
- Separate `.env.example` files; no real secrets included.

## Requirements
- Node.js 20.19+
- MongoDB local or MongoDB Atlas connection string

## Quick start on Windows
Double-click `run-project.bat`, keep both terminal windows open, then visit http://localhost:5173.
MongoDB must be running before the backend starts.

## 1. Start backend
```bash
cd backend
cp .env.example .env
# Edit .env and set MONGO_URI, a long JWT_SECRET and ADMIN_PASSWORD
npm install
npm run seed
npm run dev
```
Backend: http://localhost:5000

`npm run seed` creates the admin account from `ADMIN_EMAIL` and `ADMIN_PASSWORD`
(or resets its password if it already exists). Use a strong, private password.

## 2. Start frontend
Open another terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Frontend: http://localhost:5173

## Deploy on Vercel

Two Vercel projects are connected to this repository; pushing to `main` deploys them.

| Project | Root directory | URL |
| --- | --- | --- |
| Frontend | `edu-tribe/frontend` | https://tribe-edu.vercel.app |
| Backend | `edu-tribe/backend` | https://tribe-edu-api.vercel.app |

Frontend variable: `VITE_API_URL=https://tribe-edu-api.vercel.app/api`

Backend variables (Project Settings → Environment Variables, then redeploy):
- `MONGO_URI`: MongoDB Atlas connection string. In Atlas Network Access allow `0.0.0.0/0`
  (Vercel has no fixed outbound IP) and use a strong database password.
- `JWT_SECRET`: a long random secret.
- `NODE_ENV`: `production`
- `CLIENT_URL`: `https://tribe-edu.vercel.app` (no trailing slash)
- `GEMINI_API_KEY`, `GROQ_API_KEY`, `OPENROUTER_API_KEY`: optional, for the AI tutor.

To create the admin account in Atlas, put the same `MONGO_URI` plus `ADMIN_PASSWORD`
in your local `backend/.env` and run `npm run seed`.

Uploaded PDFs are stored in MongoDB and are limited to 4 MB.

## 3. AI tutor setup
Add one or more provider keys to `backend/.env`. Keys must never go in frontend `.env`.
- `GEMINI_API_KEY`
- `GROQ_API_KEY`
- `OPENROUTER_API_KEY`

Provider model names are configurable. Provider APIs, free quotas, model availability, and terms change; verify current provider documentation before production use. If no provider is configured, the API returns a clear configuration message rather than pretending an answer was generated.

## API overview
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/courses`
- `GET /api/courses/:id`
- `POST /api/courses` (teacher/admin)
- `GET /api/lessons/course/:courseId`
- `POST /api/lessons` (teacher/admin)
- `GET /api/quizzes/course/:courseId`
- `POST /api/quizzes` (teacher/admin)
- `POST /api/quizzes/:id/submit` (student)
- `GET /api/progress/me` (authenticated)
- `POST /api/ai/tutor` (authenticated)
- `GET /api/system/health`
- `GET /api/system/providers`
- `GET /api/admin/stats` (admin only)
- `GET /api/admin/students` (admin only)
- `PATCH /api/admin/students/:studentId/status` (admin only)
- `GET /api/admin/lessons` (admin only)

## Project layout
```text
edu-tribe/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── scripts/
│   ├── .env.example
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   └── services/
    └── .env.example
```

## Important production work still required
This is a functional foundation/MVP, not the complete 18-section production platform. Before public launch, add tests, email/OTP verification, password reset, refresh-token/session strategy, upload/object storage with malware scanning, content-review workflow, audit trails, parental/child privacy controls, rate-limit tuning, backups, monitoring, accessibility testing, and deployment hardening. Offline PWA sync, live classes, academy integrations, scholarship verification, and advanced analytics are planned extension points, not fully implemented here.

Only upload and distribute educational content that is original, public-domain, licensed, or otherwise legally authorized.
