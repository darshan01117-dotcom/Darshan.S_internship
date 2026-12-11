# Taskflow

A task-management workspace with student and AI tools, built with React, Vite,
and React Router. Tasks load from
[JSONPlaceholder](https://jsonplaceholder.typicode.com/todos); student and AI
requests use the internship backend.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` to create a production build and `npm run lint` to check the project.

## Environment

Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to the backend `/api`
URL. `VITE_TASKS_API_URL` controls the task data source and defaults to
JSONPlaceholder. The backend URL defaults to the deployed Render service.

## How it works

- `src/App.jsx` wraps the routes in `BrowserRouter`. The index route renders Home, and `/tasks` renders Tasks.
- `src/components/Layout.jsx` is the shared page shell. Its `NavLink` elements know which route is active, and `Outlet` displays the matching page inside the shell.
- `src/pages/Home.jsx` shows the dashboard welcome and links to the task list.
- `src/pages/Tasks.jsx` fetches todos in an async function called from `useEffect`. `useState` stores the tasks and loading/error state; `.map()` renders each task as a table row. The effect aborts its request when the page unmounts, and the refresh/retry buttons request the list again.
- `src/pages/Students.jsx` creates student records and uploads avatars through the backend.
- `src/pages/AiAssistant.jsx` sends prompts to the backend Gemini endpoint.
