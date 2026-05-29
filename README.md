# Skilzz — Frontend

Vue 3 single-page front-end for **Skilzz**, an online quiz and assessment platform.
It talks to the Laravel API in the `backend/` directory and provides role-based
workspaces for administrators, test authors, and candidates.

## Tech stack

- **Vue 3** (`<script setup>`) + **Vite**
- **Vuetify 3** for UI components and theming
- **Pinia** for state management
- **Vue Router** for routing and role-based guards
- **Axios** for API access (token auth via Sanctum)

## Roles

| Role | Capabilities |
| --- | --- |
| **Admin** | Manage users (create, edit, block/unblock, delete), view activity logs and global results |
| **Tester** | Create and manage quizzes, questions, and categories; assign quizzes; review results |
| **Customer** | Browse assigned quizzes, take them, and view personal results |

## Project structure

```
src/
  api/         Axios instance and interceptors
  components/  Reusable UI, grouped by domain (users, quizzes, questions, …)
  views/       Route-level pages, grouped by area (admin, auth, quiz, attempt)
  stores/      Pinia stores
  router/      Routes and navigation guards
  plugins/     Vuetify configuration (theme, icons)
  assets/      Global styles
```

Single-file components keep template, script, and styles split into
`Component.vue` / `Component.html` / `Component.css` within each component folder.

## Getting started

Requires Node `^20.19.0 || >=22.12.0`.

```sh
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# build for production
npm run build

# preview the production build
npm run preview
```

The API base URL is configured in `src/api/axios.js`; point it at your running
backend (defaults to the local Laravel server).
