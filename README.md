# Corkboard Full-Stack Project

A full-stack corkboard application built for the RD INFRO TECHNOLOGY full-stack
internship task track. Users can create an account, log in, and manage their
own private board of draggable notes and visual connections.

## Features

- User signup and login with JWT authentication
- Password hashing with `bcryptjs`
- MongoDB persistence for users and boards
- Private board per user
- Draggable, resizable, color-coded notes
- Connections between notes
- Autosave with live save status
- Responsive UI for desktop and mobile
- Single-service deployment flow with Express serving the frontend

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Auth: JWT + bcryptjs
- Testing / API verification: curl or Postman
- Deployment target: Render + MongoDB Atlas

## Project Structure

```text
kpshit/
├── app.js
├── index.html
├── package.json
├── render.yaml
├── .env.example
├── SETUP.md
├── docs/
│   ├── API_REFERENCE.md
│   ├── DEPLOYMENT.md
│   ├── PROJECT_PLAN.md
│   └── TASK_COVERAGE.md
└── README.md
```

## Quick Start

1. Install packages:

```bash
npm install
```

2. Create your environment file:

```bash
cp .env.example .env
```

3. Fill in the environment values:

```env
MONGODB_URI=mongodb://localhost:27017/corkboard
PORT=5050
JWT_SECRET=replace-with-a-long-random-string
```

4. Start the server:

```bash
npm run dev
```

5. Open the app in your browser:

```text
http://localhost:5050
```

## Main Files

- [app.js](/Users/kapes/Downloads/kpshit/app.js) contains the API, auth logic,
  database models, and server startup
- [index.html](/Users/kapes/Downloads/kpshit/index.html) contains the frontend
  login/signup UI and corkboard interactions
- [SETUP.md](/Users/kapes/Downloads/kpshit/SETUP.md) contains local setup steps
- [docs/PROJECT_PLAN.md](/Users/kapes/Downloads/kpshit/docs/PROJECT_PLAN.md)
  documents Task 1 planning and structure
- [docs/TASK_COVERAGE.md](/Users/kapes/Downloads/kpshit/docs/TASK_COVERAGE.md)
  maps the project to Tasks 1 through 8

## API Summary

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/health`
- `GET /api/board`
- `PUT /api/board`
- `DELETE /api/board`

Full examples are in
[docs/API_REFERENCE.md](/Users/kapes/Downloads/kpshit/docs/API_REFERENCE.md).

## Deployment

The project is prepared for single-service deployment so the frontend and API
can run together.

Deployment steps are documented in
[docs/DEPLOYMENT.md](/Users/kapes/Downloads/kpshit/docs/DEPLOYMENT.md), and a
starter [render.yaml](/Users/kapes/Downloads/kpshit/render.yaml) is included.
