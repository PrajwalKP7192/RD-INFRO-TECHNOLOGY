# Task 1: Requirement Analysis and Project Setup

## Project Goal

Build a full-stack corkboard web app where users can:

- create an account
- sign in securely
- create and edit sticky notes
- connect notes visually
- save their own private board

## Core Requirements

- Responsive frontend UI
- Backend REST API
- Database integration
- Authentication with JWT and bcrypt
- Frontend and backend connection
- Deployment-ready setup

## Chosen Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express.js
- Database: MongoDB + Mongoose
- Auth: JWT + bcryptjs
- Deployment: Render + MongoDB Atlas
- API Testing: curl or Postman

## Folder Setup

```text
kpshit/
├── app.js
├── index.html
├── package.json
├── render.yaml
├── .env.example
├── SETUP.md
└── docs/
```

## Why This Stack

- Express is lightweight and good for internship REST API tasks.
- MongoDB fits the board data shape well because notes and connections are
  naturally document-based.
- JWT keeps the login flow simple for a portfolio-style full-stack project.
- A single Express service is easier to deploy and demo.

## Development Plan

1. Build the backend API and MongoDB models.
2. Add authentication and protected routes.
3. Connect the frontend to the API.
4. Improve UI responsiveness and usability.
5. Prepare deployment documentation and configuration.
