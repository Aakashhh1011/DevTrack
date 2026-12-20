# DevTrack — Developer Project & Task Management Platform

DevTrack is a full-stack project and task management application designed to help developers organize projects, track task progress, and manage priorities and deadlines from a single workspace.

## Features

- User registration and login with JWT-based authentication.
- Refresh-token session handling using an HTTP-only cookie.
- Create, view, edit, and delete projects.
- Set project descriptions, status, priority, and deadlines.
- Create, view, edit, delete, and update the status of tasks.
- Organize tasks by status (To Do, In Progress, Completed) and priority (Low, Medium, High).
- Project-level task overview, progress tracking, and task filters.
- Dashboard summary of projects, tasks, completed tasks, and pending tasks.
- Responsive interface for desktop and mobile screens.
- MongoDB persistence.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs, HTTP-only refresh-token cookies |
| API | REST |
| Version control | Git, GitHub |

## Application Screenshots

### Dashboard
![DevTrack dashboard](screenshots/01-dashboard-empty.webp)

### Create a project
![Create project form](screenshots/02-create-project.webp)

### Project status options
![Project status options](screenshots/03-project-status-options.webp)

### Project and task overview
![Project with task](screenshots/04-project-with-task.webp)

### Create a task
![Create task form](screenshots/05-create-task.webp)

### Task completion and dashboard progress
![Completed task](screenshots/06-task-completed.webp)

### Edit a project
![Edit project form](screenshots/07-edit-project.webp)

### Delete a task
![Delete task confirmation](screenshots/09-task-delete-confirmation.webp)

### Delete a project
![Delete project confirmation](screenshots/10-project-delete-confirmation.webp)

## Project Structure

```text
DevTrack/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── tests/
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js (use a current LTS release)
- npm
- A MongoDB database, such as MongoDB Atlas
- Git

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/Aakashhh1011/DevTrack.git
cd DevTrack
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5001
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=15m
```

Use the values expected by your backend configuration. Never commit the real `.env` file or share its secrets.

Start the backend:

```bash
npm run dev
```

The backend should be available at `http://localhost:5001` (unless you configure another port).

### 3. Configure the frontend

Open `client/src/services/api.js` and `client/src/context/AuthContext.jsx`. Set their API base URL to:

```js
const API_URL = "http://localhost:5001/api";
```

Then install and start the frontend:

```bash
cd ../client
npm install
npm run dev
```

Open the Vite URL printed in the terminal, normally `http://localhost:5173`.

> For access from another device on your local network, start Vite with `npm run dev -- --host 0.0.0.0` and use your computer's LAN IP. The API base URL and backend CORS allowlist must also use the computer's LAN IP. Do not use a temporary hotspot IP as a public production URL.

## Production Build

From the client directory:

```bash
npm run build
```

Vite writes the production build to `client/dist`.

## API Overview

The backend exposes REST endpoints under `/api`. Main route groups include:

| Route group | Purpose |
|---|---|
| `/api/auth` | Registration, login, refresh, logout, and current-user authentication (where configured) |
| `/api/projects` | Project CRUD operations |
| `/api/projects/:projectId/tasks` | List and create tasks for a project |
| `/api/tasks/:id` | Retrieve, update, and delete an individual task |
| `/api/health` | Backend health check |

Protected project and task operations require a valid access token in the `Authorization: Bearer <token>` header.

## Security Notes

- `.env` and `.env.*` are excluded through `.gitignore`; `.env.example` may be committed with placeholder values only.
- Never commit MongoDB credentials, JWT secrets, access tokens, refresh tokens, or real user data.
- Use a strong, unique JWT secret in production.
- Configure production CORS to allow only the deployed frontend origin.
- Use HTTPS in production and configure secure cookies appropriately.
- If a secret was ever committed, rotate it even if the file was later removed from Git.

## Demo Walkthrough

1. Register or sign in.
2. Create a project and set its status, priority, and deadline.
3. Open the project details and add tasks.
4. Edit a project or task to demonstrate update operations.
5. Change task status and observe project progress.
6. Filter project tasks by status and priority.
7. Delete a task or project to demonstrate deletion.

## Repository

[GitHub — Aakashhh1011/DevTrack](https://github.com/Aakashhh1011/DevTrack)

---

Built with React, Node.js, Express, and MongoDB.
