# Internship Backend

Express API with MongoDB-backed student records, Cloudinary avatar uploads, and
a rate-limited Gemini text-generation endpoint.

## Run locally

Start MongoDB locally, then configure the environment:

```sh
npm install
Copy-Item .env.example .env
npm start
```

The backend loads `.env` from the parent project folder first, then this
folder. Never commit `.env`.

## API

- `GET /health` checks that the API is ready.
- `GET /api/students` lists students.
- `POST /api/students` creates a student. Send JSON with `name` and `email`.
- `POST /api/students/:id/avatar` uploads a JPEG, PNG, or WebP image using the
  multipart field `avatar` (maximum 5 MB).
- `POST /api/ai/generate` generates text. Send JSON with a `prompt` of up to
  4000 characters. Requests are limited to 10 per minute per client.

## Docker Compose

From the parent project folder, run
`docker compose -f "day 11/docker.compose.yml" up --build`. It starts the API
and MongoDB. Cloudinary and Gemini endpoints require their credentials in the
parent `.env` file.

## Tests

Run `npm test`.
