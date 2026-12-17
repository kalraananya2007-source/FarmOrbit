# FarmOrbit — Final Project Evaluation Build

FarmOrbit is a React + Vite frontend with an Express + MongoDB backend.

## Included syllabus concepts

- React components, props, state and hooks
- React Router navigation, nested routes, protected routes and a 404 page
- Context API for authentication and language state
- Controlled forms and basic validation
- REST API integration using `fetch`, with loading/error states in the crop workflow
- Crop CRUD operations, search and filtering
- Lazy loading with `React.lazy()` and `Suspense`
- Jest and React Testing Library tests for protected routing
- Vite production build and environment-based API configuration

The project intentionally stays with the technologies already used in the repository and the FEE-II syllabus. It does not add Next.js, TypeScript, Redux Toolkit migration, or other out-of-syllabus frameworks.

## Requirements

- Node.js 20.19+ (Node.js 22 LTS recommended)
- npm
- MongoDB running locally, or a MongoDB connection string you control

## 1. Frontend setup

Open a terminal in the project root:

```bash
npm install
```

Create a root `.env` file by copying `.env.example`, then keep the default local API URL:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Vite prints the local URL (normally `http://localhost:5173`).

## 2. Backend setup

Open a second terminal:

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and set your own values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/farmorbit
JWT_SECRET=replace_with_a_long_random_secret
```

Start MongoDB, then start the backend:

```bash
npm run dev
```

The backend health check is available at `http://localhost:5000/api/health`.

For deployment, set `MONGO_URI` and `JWT_SECRET` in the hosting provider's environment-variable settings. Never commit `.env` files or share database credentials.

## 3. Test and production build

From the project root:

```bash
npm test
npm run build
```

`npm test` runs the Jest + React Testing Library protected-route tests. `npm run build` creates the production frontend in `dist/`.

## 4. Authentication and protected routes

- Home, Login and Register are public routes.
- Dashboard, profile, weather, farms and crop pages are protected.
- If a visitor is not logged in, the app sends them to Login.
- After login, the app returns them to the page they originally requested.
- On refresh, the saved token is checked by `/api/auth/me`. An invalid or expired token is cleared.
- Crop API requests require a valid JWT. A user can only read, update or delete their own crop records.

## 5. Important testing note

The frontend and backend are separate processes. For login, registration and crop CRUD to work, both must be running and MongoDB must be reachable. Use a new test account, then test registration, logout, direct protected-route access, login, add crop, search/filter, edit and delete.

The repository does not include a live database or real credentials. You must configure your own `backend/.env` before testing backend-dependent features.
