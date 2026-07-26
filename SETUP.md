# Local Setup Guide

## 1. Install dependencies

```bash
npm install
```

## 2. Create `.env`

```bash
cp .env.example .env
```

Use values like:

```env
MONGODB_URI=mongodb://localhost:27017/corkboard
PORT=5050
JWT_SECRET=replace-with-a-long-random-string
```

If you use MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection
string.

## 3. Start the app

```bash
npm run dev
```

Expected output:

```text
Connected to MongoDB
Corkboard API running on http://localhost:5050
```

## 4. Open the project

Visit:

```text
http://localhost:5050
```

The Express server now serves both the frontend and backend together.

## 5. Test auth quickly

Create a user:

```bash
curl -X POST http://localhost:5050/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"secret123"}'
```

Check API health:

```bash
curl http://localhost:5050/api/health
```

## 6. Common issues

- If MongoDB is not running locally, the server will fail to connect.
- If port `5000` is busy, change `PORT` in `.env`.
- If signup/login fails, confirm that `JWT_SECRET` is present in `.env`.
