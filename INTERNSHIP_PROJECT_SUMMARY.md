# Internship Project Summary

## Project

**Project Name:** Corkboard Full-Stack App

This is a full-stack web application built for the RD INFRO TECHNOLOGY
internship task requirements. Users can sign up, log in, and manage their own
private corkboard with draggable notes and note-to-note connections.

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: JWT + bcryptjs
- Deployment target: Render + MongoDB Atlas

## Main Features

- User signup and login
- Password hashing with bcrypt
- JWT-based session handling
- Private board for each user
- Create, drag, resize, edit, and delete notes
- Create and delete connections between notes
- Autosave to MongoDB
- Responsive UI

## Main Files

- [app.js](/Users/kapes/Downloads/kpshit/app.js)
- [index.html](/Users/kapes/Downloads/kpshit/index.html)
- [package.json](/Users/kapes/Downloads/kpshit/package.json)
- [.env.example](/Users/kapes/Downloads/kpshit/.env.example)
- [render.yaml](/Users/kapes/Downloads/kpshit/render.yaml)

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Make sure MongoDB is running locally.

3. Use the local environment file:

```env
MONGODB_URI=mongodb://localhost:27017/corkboard
PORT=5050
JWT_SECRET=corkboard-dev-secret-change-this
```

4. Start the server:

```bash
npm run dev
```

5. Open the app:

[http://localhost:5050](http://localhost:5050)

## API Endpoints

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/health`
- `GET /api/board`
- `PUT /api/board`
- `DELETE /api/board`

## Internship Task Coverage

### Task 1: Requirement Analysis and Project Setup

- Project structure prepared
- Setup documentation written
- Environment configuration added

### Task 2: Frontend Design and UI Implementation

- Login/signup screen built
- Responsive corkboard interface built
- Note and connection interactions implemented

### Task 3: Backend API Development

- Auth routes created
- Board routes created
- Health route added

### Task 4: Database Design and Integration

- `User` and `Board` MongoDB models added
- Per-user board persistence implemented

### Task 5: User Authentication

- Signup and login flow implemented
- JWT token generation and verification added
- Password hashing added with bcrypt

### Task 6: State Management and API Integration

- Frontend state handled in JavaScript
- Frontend connected to backend API
- Autosave implemented

### Task 7: Deployment

- Express serves frontend and backend together
- Render config file added
- MongoDB Atlas deployment path documented

### Task 8: Performance Optimization and Bug Fixing

- Debounced save behavior added
- Better error messaging added
- Mobile layout improved

## Important Note

The app will not work until MongoDB is running. If MongoDB is off, signup/login
and board saving will fail.

## Folder Location

This summary file is saved here:

[INTERNSHIP_PROJECT_SUMMARY.md](/Users/kapes/Downloads/kpshit/INTERNSHIP_PROJECT_SUMMARY.md)
