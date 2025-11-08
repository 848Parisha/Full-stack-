# Implement Protected Routes with JWT Verification

## Objective
Secure backend API routes using JSON Web Tokens (JWT).

## Folder Structure
```
jwt_protected_routes/
├── server.js
├── package.json
├── .env.example
└── README.md
```

## Setup Instructions

```bash
npm install
npm start
```

Then rename `.env.example` to `.env` and set your `JWT_SECRET`.

## API Endpoints

### 1. Login (POST /login)
```json
{
  "username": "admin",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 2. Protected Route (GET /protected)
- Requires Header: `Authorization: Bearer <token>`

**Response (with valid token):**
```json
{
  "message": "Hello, admin. You have access to this protected route!"
}
```

**Response (without/invalid token):**
```json
{
  "error": "Invalid token"
}
```

## Testing
- Use **Postman** or **curl** to test the login and protected route.
