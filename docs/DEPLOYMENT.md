# Deployment Guide

This project is set up to be deployed as one Express service.

## Recommended stack

- Frontend + backend: Render web service
- Database: MongoDB Atlas

## 1. Prepare MongoDB Atlas

1. Create a MongoDB Atlas cluster.
2. Create a database user.
3. Allow access from your deployment environment.
4. Copy the connection string.

## 2. Push the project to GitHub

Create a GitHub repository for your internship submission and push this
project.

## 3. Deploy on Render

1. Sign in to Render.
2. Create a new Web Service from your GitHub repository.
3. Use these settings:

```text
Build Command: npm install
Start Command: npm start
```

4. Add environment variables:

```text
MONGODB_URI=your-mongodb-atlas-uri
JWT_SECRET=your-long-random-secret
PORT=10000
```

`PORT` is optional on Render, but adding it makes the setup explicit.

## 4. Verify deployment

After deploy, open:

```text
https://your-service-name.onrender.com
```

Then test the health endpoint:

```text
https://your-service-name.onrender.com/api/health
```

## Notes

- Since the frontend is served by Express, no separate frontend host is needed.
- The frontend automatically uses same-origin `/api` when deployed.
- Keep `.env` out of GitHub and only use environment variables in production.
