# CampusBoard frontend

React + Vite frontend for the Student Management System. It provides account registration and login, cookie-backed session restoration/logout, and authenticated student create/read/update/delete with profile image uploads.

## Run locally

1. Start the backend by following [the backend setup](../backend/README.md).
2. From this directory, run `npm install` and `npm run dev`.
3. Open the Vite URL (normally `http://localhost:5173`).

The frontend sends Axios requests to `http://localhost:5000/api` by default and includes cookies. To use a different backend URL, set `VITE_API_URL` in a local `.env` file, for example `VITE_API_URL=http://localhost:5000/api`.
