# React Jobs Listing Application

A modern React job board web application built with **React**, **Vite**, **React Router**, and **Tailwind CSS**, backed by a mock REST API using **`json-server`**. Users can browse recent and full job listings, view detailed job and company profiles, add new job postings, edit existing listings, and delete jobs.

---

## Features

- **Home Page Overview:** Hero banner, quick-action cards for developers and employers, and a preview of the 3 most recent jobs.
- **Full CRUD Operations:**
  - **Read:** View all jobs on the Jobs page or inspect full descriptions, salary ranges, locations, and company details on individual job pages.
  - **Create:** Post new job listings via the Add Job form.
  - **Update:** Edit existing job details pre-populated from the API.
  - **Delete:** Remove job postings with instant feedback.
- **Client-Side Routing:** Seamless navigation using React Router v7, including a custom 404 Not Found page.
- **UI Feedback & States:** Loading spinners (`react-spinners`) during asynchronous API requests and toast notifications (`react-toastify`) for user actions.
- **Responsive Design:** Mobile-first styling powered by Tailwind CSS.

---

## Tech Stack

- **Frontend Framework:** React 19, Vite
- **Routing:** React Router DOM
- **Styling:** Tailwind CSS (`@tailwindcss/vite`)
- **Icons & UI:** `react-icons`, `react-spinners`, `react-toastify`
- **Mock Backend:** `json-server` (serving `src/jobs.json`)

---

## Project Structure

```text
traversy_joblisting/
├── _theme_files/             # Static HTML reference templates
├── src/
│   ├── assets/               # Static images and media
│   ├── components/           # Reusable UI components
│   │   ├── Card.jsx
│   │   ├── Hero.jsx
│   │   ├── HomeCards.jsx
│   │   ├── JobListing.jsx
│   │   ├── JobListings.jsx
│   │   ├── Navbar.jsx
│   │   ├── Spinner.jsx
│   │   └── ViewAllJobs.jsx
│   ├── layouts/              # Shared page layouts (Navbar + Outlet)
│   ├── pages/                # Route-level page components
│   │   ├── AddJobPage.jsx
│   │   ├── EditJobPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── JobPage.jsx
│   │   ├── JobsPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── App.jsx               # Main router and CRUD handlers
│   ├── index.css             # Tailwind CSS entry point
│   ├── jobs.json             # Mock database for json-server
│   └── main.jsx              # React DOM root mount
├── index.html
├── package.json
└── vite.config.js            # Vite config & /api proxy to port 8000
```

---

## Getting Started

### 1. Prerequisites

- **Node.js** (v18+ recommended)
- **npm**

### 2. Installation

Navigate into the inner project folder (where `package.json` is located) and install dependencies:

```bash
cd traversy_joblisting
npm install
```

### 3. Running the Application

You need to run **both** the mock API server and the Vite development server in two separate terminals:

**Terminal 1 — Start the JSON Server (Port 8000):**
```bash
npm run server
```

**Terminal 2 — Start the Vite Dev Server (Port 5173):**
```bash
npm run dev
```

Once both servers are running, open your browser and visit:
```text
http://localhost:5173
```

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server on `http://localhost:5173`. |
| `npm run server` | Starts `json-server` watching `src/jobs.json` on `http://localhost:8000`. |
| `npm run build` | Builds the application for production into the `dist/` folder. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint across the codebase. |

---

## API Endpoints

Requests to `/api/*` are proxied by Vite (`vite.config.js`) to `http://localhost:8000`:

- `GET /api/jobs` — Fetch all job listings
- `GET /api/jobs/:id` — Fetch a single job by ID
- `POST /api/jobs` — Create a new job listing
- `PUT /api/jobs/:id` — Update an existing job listing
- `DELETE /api/jobs/:id` — Delete a job listing

---

## Acknowledgments

- Based on the **React Crash Course** by [Traversy Media](https://www.traversymedia.com/).
