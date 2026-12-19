# DevTrack – Developer Project & Task Management Platform

A full-stack project and task management application designed to help developers organize projects, manage tasks, track progress, and maintain productivity.

## Overview

DevTrack is a web-based project management platform built using the MERN stack. It provides secure user authentication, project management, and task management through RESTful APIs.

The backend uses JWT-based authentication with access and refresh tokens, password hashing, protected routes, and MongoDB for persistent data storage.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs, HTTP-only cookies |
| API | RESTful APIs |
| Testing | Jest, Supertest |
| Version Control | Git, GitHub |

## Features

### Authentication and Security
- User registration and login.
- Password hashing using bcrypt.
- JWT-based access authentication.
- Short-lived access tokens.
- HTTP-only refresh-token cookies.
- Refresh-token rotation and revocation.
- Protected API routes.
- Authentication request rate limiting.
- Input validation.

### Project Management
- Create projects.
- Retrieve all projects belonging to the authenticated user.
- Retrieve individual projects.
- Update project information.
- Delete projects.
- Manage project status and priority.

### Task Management
- Create tasks under projects.
- Retrieve tasks associated with a project.
- Retrieve individual tasks.
- Update task details and status.
- Delete tasks.
- Assign tasks to the project owner.

## Project Structure

```text
DevTrack/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── projectController.js
│   │   │   └── taskController.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── rateLimiter.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Project.js
│   │   │   ├── Task.js
│   │   │   └── RefreshToken.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── projectRoutes.js
│   │   │   └── taskRoutes.js
│   │   ├── utils/
│   │   │   └── tokenUtils.js
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── tests/
│   │   ├── auth.test.js
│   │   ├── health.test.js
│   │   ├── project.test.js
│   │   └── task.test.js
│   ├── jest.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Aakashhh1011/DevTrack.git
cd DevTrack
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5001
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=15m
```

Never commit your `.env` file or expose your credentials.

### 3. Start the backend

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5001
```

### 4. Frontend setup

Open another terminal:

```bash
cd DevTrack/client
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## API Documentation

Base URL:

```text
http://localhost:5001/api
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate a user |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | Logout and revoke refresh token |
| GET | `/auth/me` | Retrieve authenticated user |

### Project APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/projects` | Create a project |
| GET | `/projects` | Get all user projects |
| GET | `/projects/:id` | Get project by ID |
| PUT | `/projects/:id` | Update project |
| DELETE | `/projects/:id` | Delete project |

### Task APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/projects/:projectId/tasks` | Create a task |
| GET | `/projects/:projectId/tasks` | Get project tasks |
| GET | `/tasks/:id` | Get task by ID |
| PUT | `/tasks/:id` | Update task |
| DELETE | `/tasks/:id` | Delete task |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API availability |

## Testing

DevTrack uses Jest and Supertest for backend API testing.

Run the test suite:

```bash
cd server
npm test
```

Current baseline:
- 4 test suites.
- 7 passing tests.
- Health endpoint verification.
- Authentication protection.
- Project route protection.
- Task route protection.

## Authentication Flow

1. A user registers or logs in using their credentials.
2. The backend verifies credentials and generates an access token.
3. A refresh token is generated and its hash is stored in MongoDB.
4. The refresh token is delivered through an HTTP-only cookie.
5. Protected endpoints validate the access token.
6. When the access token expires, the refresh endpoint can issue a new access token and rotate the refresh token.
7. Logout revokes the refresh token.

## Future Improvements

- Responsive React dashboard.
- Project and task analytics.
- Drag-and-drop task management.
- Search, filtering and sorting.
- Team collaboration and role-based access.
- Notifications and reminders.
- Deployment and production monitoring.

## Repository

GitHub: https://github.com/Aakashhh1011/DevTrack

## License

This project is currently developed as a software development practical assessment project.
