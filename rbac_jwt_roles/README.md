# Role-Based Access Control (RBAC) with JWT in Node.js

## Objective
Implement authentication and role-based authorization using JWTs in Express.js.

## Folder Structure
```
rbac_jwt_roles/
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

## Hardcoded Users
| Username   | Password  | Role      |
|-------------|-----------|-----------|
| admin       | admin123  | Admin     |
| moderator   | mod123    | Moderator |
| user        | user123   | User      |

## Endpoints

### 1. Login (POST /login)
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "<JWT_TOKEN>"
}
```

### 2. Protected Routes
| Route         | Roles Allowed         |
|----------------|----------------------|
| `/profile`     | Admin, Moderator, User |
| `/moderator`   | Admin, Moderator      |
| `/admin`       | Admin only            |

**Headers required:**
```
Authorization: Bearer <token>
```

### Example Curl Test
```bash
curl -X POST http://localhost:5000/login -H "Content-Type: application/json" -d '{"username":"admin","password":"admin123"}'
```

Use the returned token to access protected routes.

## Expected Output
- Admin can access all routes.
- Moderator can access `/profile` and `/moderator`.
- User can access only `/profile`.
