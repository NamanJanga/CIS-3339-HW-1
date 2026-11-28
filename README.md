# CIS 3339 Homework 1: Student Management System (Vue 3 + Express + MongoDB)

A full-stack application for managing **students**, **courses** and **enrollments**.

- **Frontend:** Vue 3 (Composition API, `<script setup>`), Vue Router, Pinia, built with Vite
- **Backend:** Node.js, Express 5, Mongoose
- **Database:** MongoDB Community Edition (local)

## Required software

- [Node.js](https://nodejs.org/) 20 or newer, and npm
- [MongoDB Community Edition](https://www.mongodb.com/try/download/community) running locally on the default port `27017`
- A modern web browser

## Environment variables

The real `.env` file is committed at the repository root and needs no changes for local use:

| Variable      | Value used                                          | Purpose                    |
| ------------- | --------------------------------------------------- | -------------------------- |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/cis3339_homework1`       | Local MongoDB connection   |
| `PORT`        | `3000`                                              | Port the Express server uses |

There are no passwords or other secrets. The database and its collections/indexes are created automatically on first start, so no setup, seed or migration command is required.

## Start MongoDB Community Edition

Use the command that matches your platform (skip it if MongoDB already runs as a service):

```bash
# macOS (Homebrew)
brew services start mongodb-community

# Linux (systemd)
sudo systemctl start mongod

# Windows: MongoDB is installed as a service and normally starts automatically.
# Otherwise run:  net start MongoDB

# Or run it manually in any OS
mongod --dbpath <an-empty-folder>
```

## Install, build and run (production)

From the repository root:

```bash
npm install        # installs root, backend/ and frontend/ dependencies
npm run build      # builds the Vue app into frontend/dist
npm start          # starts Express on port 3000 and serves the build
```

Then open **http://localhost:3000**.

Express serves `frontend/dist` and falls back to `index.html` for non-API routes, so refreshing `/students`, `/courses` or `/enrollments` works.

## Development mode (optional)

Run these in two terminals for hot reloading:

```bash
npm run dev:backend    # Express API on http://localhost:3000
npm run dev:frontend   # Vite dev server on http://localhost:5173 (proxies /api to port 3000)
```

## Features

- **Students:** add (name, student ID, phone, ZIP), search by name or ID, list, delete
- **Courses:** add (course ID, name), list, delete
- **Enrollments:** pick a student and a course from backend data, enroll, and list a course's roster
- **Integrity:** unique student IDs, course IDs and (student, course) pairs; enrollments reference only existing records; deleting a student or course also removes its enrollments
- **UI:** shared layout and navigation, responsive, labelled form controls, loading / success / error / empty states

## Project structure

```
.env                     committed local configuration
package.json             root scripts: build, start, dev:*
backend/
  server.js              loads .env, connects to MongoDB, initialises collections/indexes, starts Express
  app.js                 Express app, API routes, static serving + SPA fallback
  models/                Student, Course, Enrollment (Mongoose schemas and unique indexes)
  routes/                students, courses, enrollments
  middleware/errors.js   JSON error handling (400 / 404 / 409 / 503 / 500)
frontend/
  src/api/               fetch wrapper
  src/stores/            Pinia stores (students, courses, enrollments, notifications)
  src/components/        reusable components (forms, tables, nav, field, banner)
  src/views/             Students, Courses, Enrollments, NotFound
  src/router/            Vue Router (history mode)
```

## REST API

| Method | Path                         | Description                                       |
| ------ | ---------------------------- | ------------------------------------------------- |
| GET    | `/api/students?name=`        | List students, optionally filtered by name or ID  |
| POST   | `/api/students`              | Add a student `{ name, studentId, phone, zip }`   |
| DELETE | `/api/students/:id`          | Delete a student and their enrollments            |
| GET    | `/api/courses`               | List courses                                      |
| POST   | `/api/courses`               | Add a course `{ courseId, name }`                 |
| GET    | `/api/courses/:id/students`  | Students enrolled in a course                     |
| DELETE | `/api/courses/:id`           | Delete a course and its enrollments               |
| POST   | `/api/enrollments`           | Enroll `{ student, course }` (document ids)       |

Errors are JSON `{ "error": "message", "details": { field: message } }` with status 400 (validation), 404 (not found), 409 (duplicate) or 500/503.

## Troubleshooting

- **"Could not connect to MongoDB"**: start MongoDB (see above) and confirm `MONGODB_URI` in `.env`.
- **Blank page or "frontend has not been built"**: run `npm run build`, then `npm start`.
