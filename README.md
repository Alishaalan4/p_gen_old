# 🔐 MERN Password Generator

A secure and modern full-stack application for generating strong, random passwords. Built with the MERN stack (MongoDB, Express, React, Node.js).

## ✨ Features

- **Secure Authentication**: Register and Login with JWT-based auth.
- **Password Generator**: Customizable length, uppercase, numbers, and symbols.
- **One-Click Copy**: Easily copy generated passwords to clipboard.
- **Modern UI**: Dark mode design with glassmorphism and smooth animations.
- **Responsive**: Works perfectly on desktop and mobile.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Framer Motion, Axios, CSS Modules (Custom Design).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose).
- **Authentication**: JWT (JSON Web Tokens), Bcryptjs.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed.
- A MongoDB connection string (URI).

### 1. Setup Backend

Navigate to the backend folder:
```bash
cd Backend
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the `Backend` directory:
```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
JWT_EXPIRES=30d
```

Start the server:
```bash
npm start
```
*Server runs on http://localhost:8000*

### 2. Setup Frontend

Open a new terminal and navigate to the frontend folder:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```
*App runs on http://localhost:5173*

## 📁 Project Structure

```bash
Password-Generator/
├── Backend/           # Express server & API
│   ├── controllers/   # Logic for Auth & Password
│   ├── models/        # Mongoose User model
│   ├── routes/        # API Routes
│   └── server.js      # Entry point
│
└── frontend/          # React Application
    ├── src/
    │   ├── components/# Reusable UI components
    │   ├── context/   # Auth State Management
    │   ├── pages/     # Login, Register, Dashboard
    │   └── App.css    # Global styles & Animations
```

## 🛡️ License

This project is open source and available under the [MIT License](LICENSE).
