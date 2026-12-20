# DevTrack -- Developer Project & Task Management Platform

A full-stack project and task management application built using the
MERN stack. DevTrack helps developers organize projects, manage tasks,
track progress, and maintain a structured development workflow through a
clean, responsive dashboard.

**GitHub Repository:** https://github.com/Aakashhh1011/DevTrack

------------------------------------------------------------------------

## 1. Project Overview

DevTrack is a developer-focused project management platform designed to
simplify project organization and task tracking.

Users can register and log in securely, create and manage projects, add
tasks, update task statuses, set priorities and deadlines, and monitor
project progress through a centralized dashboard.

The application follows a client-server architecture with a React
frontend, an Express and Node.js backend, and a MongoDB database.

## 2. Features and Functionality

### Authentication and Security

-   User registration and login.
-   Password hashing using bcrypt.
-   JWT-based authentication.
-   Short-lived access tokens.
-   Refresh-token rotation and session management.
-   Protected API routes.
-   User-specific project and task access.
-   Input validation and password complexity checks.

### Project Management

-   Create, view, edit, and delete projects.
-   Set project status and priority.
-   Add project deadlines.
-   Track project progress based on task completion.

### Task Management

-   Create tasks under individual projects.
-   Edit and delete tasks.
-   Update task completion status.
-   Set task priorities and due dates.
-   View tasks associated with projects.

### Dashboard

-   View total projects and tasks.
-   Track completed and pending tasks.
-   Monitor project progress.
-   View recent projects and tasks.
-   Responsive dashboard interface.

## 3. Technologies Used

  Category            Technologies
  ------------------- ------------------------------------------------
  Frontend            React.js, Vite, JavaScript
  Styling             CSS
  Backend             Node.js, Express.js
  Database            MongoDB Atlas, Mongoose
  Authentication      JWT, bcryptjs, HTTP-only refresh-token cookies
  API                 RESTful APIs
  Testing             Jest, Supertest
  Development Tools   VS Code, Git, GitHub, CodeZero

## 4. Application Architecture

DevTrack follows a three-layer client-server architecture.

``` text
                         USER
                           |
                           v
                  REACT FRONTEND
                      (Vite)
                           |
                    HTTP / REST API
                           |
                           v
                  EXPRESS BACKEND
                     (Node.js)
                           |
             +-------------+-------------+
             |                           |
             v                           v
       AUTHENTICATION               API ROUTES
       JWT MIDDLEWARE              AND CONTROLLERS
             |                           |
             +-------------+-------------+
                           |
                           v
                       MONGOOSE
                           |
                           v
                     MONGODB ATLAS
                           |
                           v
                     DATA STORAGE
```

### Request Flow

1.  The user interacts with the React frontend.
2.  The frontend sends HTTP requests to the Express backend.
3.  Authentication middleware verifies JWT access tokens for protected
    routes.
4.  Controllers validate requests and enforce user ownership.
5.  Mongoose communicates with MongoDB Atlas.
6.  The backend returns JSON responses.
7.  React updates the interface using the returned data.

## 5. Setup and Installation Instructions

### Prerequisites

Install the following: - Node.js (LTS version recommended). - npm. -
Git. - MongoDB Atlas account. - Visual Studio Code.

### Step 1: Clone the repository

``` bash
git clone https://github.com/Aakashhh1011/DevTrack.git
cd DevTrack
```

### Step 2: Install backend dependencies

``` bash
cd server
npm install
```

### Step 3: Configure backend environment variables

Create a `.env` file inside the `server` directory:

``` env
PORT=5001
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=15m
```

Replace the placeholders with your own MongoDB connection string and a
strong, randomly generated JWT secret. Never commit `.env` files or
expose database credentials.

### Step 4: Start the backend

From the `server` directory:

``` bash
npm run dev
```

The backend should be available at:

``` text
http://localhost:5001
```

### Step 5: Install frontend dependencies

Open another terminal:

``` bash
cd ~/DevTrack/client
npm install
```

### Step 6: Configure the frontend API URL

Configure the frontend API base URL to point to the backend. For local
development, the API base URL is:

``` text
http://localhost:5001/api
```

If the API URL is configured in more than one frontend file, ensure that
all API and authentication requests use the same backend address.

### Step 7: Start the frontend

From the `client` directory:

``` bash
npm run dev
```

The frontend should be available at:

``` text
http://localhost:5173
```

Open this URL in your browser to use DevTrack.

## 6. Instructions to Run the Application

Run the backend and frontend in separate terminals.

**Terminal 1 -- Backend**

``` bash
cd ~/DevTrack/server
npm run dev
```

**Terminal 2 -- Frontend**

``` bash
cd ~/DevTrack/client
npm run dev
```

### Production Build

To create the frontend production build:

``` bash
cd ~/DevTrack/client
npm run build
```

The generated files will be available in `client/dist`.

## 7. Screenshots and Demonstration

### 1. Dashboard – Empty Workspace
![Dashboard](screenshots/01-dashboard-empty.webp)

### 2. Create Project
![Create Project](screenshots/02-create-project.webp)

### 3. Project Status Options
![Project Status Options](screenshots/03-project-status-options.webp)

### 4. Project with Task
![Project with Task](screenshots/04-project-with-task.webp)

### 5. Create Task
![Create Task](screenshots/05-create-task.webp)

### 6. Task Completed
![Task Completed](screenshots/06-task-completed.webp)

### 7. Edit Project
![Edit Project](screenshots/07-edit-project.webp)

### 8. Delete Project Confirmation
![Delete Project Confirmation](screenshots/08-delete-project-confirmation.webp)

### 9. Delete Task Confirmation
![Delete Task Confirmation](screenshots/09-task-delete-confirmation.webp)

### 10. Project Delete Confirmation
![Project Delete Confirmation](screenshots/10-project-delete-confirmation.webp)

## 8. AI Development Experience -- How CodeZero Was Used

CodeZero was used as an AI-assisted development and code-review tool
during the development of DevTrack.

It helped analyze the existing codebase, understand the project
structure, identify implementation gaps, review backend security, and
suggest improvements.

CodeZero's suggestions were checked against the existing implementation.
Changes were integrated and tested as part of the development process.

### How CodeZero contributed

-   Analyzed the project structure and the responsibilities of frontend
    and backend modules.
-   Reviewed authentication, JWT handling, refresh-token rotation, and
    protected routes.
-   Examined backend API routes, controllers, models, and middleware.
-   Assisted with investigating application errors and API communication
    issues.
-   Performed a production-readiness review covering security,
    configuration, testing, and deployment considerations.

CodeZero was used as a development assistant. Implementation decisions,
integration, and verification remained part of the development workflow.

## 9. Specific Development Tasks Performed Using CodeZero

The following are five examples of tasks where CodeZero was used:

### Task 1: Project Structure Analysis

Used CodeZero to inspect the repository structure and understand the
responsibilities of the frontend, backend, controllers, models, routes,
and middleware.

### Task 2: Authentication and Security Review

Used CodeZero to review JWT authentication, refresh-token rotation,
password hashing, and protected routes. Its feedback helped identify
security considerations and areas to verify.

### Task 3: API and CRUD Review

Used CodeZero to examine project and task API operations, including
creating, retrieving, updating, and deleting records.

### Task 4: Debugging and Error Analysis

Used CodeZero to investigate application errors and understand issues
involving API communication, authentication, and backend responses.

### Task 5: Production-Readiness Assessment

Used CodeZero to conduct a structured review of security, environment
variables, CORS configuration, backend validation, frontend integration,
testing, and deployment readiness.

The recommendations were evaluated against the actual project code
before changes were made.

## 10. Security Considerations

DevTrack incorporates the following security practices: - Passwords are
hashed using bcrypt before database storage. - JWT access tokens are
used for protected API requests. - Refresh tokens are stored as hashes
in the database and rotated. - Protected routes require valid
authentication. - Project and task operations enforce user ownership. -
Registration and login inputs are validated. - Environment variables are
used for sensitive configuration. - `.env` files and dependency
directories are excluded through `.gitignore`.

For production deployments, configure HTTPS, secure cookie settings, and
a restricted CORS origin allowlist. Use strong, unique secrets and
configure environment variables in the hosting provider rather than
committing them to the repository.

## 11. Future Enhancements

Potential improvements include: - Email verification. - Password reset
functionality. - Advanced task filtering and searching. - Calendar-based
task scheduling. - Team collaboration and task assignments. -
Notifications and reminders. - Production deployment. - Expanded
automated test coverage.

## 12. Author

Developed as a full-stack development project for the **Frigga Cloud
Software Developer Intern assessment**.

**GitHub:** https://github.com/Aakashhh1011/DevTrack

------------------------------------------------------------------------

*DevTrack -- Organize Projects. Manage Tasks. Track Progress.*
