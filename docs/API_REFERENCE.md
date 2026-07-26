# API Reference

Base URL:

```text
http://localhost:5050/api
```

## 1. Create account

`POST /auth/signup`

Request body:

```json
{
  "email": "demo@example.com",
  "password": "secret123"
}
```

Response:

```json
{
  "token": "jwt-token",
  "user": {
    "id": "user-id",
    "email": "demo@example.com"
  }
}
```

## 2. Log in

`POST /auth/login`

Request body:

```json
{
  "email": "demo@example.com",
  "password": "secret123"
}
```

## 3. Get current user

`GET /auth/me`

Header:

```text
Authorization: Bearer <token>
```

## 4. Health check

`GET /health`

Useful for deployment verification and uptime checks.

## 5. Load board

`GET /board`

Header:

```text
Authorization: Bearer <token>
```

Response:

```json
{
  "notes": [],
  "connections": []
}
```

## 6. Save board

`PUT /board`

Request body:

```json
{
  "notes": [
    {
      "id": "n1",
      "x": 100,
      "y": 120,
      "w": 220,
      "h": 140,
      "color": "yellow",
      "text": "Demo note"
    }
  ],
  "connections": []
}
```

## 7. Clear board

`DELETE /board`

## Example curl flow

Sign up:

```bash
curl -X POST http://localhost:5050/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"secret123"}'
```

Load board with token:

```bash
curl http://localhost:5050/api/board \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```
