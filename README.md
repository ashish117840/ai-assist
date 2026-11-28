# AskAnything AI

A responsive MERN AI chat assistant with persistent conversation history and real Google Gemini responses. The frontend is React + Vite + Tailwind CSS; the API is Express + MongoDB/Mongoose.

## Requirements

- Node.js 22 or newer and npm
- MongoDB Atlas database (or a local MongoDB instance)
- Google Gemini API key

## Run locally

1. Install all workspace dependencies from the project root: `npm install`.
2. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`, `GEMINI_API_KEY`, and, if desired, `GEMINI_MODEL`.
3. Keep `CLIENT_ORIGIN=http://localhost:5173` for local development. The client API default is `http://localhost:5000/api`; override it in `client/.env` with `VITE_API_URL` if needed.
4. Start both applications with `npm run dev` from the project root.
5. Open `http://localhost:5173`.

The API listens on port 5000 by default. `GEMINI_MODEL` defaults to `gemini-3.5-flash-lite`; model selection is server-side and the API key is never sent to the browser. `GET /api/health` is available for service health checks.

## Available scripts

- `npm run dev` — run the Vite client and Express API concurrently.
- `npm run build` — create the production client bundle in `client/dist`.
- `npm start` — start the API in production mode.

## Deploy backend to Render and frontend to Vercel

The repository includes a Render Blueprint at `render.yaml` and Vercel SPA routing at `client/vercel.json`.

### 1. Deploy the API on Render

1. Push the repository to GitHub, then in Render choose **New → Blueprint** and select this repository. Render reads `render.yaml` from the repository root.
2. Set the prompted values for `MONGODB_URI`, `GEMINI_API_KEY`, and `CLIENT_ORIGIN`. Use a valid MongoDB Atlas connection string and Gemini API key. For the initial `CLIENT_ORIGIN` value, use `http://localhost:5173`; replace it after Vercel creates the production domain.
	The origin may include a trailing slash; the API normalizes it.
3. Keep `GEMINI_MODEL` as `gemini-3.5-flash-lite`, or select another currently supported model. Render uses the root npm workspace install and `npm start` to launch the API.
4. After the deploy succeeds, copy the Render service origin, such as `https://your-api-name.onrender.com`. Confirm `https://your-api-name.onrender.com/api/health` returns `{"status":"ok"}`.

### 2. Deploy the client on Vercel

1. Import the same GitHub repository in Vercel.
2. Set **Root Directory** to `client`. Use the Vite defaults: build command `npm run build` and output directory `dist`.
3. Add the environment variable `VITE_API_URL` with the Render API origin plus `/api`, for example `https://your-api-name.onrender.com/api`. Do not add the Gemini key to Vercel.
4. Deploy and copy the production Vercel origin, for example `https://your-app.vercel.app`.

### 3. Connect the services

In Render, set `CLIENT_ORIGIN` to the exact Vercel production origin (no trailing slash), then redeploy the API. Multiple allowed origins can be comma-separated. If you use a custom Vercel domain, allow that origin too. In MongoDB Atlas, verify the database user credentials and Network Access rules permit the Render service to connect. The free Render web service may spin down after inactivity, so its first request can take longer.

Keep `MONGODB_URI` and `GEMINI_API_KEY` only in Render's environment settings. Never commit `.env` files or expose secrets through `VITE_` variables. Redeploy Vercel after changing `VITE_API_URL`; redeploy Render after changing server environment variables.

## Notes

- Conversations and messages are stored in MongoDB with timestamps; chat history can be loaded, cleared, or deleted.
- Express applies Helmet, CORS allow-listing, JSON size limits, and API rate limiting.
- The Gemini key and database URI belong only in the server environment.
