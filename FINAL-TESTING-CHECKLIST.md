# FarmOrbit — Final Testing Checklist

Run these steps after extracting the ZIP.

## A. Install dependencies

Open a terminal in the `farmorbit-final-ui` folder:

```powershell
npm install
```

Open a second terminal:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

In `backend/.env`, keep the local MongoDB URL if MongoDB is installed locally. Set a private, long `JWT_SECRET`. Do not share or commit this file.

In the project root, create `.env`:

```powershell
Copy-Item .env.example .env
```

## B. Start the project

1. Make sure MongoDB is running.
2. In terminal 1, from `farmorbit-final-ui/backend`, run:

```powershell
npm run dev
```

3. In terminal 2, from the project root, run:

```powershell
npm run dev
```

Open the Vite URL shown in the terminal.

## C. Test the required workflows

- Register a new account.
- Log out, then try opening `/farmer` directly. It should redirect to Login.
- Log in and confirm it returns to the requested protected page.
- Refresh a protected page. A valid session should remain logged in.
- Log out and confirm protected pages are blocked again.
- Add a crop, then confirm it appears on the dashboard and My Crops page.
- Search and filter crops.
- Edit a crop and confirm the changes remain after refresh.
- Delete a crop and confirm it disappears.
- Register a second account and confirm it cannot see or modify the first account's crops.
- Visit an invalid URL and confirm the 404 page appears.

## D. Run the project checks

From the project root:

```powershell
npm test
npm run build
```

The Jest tests cover the ProtectedRoute loading, redirect and allowed-access cases.

## E. Deployment check

Deploy the frontend build (`dist/`) to Vercel or Netlify. Configure `VITE_API_URL` to the deployed backend URL. Configure `MONGO_URI` and `JWT_SECRET` in the backend host's environment settings. Test a direct refresh on `/farmer` after deployment.
