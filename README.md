# University Course Management (Supervisor UI)

React (Vite) frontend for **supervisors** to manage the course catalog via the Student Management System REST API. Supports authentication, full course CRUD, confirmation on delete, loading states, and inline success/error feedback.

## Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** 9+ (ships with Node)
- Network access to the backend API (default URL is set in code; override locally if needed)

## Run locally

```bash
cd course
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

### Optional: custom API URL

Copy `.env.example` to `.env` and set:

```env
VITE_API_BASE_URL=https://your-backend-host.example.com/api
```

Restart `npm run dev` after changing env vars.

## Test supervisor login

Use the credentials provided for the assignment:

| Field    | Value              |
|----------|--------------------|
| Email    | `admin@example.com` |
| Password | `adminpassword123` |

Only accounts with role **SUPERVISOR** can use the dashboard; others see a clear error on the login screen.

## Features (assignment checklist)

| Requirement | Where in the app |
|-------------|------------------|
| Login before access | `/` — JWT stored in `localStorage`, attached by Axios interceptor |
| Create course | `/create` — `POST /courses` |
| List all courses | `/dashboard` — `GET /courses` |
| View one course | `/course/:id` — `GET /courses/:id` |
| Update course | `/update/:id` — `PUT /courses/:id` |
| Delete with confirm | Dashboard cards — confirm dialog, then `DELETE /courses/:id` |
| User feedback | Banners + spinners; form errors; dismiss where applicable |

API paths and payloads follow the **Swagger / OpenAPI** documentation bundled with the backend. If a response shape differs from what the UI expects (e.g. field names for the token), adjust `src/pages/Login.jsx` and `src/api/api.js` to match the live spec.

## Production build

```bash
npm run build
npm run preview   # optional: serve dist/ locally
```

Output is in `dist/`.

## Deploy

This is a **single-page app**: the server must serve `index.html` for client-side routes (`/dashboard`, `/course/...`, etc.).

- **Vercel**: connect the repo, framework “Vite”, build `npm run build`, output `dist`. This repo includes `vercel.json` with SPA rewrites.
- **Netlify**: build `npm run build`, publish `dist`. Use `netlify.toml` in this repo or add a redirect rule: `/*` → `/index.html` (HTTP 200).

Set `VITE_API_BASE_URL` in the host’s environment if the deployed API origin differs.

## Scripts

| Command        | Purpose        |
|----------------|----------------|
| `npm run dev`  | Dev server     |
| `npm run build`| Production build |
| `npm run preview` | Test production build |
| `npm run lint` | ESLint         |

## Repository & submission notes

- **GitHub**: push this project to a public (or invited) repository for submission.
- **Commit history**: the brief asks for **at least 10 commits** with meaningful messages. Continue committing as you add features, fixes, and deploy config—avoid one giant “initial commit” only.
- **Live demo**: deploy to Vercel/Netlify (or similar) and add the URL to your submission or README.

## Project structure (high level)

- `src/api/api.js` — Axios instance, base URL, `Authorization` header
- `src/context/` — auth context and provider
- `src/components/` — navbar, forms, cards, loaders, banners
- `src/pages/` — login, dashboard, CRUD screens

---

Built with React 19, React Router 7, Tailwind CSS 4, TanStack Query (available for future data caching), and Vite 8.
