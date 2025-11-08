# Middleware Implementation for Logging and Bearer Token Authentication

## Objective
Learn how to create middleware functions for logging and authentication in Express.js.

## How It Works
1. **Logger Middleware** logs every incoming request’s:
   - HTTP Method
   - URL
   - Timestamp

2. **Auth Middleware** checks for:
   - Header: `Authorization: Bearer mysecrettoken`

   Only valid requests can access protected routes.

## Routes
| Route | Method | Description | Auth Required |
|--------|---------|-------------|----------------|
| `/public` | GET | Open to everyone | ❌ |
| `/protected` | GET | Requires valid Bearer token | ✅ |

## Run the App
```bash
npm install
node index.js
```

## Test with Curl or Postman
- **Public Route:**
  ```bash
  curl http://localhost:3000/public
  ```
- **Protected Route (Invalid Token):**
  ```bash
  curl -H "Authorization: Bearer wrongtoken" http://localhost:3000/protected
  ```
- **Protected Route (Valid Token):**
  ```bash
  curl -H "Authorization: Bearer mysecrettoken" http://localhost:3000/protected
  ```
