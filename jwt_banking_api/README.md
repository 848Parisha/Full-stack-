# JWT Authentication for Secure Banking API Endpoints

## Objective
Learn how to implement secure authentication using JSON Web Tokens (JWT) in an Express.js Banking API.

## Features
- **/login**: Authenticates a user and returns a JWT token.
- **/balance**: Returns account balance (protected).
- **/deposit**: Deposits money into account (protected).
- **/withdraw**: Withdraws money (protected, checks for insufficient balance).
- Middleware verifies JWT in Authorization header.

## Setup
```bash
npm install
cp .env.example .env
node index.js
```

## Example Login
**Request**
```bash
curl -X POST http://localhost:3000/login \
     -H "Content-Type: application/json" \
     -d '{"username":"admin","password":"password123"}'
```

**Response**
```json
{ "message": "Login successful", "token": "<JWT_TOKEN>" }
```

## Example Protected Routes
**Check Balance**
```bash
curl -H "Authorization: Bearer <JWT_TOKEN>" http://localhost:3000/balance
```

**Deposit Money**
```bash
curl -X POST http://localhost:3000/deposit \
     -H "Authorization: Bearer <JWT_TOKEN>" \
     -H "Content-Type: application/json" \
     -d '{"amount": 500}'
```

**Withdraw Money**
```bash
curl -X POST http://localhost:3000/withdraw \
     -H "Authorization: Bearer <JWT_TOKEN>" \
     -H "Content-Type: application/json" \
     -d '{"amount": 200}'
```

## Expected Output
- Login returns a signed JWT.
- Banking endpoints only accessible with valid JWT.
- Invalid/missing token → 401/403 error.
- Withdraw route handles insufficient balance.
