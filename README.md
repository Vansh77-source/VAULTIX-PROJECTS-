# Vaultix Attendance Management API

A RESTful Attendance Management API built using **Node.js, Express.js, and MongoDB**. This project provides user registration, attendance check-in, check-out, and monthly attendance retrieval.

## Features

- User registration with name, email, and password
- Password hashing using bcrypt
- Duplicate email validation
- Attendance check-in
- Attendance check-out
- Prevention of duplicate daily check-ins
- Monthly attendance records
- MongoDB database integration

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- dotenv
- Postman

## Project Structure

```text
VAULTIX-ATTENDANCE-API/
├── config/
│   └── db.js
├── controllers/
│   ├── attendanceController.js
│   └── userController.js
├── models/
│   ├── Attendance.js
│   └── User.js
├── routes/
│   ├── attendanceRoutes.js
│   └── userRoutes.js
├── postman/
│   └── Vaultix_Attendance_API.postman_collection.json
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Vansh77-source/VAULTIX-PROJECTS-.git
```

### 2. Navigate to the project directory

```bash
cd VAULTIX-PROJECTS-
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB placeholder with your own connection string.

### 5. Start the server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The API runs on:

`http://localhost:5000`

## API Endpoints

### User Registration

| Method | Endpoint |
|---|---|
| POST | `/api/users/register` |

Request body:

```json
{
  "name": "Test User",
  "email": "testuser@example.com",
  "password": "Test@123"
}
```

### Attendance Check-in

| Method | Endpoint |
|---|---|
| POST | `/api/attendance/check-in` |

Request body:

```json
{
  "userId": "USER_ID"
}
```

### Attendance Check-out

| Method | Endpoint |
|---|---|
| POST | `/api/attendance/check-out` |

Request body:

```json
{
  "userId": "USER_ID"
}
```

### Monthly Attendance

| Method | Endpoint |
|---|---|
| GET | `/api/attendance/monthly/:userId?month=12&year=2026` |

Example:

```text
/api/attendance/monthly/USER_ID?month=12&year=2026
```

## Postman Collection

The Postman collection is available at:

`postman/Vaultix_Attendance_API.postman_collection.json`

Import this file into Postman to test the API endpoints.

## Author

**Vansh Bijwe**

GitHub: https://github.com/Vansh77-source




