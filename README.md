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

## Deployment

Deploy the API and frontend as separate services or use a platform that supports both Node services. Provision MongoDB Atlas and set the API service environment variables from `server/.env.example`; use the deployed frontend URL as `CLIENT_ORIGIN` (comma-separated origins are supported). Set `NODE_ENV=production` and a supported `GEMINI_MODEL`. Never commit `.env` files or expose `GEMINI_API_KEY` as a `VITE_` variable. Build the client with `npm run build` and deploy `client/dist` as a static site; set its `VITE_API_URL` to the public API base URL ending in `/api` at build time. Configure the API host to run `npm start` and allow outbound access to MongoDB Atlas and the Gemini API.

## Notes

- Conversations and messages are stored in MongoDB with timestamps; chat history can be loaded, cleared, or deleted.
- Express applies Helmet, CORS allow-listing, JSON size limits, and API rate limiting.
- The Gemini key and database URI belong only in the server environment.
