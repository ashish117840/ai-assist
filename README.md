# AskAnything AI

A full-stack AI chat assistant for learning, coding, and everyday questions. AskAnything AI combines a responsive React chat interface with an Express API, MongoDB conversation history, and real responses from Google's Gemini API.

**Live app:** https://ai-assist-five.vercel.app/
**API health:** https://ai-assist-x1yw.onrender.com/api/health

> The Render free web service can sleep while idle. Its first request after inactivity may take a little longer to respond.

## Features

- Real AI responses generated with Google's official `@google/genai` SDK.
- Persistent conversations and messages stored in MongoDB via Mongoose.
- Automatically titled chats, chat history search, conversation loading, clearing, and deletion.
- Responsive desktop and mobile layouts with light and dark themes.
- Suggested starter prompts and Markdown-formatted assistant answers.
- Typing indicator, retryable request errors, copy response action, and automatic scroll-to-latest.
- Keyboard-friendly composer: press Enter to send and Shift + Enter for a newline.
- API input length validation, JSON body limits, Helmet security headers, CORS allow-listing, and rate limiting.

## Technology

| Area | Technologies |
| --- | --- |
| Frontend | React 19, Vite, JavaScript, Tailwind CSS 4, Axios, React Router, Lucide React, React Markdown |
| Backend | Node.js, Express 5, Mongoose, MongoDB Atlas |
| AI | Google Gemini API, official `@google/genai` SDK |
| Hosting | Vercel (frontend), Render (API), MongoDB Atlas (database) |

## Project structure

```text
.
├── client/
│   ├── src/
│   │   ├── components/       # Chat UI components
│   │   ├── context/           # Shared chat state
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── vercel.json            # Vercel SPA rewrite
│   └── package.json
├── server/
│   ├── src/
│   │   ├── models/            # Mongoose schemas
│   │   ├── routes/            # Conversation and AI routes
│   │   └── index.js           # Express application and startup
│   ├── .env.example
│   └── package.json
├── render.yaml                # Render Blueprint for the API
├── package.json               # npm workspaces and root scripts
└── README.md
```

## Requirements

- Node.js 22 or newer and npm.
- A MongoDB Atlas cluster (or another MongoDB deployment).
- A Gemini API key from Google AI Studio.

## Run locally

1. Clone the repository and open its root directory.
2. Install dependencies from the repository root:

   ```bash
   npm install
   ```

3. Copy `server/.env.example` to `server/.env` and set your server values:

   ```dotenv
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>?retryWrites=true&w=majority
   GEMINI_API_KEY=your_gemini_api_key
   GEMINI_MODEL=gemini-3.5-flash-lite
   CLIENT_ORIGIN=http://localhost:5173
   ```

   Use your own MongoDB database username/password and Gemini key. If the password contains reserved URL characters, percent-encode them in the MongoDB URI. Never commit `server/.env`.

4. (Optional) Create `client/.env` if the API is not at its default local address:

   ```dotenv
   VITE_API_URL=http://localhost:5000/api
   ```

5. Start the frontend and backend together from the repository root:

   ```bash
   npm run dev
   ```

6. Open http://localhost:5173 in your browser.

The API listens on port `5000` by default. It requires both `MONGODB_URI` and `GEMINI_API_KEY` at startup. The model defaults to `gemini-3.5-flash-lite`; set `GEMINI_MODEL` on the server to use another supported Gemini model.

## Scripts

Run these from the repository root:

| Command | Description |
| --- | --- |
| `npm install` | Install all npm workspace dependencies. |
| `npm run dev` | Start the API and Vite development server concurrently. |
| `npm run build` | Create the optimized frontend bundle in `client/dist`. |
| `npm run build --workspace=askanything-ai-server` | Syntax-check backend entry points (used by Render). |
| `npm start` | Start the Express API. |

## API reference

All endpoints are prefixed with `/api`. JSON request and response bodies use `Content-Type: application/json` where applicable.

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Health check; responds with `{"status":"ok"}` when the API process is available. |
| `GET` | `/api/conversations` | List conversations, newest updated first. |
| `POST` | `/api/conversations` | Create an empty conversation. |
| `GET` | `/api/conversations/:id` | Retrieve a conversation and its messages. |
| `DELETE` | `/api/conversations/:id` | Permanently delete a conversation. |
| `DELETE` | `/api/conversations/:id/messages` | Clear messages and reset the title. |
| `POST` | `/api/chat/:id/messages` | Save a user message, request a Gemini response, and save the assistant reply. |

Example chat request:

```json
{
  "content": "Explain JavaScript closures with a simple example"
}
```

Messages must contain between 1 and 30,000 characters. Errors return a JSON body with an `error` field. Conversation IDs are MongoDB document IDs.

## Deploy: Render API + Vercel frontend

The repository contains a Render Blueprint in `render.yaml` and the Vercel single-page-app rewrite in `client/vercel.json`.

### Deploy the API to Render

1. Push the repository to GitHub and connect that repository to Render.
2. In Render, choose **New → Blueprint**, select the repo and the `main` branch, and use the root `render.yaml` Blueprint.
3. Set the prompted secret/environment values:
   - `MONGODB_URI`: your production MongoDB connection string.
   - `GEMINI_API_KEY`: your Gemini API key.
   - `CLIENT_ORIGIN`: your exact Vercel site origin, e.g. `https://your-project.vercel.app` (no path). The API normalizes a trailing slash and accepts comma-separated origins.
4. Keep `NODE_ENV` as `production` and set `GEMINI_MODEL` to a supported model, such as `gemini-3.5-flash-lite`.
5. The Blueprint uses `npm install && npm run build --workspace=askanything-ai-server` for its build and `npm start` to launch the API. Render's health check is `/api/health`.
6. After deployment, test `https://<your-render-service>.onrender.com/api/health`. Expected response: `{"status":"ok"}`.

If configuring an existing Render web service manually, set the repository root as the service root, the build command to `npm install && npm run build --workspace=askanything-ai-server`, and the start command to `npm start`.

### Deploy the frontend to Vercel

1. Import the GitHub repository into Vercel.
2. Set **Root Directory** to `client`; use the Vite framework preset, build command `npm run build`, and output directory `dist`.
3. Set the Vercel environment variable `VITE_API_URL` to the Render API origin with `/api` appended, for example `https://your-render-service.onrender.com/api`.
4. Deploy the site. `client/vercel.json` rewrites SPA paths to the Vite entry page.

Vite embeds `VITE_API_URL` into the frontend at build time. Redeploy Vercel after changing it. Never set `GEMINI_API_KEY` or `MONGODB_URI` in Vercel.

### Connect and verify

- In Render, set `CLIENT_ORIGIN` to your Vercel production domain (and any custom frontend domains), then redeploy the API.
- In MongoDB Atlas, verify the database user/password and Network Access rules permit the Render service to connect.
- Test the Render health endpoint, then open the Vercel app and send a prompt. Check the browser network panel and Render logs if the chat request fails.

## Environment variables

| Variable | Required | Where | Description |
| --- | --- | --- | --- |
| `PORT` | No | Render/local API | HTTP port; defaults to `5000`. Render provides its own port at runtime. |
| `NODE_ENV` | No | API | Set to `production` on Render. |
| `MONGODB_URI` | Yes | API only | MongoDB connection string. |
| `GEMINI_API_KEY` | Yes | API only | Server-side Gemini credential. Never expose it to Vite. |
| `GEMINI_MODEL` | No | API only | Model ID; defaults to `gemini-3.5-flash-lite`. |
| `CLIENT_ORIGIN` | No | API only | Comma-separated allowed browser origins; defaults to `http://localhost:5173`. |
| `VITE_API_URL` | Production | Vercel/client | Public API base URL ending in `/api`. Local development defaults to `http://localhost:5000/api`. |

## Security and limitations

- Keep API keys and database credentials on the server. Do not commit `.env` files or put secrets in `VITE_` variables.
- Rotate any credential that has been accidentally shared or committed.
- The current app has **no user authentication or per-user conversation isolation**. Do not use it to store private or sensitive conversations; add authentication and authorization before opening it to multiple users.
- The rate limit is a basic per-IP safeguard, not a substitute for authentication or production abuse controls.
- AI output can be inaccurate; verify important information.

## Troubleshooting

- **Render build says the server workspace has no `build` script:** confirm the deployed commit includes the latest `server/package.json` and `render.yaml`; the Render build command should use `npm run build --workspace=askanything-ai-server`.
- **API exits with missing environment variables:** add `MONGODB_URI` and `GEMINI_API_KEY` in Render's environment settings and redeploy.
- **MongoDB connection fails:** verify the URI, database user password, URL encoding of reserved password characters, cluster status, and Atlas Network Access configuration.
- **Browser reports a CORS error:** set Render `CLIENT_ORIGIN` to the Vercel site's exact origin, including `https://` and hostname but excluding a route path; redeploy the API.
- **Frontend calls localhost after deployment:** set Vercel `VITE_API_URL` to the Render API URL ending with `/api`, then trigger a fresh Vercel build/deployment.
- **First API request is slow:** a free Render service may be waking from idle. Retry after the service starts.

## License

No license has been specified yet. Add a `LICENSE` file before redistributing this project under an open-source license.
