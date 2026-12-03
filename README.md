# MERN Stack Internship – 8 Days Learning Progress

## About the Internship

This repository documents an 8-day learning journey through JavaScript and MERN Stack fundamentals. The work includes beginner practice programs and an existing React, Express, and MongoDB student management application.

## Technologies Learned

- HTML
- CSS
- JavaScript
- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs
- JWT and cookie authentication
- bcrypt
- Multer
- Axios
- Gemini API integration
- Dark mode with React Context
- Cloudinary configuration concepts

## Day-Wise Learning Progress

| Day | Topic | Concepts Covered | Status |
| --- | --- | --- | --- |
| Day 1 | JavaScript Fundamentals | Variables, data types, operators, conditions, loops, functions | Completed |
| Day 2 | Advanced JavaScript | Arrays, objects, callbacks, arrow functions, map, filter, forEach | Completed |
| Day 3 | Asynchronous JavaScript | Promises, resolve/reject, setTimeout, async/await, try-catch | Completed |
| Day 4 | Node.js Fundamentals | Modules, imports, file system, basic Node.js programs | Completed |
| Day 5 | Express.js and REST APIs | Express server, routes, GET/POST/PUT/DELETE CRUD operations | Completed |
| Day 6 | MongoDB and Mongoose | Schemas, models, environment variables, database connection | Completed |
| Day 7 | React.js Fundamentals | Components, JSX, useState, useEffect, events, rendering | Completed |
| Day 8 | MERN Integration and File Upload | React/Express API integration, authentication, user management, Multer | Completed |
| Day 9 | Gemini AI Chatbot | React chat interface, Express chat API, Gemini integration, rate limiting, dark mode | Completed |

## Folder Structure

```text
MERN-Stack-Internship/
├── Day-1/
│   └── day1.js
├── Day-2/
│   └── day2.js
├── Day-3/
│   └── day3.js
├── Day-4/
│   └── day4.js
├── Day-5/
│   └── day5.js
├── Day-6/
│   └── day6.js
├── Day-7/
│   └── day7.js
├── Day-8/
│   └── day8.js
├── Day-9/
│   └── day9.js
├── backend/
├── frontend/
├── index.js
├── server.js
├── studentRoutes.js
├── jwtDemo.js
├── gemini.js
├── airoutes.js
├── package.json
└── README.md
```

The existing root folder is used directly, so it is not nested inside another `MERN-Stack-Internship` folder.

## Key Concepts Learned

- JavaScript fundamentals and array/object operations
- Promises and asynchronous JavaScript
- Node.js modules and file system operations
- Express routing and REST APIs
- MongoDB and Mongoose data modeling
- React components, hooks, forms, events, and conditional rendering
- Cookie-based authentication and password hashing
- Protected routes and role-based access
- Axios API requests and multipart file uploads
- Gemini chat API integration with backend input validation and rate limiting
- React Context dark-mode state management
- Responsive ChatGPT-style chat interface

## How to Run the Programs

Run the beginner Node.js practice files from the project root:

```bash
node Day-1/day1.js
node Day-2/day2.js
node Day-3/day3.js
node Day-4/day4.js
node Day-6/day6.js
node Day-7/day7.js
node Day-8/day8.js
node Day-9/day9.js
```

Day 5 starts a small Express API on port `3001`:

```bash
node Day-5/day5.js
```

The existing application uses separate frontend and backend packages:

```bash
npm run dev:backend
npm run dev:frontend
```

The backend uses port `5000` by default and the Vite frontend normally uses `http://localhost:5173`.

## Installation Instructions

Clone the repository and change into the project directory:

```bash
git clone <your-repository-url>
cd MERN-Stack-Internship
npm install
cd backend
npm install
cd ../frontend
npm install
```

Return to the project root to use the combined scripts:

```bash
cd ..
npm run dev:backend
```

Configure environment variables without committing real credentials:

1. Copy `backend/.env.example` to `backend/.env`.
2. Set `MONGODB_URI` to a valid MongoDB connection string.
3. Set `JWT_SECRET` to a random string of at least 32 bytes.
4. Set `CLIENT_ORIGIN` to the frontend URL.
5. Set `GEMINI_API_KEY` only if the Gemini summarization route is needed.
6. Cloudinary variables are optional; they are not used by the current authentication or student routes.
7. For a separate frontend environment, set `VITE_API_URL` when the backend URL differs from `http://localhost:5000/api`.

Do not add real passwords, API keys, database credentials, or secrets to source control.

## Internship Learning Outcomes

- Write basic JavaScript programs using variables, functions, conditions, and loops.
- Work with arrays, objects, callbacks, and asynchronous JavaScript.
- Create Node.js scripts and use the file system module.
- Build and test simple Express REST routes.
- Define Mongoose schemas and understand MongoDB records.
- Build React components with state, effects, forms, and events.
- Understand how a React frontend communicates with an Express backend.
- Practice authentication, CRUD operations, and multipart image uploads.

## Progress Checklist

- [x] Day 1 – JavaScript Fundamentals
- [x] Day 2 – Advanced JavaScript
- [x] Day 3 – Asynchronous JavaScript
- [x] Day 4 – Node.js Fundamentals
- [x] Day 5 – Express.js and REST APIs
- [x] Day 6 – MongoDB and Mongoose
- [x] Day 7 – React.js Fundamentals
- [x] Day 8 – MERN Stack Integration and File Upload
- [x] Day 9 – Gemini AI Chatbot

## Acknowledgement

Thank you to everyone who supported this learning process. This project is a record of practical learning and hands-on practice.
