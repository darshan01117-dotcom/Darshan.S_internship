# CampusBoard backend

## Setup

Copy `.env.example` to `.env`, set `MONGODB_URI`, and replace `JWT_SECRET` with a unique random value of at least 32 bytes. Keep `.env` out of source control. From this directory, install dependencies with `npm install`, run the automated tests with `npm test`, and start the backend with `npm run dev`. The API listens on port `5000` by default.

New accounts always receive the `user` role. Grant `admin` only through a trusted administrative process in the database; registration ignores any submitted role.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create an account with a bcrypt-hashed password |
| POST | `/api/auth/login` | Verify credentials and set the HttpOnly `auth_token` cookie |
| POST | `/api/auth/logout` | Clear the auth cookie |
| GET | `/api/auth/me` | Return the authenticated user's details |
| GET | `/api/profile` | Example authenticated route |
| GET | `/api/admin` | Example admin-only route |
| GET | `/api/students` | List students (authentication required) |
| GET | `/api/students/:id` | Get a student by ID |
| POST | `/api/students` | Add a student; accepts multipart fields and an optional `image` |
| PUT | `/api/students/:id` | Update a student; a new image is optional |
| DELETE | `/api/students/:id` | Delete a student |
| GET | `/api/ai/health` | Check that the AI routes are mounted |
| POST | `/api/ai/summarize` | Summarize text with Gemini; requires login |
| POST | `/api/ai/chat` | Send a chat message to Gemini; requires login |

Registration and login accept JSON with `name`, `email`, and `password` (registration), or `email` and `password` (login). Browser clients must send requests with credentials enabled. In production, serve over HTTPS so the auth cookie is marked `Secure`.

The student endpoints are protected by the same login cookie. Student records (name, email, age, role, and optional profile image) are stored in the in-memory array required by the CRUD exercise, so they reset when the backend restarts. Profile images accept JPEG, PNG, or WebP up to 5 MB and are returned as data URLs. Registration account details are stored in MongoDB.

Set `GEMINI_API_KEY` in `.env` using a key from Google AI Studio to enable summarization. The summarization route returns `503` until the key is configured.

The Cloudinary variables are optional and are not used by the current authentication or summarization routes.

## Daily Learning & Development Log

**Duration:** November 24 – December 4, 2026  
**Focus:** Full-Stack Web Development  
**Learning Approach:** Practical Learning | Hands-on Exercises | Technical Concepts

---

## Daily Development Activities

### Day 01 – November 24, 2026

#### HTML, CSS & JavaScript Fundamentals

- Studied HTML document structure, tags and elements.
- Practiced creating web page layouts using HTML.
- Developed a basic resume webpage.
- Applied CSS for styling, colours, spacing and alignment.
- Explored basic JavaScript functionality.

### Day 02 – November 25, 2026

#### React.js Fundamentals

- Learned React application structure.
- Understood JSX syntax and functional components.
- Practiced component creation and reusability.
- Studied Props and State.
- Understood communication between React components.

### Day 03 – November 26, 2026

#### React Context API & State Management

- Studied the React Context API.
- Practiced implementing the `useContext` hook.
- Learned Context Provider and Consumer concepts.
- Understood global state management.
- Explored prop drilling and its limitations.

### Day 04 – November 27, 2026

#### React Router & Navigation

- Learned client-side routing.
- Practiced BrowserRouter, Routes and Route.
- Implemented navigation using Link.
- Studied nested routing and Outlet.
- Understood protected routes and HTTP status codes.

### Day 05 – November 28, 2026

#### Website Hosting & Deployment

- Studied domain names and web hosting.
- Explored website deployment processes.
- Learned GitHub repository hosting.
- Studied website monetization concepts.
- Understood website maintenance and continuous availability.

### Day 06 – November 30, 2026

#### Node.js & Express.js Backend Development

- Studied Node.js fundamentals.
- Created an Express.js server.
- Learned REST API architecture.
- Practiced GET, POST, PUT and DELETE methods.
- Implemented JSON request handling using `express.json()`.
- Configured environment variables using dotenv.
- Studied CORS and Helmet middleware.
- Tested API endpoints using Postman.

### Day 07 – December 01, 2026

#### MongoDB & Database Integration

- Studied MongoDB database architecture.
- Connected MongoDB Compass with the local database.
- Learned databases, collections and documents.
- Practiced CRUD operations.
- Understood MongoDB connection strings.
- Integrated frontend and backend APIs.
- Practiced creating, retrieving and deleting user records.

### Day 08 – December 02, 2026

#### Authentication & Authorization

- Studied authentication and authorization concepts.
- Implemented password hashing concepts using bcrypt.
- Learned password comparison and salt rounds.
- Explored JWT-based authentication.
- Understood JWT Header, Payload and Signature.
- Compared cookies and localStorage.
- Studied HttpOnly cookie security.

### Day 09 – December 03, 2026

#### JWT Authentication & Access Control

- Studied user registration and login workflows.
- Learned JWT token generation and verification.
- Explored protected routes.
- Understood authentication middleware.
- Studied role-based access control (RBAC).
- Learned secure logout implementation.
- Revised secure password storage practices.

### Day 10 – December 04, 2026

#### Backend Architecture & File Upload Concepts

- Revised the complete authentication workflow.
- Studied MVC architecture and folder organization.
- Understood Models, Controllers and Routes.
- Learned middleware implementation.
- Explored Multer for file upload handling.
- Studied Cloudinary for cloud-based image storage.
- Understood frontend and backend integration.
- Practiced API testing using Postman.

---

## Technologies & Tools

| Category | Technologies |
| --- | --- |
| Frontend | HTML5, CSS3, JavaScript, React.js |
| React Concepts | JSX, Props, State, Context API, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, MongoDB Compass, Mongoose |
| Authentication | bcrypt, JWT, Cookies |
| API Testing | Postman |
| File Upload | Multer, Cloudinary |
| Development Tools | VS Code, Git, GitHub |
| Deployment | Web Hosting, Domain Management |

---

## Learning Outcomes

- Developed an understanding of frontend development using React.js.
- Learned backend application development using Node.js and Express.js.
- Gained practical knowledge of REST API development.
- Understood database integration using MongoDB.
- Learned user authentication and authorization mechanisms.
- Explored secure password handling and JWT authentication.
- Understood file upload and cloud storage concepts.
- Improved understanding of full-stack application architecture.

---

**Learning Focus:** Continuous improvement through practical exercises, technical implementation and hands-on full-stack development.

**Status:** Ongoing Learning & Development 🚀
