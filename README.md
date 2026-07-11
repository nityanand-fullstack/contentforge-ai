# ContentForge

**ContentForge** is an AI-powered content generation platform that helps creators, marketers, and businesses produce platform-ready copy and images in seconds. Users write a single prompt, pick a tone and target platform (LinkedIn, Instagram, and more), and ContentForge generates polished, on-brand content — governed by a credit-based usage system with integrated payments.

The project is organized as a monorepo containing a React single-page application (`frontend/`) and an Express REST API (`backend/`), sharing a single Git history at the root.

---

## Features

- **AI text generation** — Platform-aware, tone-controlled copy (professional, casual, persuasive, friendly) powered by Google Gemini.
- **AI image generation** — Prompt-to-image generation via Pollinations.
- **Credit system** — Each generation consumes credits (text = 1, image = 2), enforced server-side.
- **Authentication** — Secure JWT-based signup/login with bcrypt-hashed passwords.
- **Payments & plans** — Purchase credit plans through Razorpay checkout, with transaction history.
- **Generation history** — Users can review their past generations.
- **Admin panel** — Manage users, plans, transactions, and generations, with dashboard statistics.
- **Responsive UI** — Modern interface built with React and Tailwind CSS.

---

## Tech Stack

### Frontend
- **React 19** with **Vite** (build tooling & dev server)
- **React Router 7** for routing
- **Tailwind CSS 4** for styling
- **Axios** for API calls
- **react-markdown** + **remark-gfm** for rendering generated content
- **lucide-react** for icons

### Backend
- **Node.js** + **Express 5** REST API
- **MySQL** (via `mysql2`) — compatible with local MySQL or TiDB Cloud Serverless
- **JWT** (`jsonwebtoken`) for auth, **bcrypt** for password hashing
- **Razorpay** for payments
- **dotenv** for configuration, **cors** for cross-origin access

### External Services
- **Google Gemini API** — text generation
- **Pollinations** — image generation
- **Razorpay** — payment processing

---

## Project Structure

```
ContentForge/
├── frontend/               # React + Vite single-page application
│   ├── public/
│   ├── src/
│   │   ├── admin/          # Admin panel (api, components, pages)
│   │   ├── api/            # API client & endpoint wrappers
│   │   ├── components/     # Shared UI (auth guards, landing, etc.)
│   │   ├── pages/          # Route pages (Home, Login, Signup, Dashboard)
│   │   ├── utils/          # Helpers (file download, formatting, Razorpay loader)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/                # Express REST API
│   ├── admin/              # Admin controllers, models, routes
│   ├── config/             # DB & Razorpay configuration
│   ├── controllers/        # Route handlers
│   ├── middleware/         # Auth, credit checks
│   ├── models/             # Data models (users, generations, plans, transactions, admins)
│   ├── routes/             # API route definitions
│   ├── app.js              # App entry point
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## Getting Started

### Prerequisites
- **Node.js** 18+ and npm
- A **MySQL** database (local, or TiDB Cloud Serverless)
- API keys for **Google Gemini** and **Razorpay**

### Clone the repository
```bash
git clone <your-repo-url> ContentForge
cd ContentForge
```

Install dependencies for each package:
```bash
# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

---

## Running the Backend

```bash
cd backend
cp .env.example .env      # then fill in the values (see Environment Variables)
npm run dev               # development, with nodemon auto-reload
# or
npm start                 # production
```

The API runs on `http://localhost:5000` by default. On startup it ensures the required database tables exist (and seeds default plans / an admin from env if configured).

**Base URL:** `http://localhost:5000/api`

| Prefix              | Purpose                          |
| ------------------- | -------------------------------- |
| `/api/health`       | Health check                     |
| `/api/auth`         | Signup / login                   |
| `/api/generate`     | Content & image generation, history |
| `/api/admin`        | Admin panel operations           |
| `/api/...`          | User profile & payments          |

---

## Running the Frontend

```bash
cd frontend
cp .env.example .env      # set VITE_API_URL to your backend URL
npm run dev               # start Vite dev server
```

The app runs on `http://localhost:5173` by default.

Other scripts:
```bash
npm run build             # production build to dist/
npm run preview           # preview the production build
npm run lint              # run ESLint
```

---

## Environment Variables

### Backend (`backend/.env`)

```env
PORT=5000

# Database (works with local MySQL OR TiDB Cloud Serverless)
DB_HOST=
DB_PORT=3306
DB_USER=
DB_PASS=
DB_NAME=
# true for TiDB Cloud (or any cloud DB requiring TLS), false for local MySQL
DB_SSL=false

# Auth
JWT_SECRET=
JWT_EXPIRES_IN=7d

# Admin auth (separate token)
JWT_ADMIN_SECRET=
JWT_ADMIN_EXPIRES_IN=7d

# Frontend origin (CORS)
CLIENT_ORIGIN=http://localhost:5173

# AI text generation (Google Gemini)
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash

# Payments (Razorpay)
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=

# Seed admin account (optional)
ADMIN_NAME=
ADMIN_EMAIL=
ADMIN_PASSWORD=
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

> **Note:** `.env` files contain secrets and are Git-ignored. Only `.env.example` templates are committed.

---

## License

This project is released under the **ISC License**. See the `backend/package.json` for details, or add a `LICENSE` file at the root to formalize licensing for the whole platform.
