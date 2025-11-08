# Account Transfer System with Balance Validation in Node.js

## Objective
Implement a money transfer API with balance validation logic in Node.js and MongoDB, **without using database transactions**.

## Features
- Create user accounts with balances.
- Transfer money between accounts only if the sender has sufficient funds.
- Validate account existence and input data.
- Demonstrate safe logical sequencing of multi-document updates.

## Setup
```bash
npm install
cp .env.example .env
node index.js
```

Ensure MongoDB is running locally or update MONGO_URI in `.env`.

## Example API Calls

### Create Accounts
```bash
curl -X POST http://localhost:3000/api/create          -H "Content-Type: application/json"          -d '{"username":"Alice","balance":1000}'

curl -X POST http://localhost:3000/api/create          -H "Content-Type: application/json"          -d '{"username":"Bob","balance":500}'
```

### Check Accounts
```bash
curl http://localhost:3000/api/accounts
```

### Successful Transfer
```bash
curl -X POST http://localhost:3000/api/transfer          -H "Content-Type: application/json"          -d '{"sender":"Alice","receiver":"Bob","amount":200}'
```

### Failed Transfer (Insufficient Funds)
```bash
curl -X POST http://localhost:3000/api/transfer          -H "Content-Type: application/json"          -d '{"sender":"Bob","receiver":"Alice","amount":10000}'
```

## Expected Output
- Prevents overdrawn balances.
- Ensures correct sequential updates (no transaction rollback needed).
- Returns proper error messages for all invalid states.
