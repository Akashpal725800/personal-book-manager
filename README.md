# 📚 Personal Book Management System

A full-stack Personal Book Management System built using **Node.js, Express.js, MongoDB, and React/Next.js**.

The application allows users to register, log in securely using JWT authentication, manage their personal book collection, track reading status, search books, filter books, and view dashboard statistics.

---

# 📖 Features

## Authentication

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Logout

---

## Book Management

- Add Book
- View All Books
- View Single Book
- Update Book
- Delete Book

---

## Search & Filter

- Search Book by Title
- Filter by Reading Status
- Filter by Tag

---

## Dashboard

- Total Books
- Reading Books
- Completed Books
- Want To Read Books

---

# 🛠 Tech Stack

## Frontend

- React / Next.js
- Context API
- Axios
- Tailwind CSS

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT

---

# 📁 Project Structure

## Backend

```text
backend/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
└── README.md
```

---

## Frontend

```text
frontend/
│
├── src/
│   ├── api/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── routes/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
```

---

# ⚙ Environment Variables

Create a `.env` file inside backend.

```env
PORT=8080

MONGODB_URL=mongodb://localhost:27017/bookmanager

JWT_SECRET=your_secret_key
```

---

# Installation

## Backend

```bash
cd backend

npm install

npm run dev
```

Runs on

```
http://localhost:8080
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Runs on

```
http://localhost:3000
```

---

# Authentication Flow

```
Register

↓

Login

↓

JWT Token Generated

↓

Saved in LocalStorage

↓

Axios sends token

↓

Protected API Access
```

---

# API Documentation

Base URL

```
http://localhost:8080/api
```

---

# 1 Register User

### Endpoint

```
POST /auth/register
```

### Request

```json
{
  "name": "Akash",
  "email": "akash@gmail.com",
  "password": "123456"
}
```

### Success Response

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "...",
      "name": "Akash",
      "email": "akash@gmail.com"
    },
    "token": "jwt_token"
  }
}
```

---

# 2 Login

### Endpoint

```
POST /auth/login
```

### Request

```json
{
  "email": "akash@gmail.com",
  "password": "123456"
}
```

### Response

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {},
    "token": "jwt"
  }
}
```

---

# 3 Logout

```
POST /auth/logout
```

Response

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

# 4 Get All Books

```
GET /books
```

Authorization

```
Bearer Token Required
```

Response

```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "title": "Atomic Habits",
      "author": "James Clear",
      "status": "Reading"
    }
  ]
}
```

---

# 5 Get Single Book

```
GET /books/:id
```

Example

```
GET /books/64ab123456
```

---

# 6 Add Book

```
POST /books
```

Request

```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "status": "Reading",
  "tags": [
    "Self Help",
    "Habit"
  ]
}
```

---

# 7 Update Book

```
PUT /books/:id
```

Request

```json
{
  "title": "Updated Book",
  "author": "Author",
  "status": "Completed"
}
```

---

# 8 Delete Book

```
DELETE /books/:id
```

---

# 9 Search Books

```
GET /books?search=atomic
```

---

# 10 Filter by Status

```
GET /books?status=Reading
```

---

# 11 Filter by Tag

```
GET /books?tag=Self Help
```

---

# 12 Dashboard Statistics

```
GET /dashboard
```

Response

```json
{
  "success": true,
  "data": {
    "totalBooks": 12,
    "reading": 5,
    "completed": 4,
    "wantToRead": 3
  }
}
```

---

# JWT Authentication

Every protected API requires

```
Authorization

Bearer <JWT_TOKEN>
```

---

# Validation Rules

Registration

- Name Required
- Email Required
- Password Minimum 6 Characters

Book

- Title Required
- Author Required
- Status Required

---

# Error Responses

Example

```json
{
  "success": false,
  "message": "Unauthorized"
}
```

---

# HTTP Status Codes

| Code | Meaning |
|------|---------|
|200|Success|
|201|Created|
|400|Bad Request|
|401|Unauthorized|
|404|Not Found|
|500|Internal Server Error|

---

# Future Improvements

- Book Cover Upload
- Pagination
- Dark Mode
- Email Verification
- Forgot Password
- User Profile
- Book Sorting
- Notes for Books
- Favorite Books

---

# Author

**Akash**

Full Stack Developer

---

# License

This project is developed for educational purposes as part of an assignment.