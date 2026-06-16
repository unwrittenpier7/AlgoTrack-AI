# ALGOTRACK AI

ALGOTRACK AI is a full-stack analytics platform for LeetCode users. It combines JWT auth, Supabase persistence, live LeetCode GraphQL sync, weak-topic analysis, AI-backed study plans and recommendations, and curated practice insights in a responsive dashboard.

## Tech Stack

- Frontend: React, Vite, JavaScript, React Router DOM, Tailwind CSS, Axios, Recharts
- Backend: Node.js, Express.js, PostgreSQL (Supabase), JWT, bcryptjs, Axios
- AI: OpenRouter or OpenAI via the OpenAI SDK
- Deployment targets: Vercel for the client and Render for the server

## Project Structure

```text
ALGOTRACK-AI/
|-- client/
|   |-- src/
|   |   |-- components/
|   |   |-- context/
|   |   |-- pages/
|   |   |-- routes/
|   |   `-- services/
|   |-- .env.example
|   |-- postcss.config.js
|   `-- tailwind.config.js
|-- docs/
|   `-- API.md
|-- postman/
|   `-- ALGOTRACK_AI.postman_collection.json
|-- server/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- routes/
|   |-- services/
|   |-- sql/
|   `-- utils/
`-- README.md
```

## Features

- JWT authentication with registration, login, session restore, and protected routes
- Editable user profile with LeetCode username sync
- Live LeetCode GraphQL integration for solved counts, contest rating, ranking, and contest history
- Dashboard cards and charts for solve distribution, rating, ranking, and monthly activity
- Weak-topic analysis for Arrays, Strings, Linked Lists, Trees, Graphs, DP, Greedy, Backtracking, Heap, and Binary Search
- AI performance coach, OpenRouter-backed study plans, and AI explanations for recommendations
- Personalized problem recommendations based on weak topics, solved count, and rating
- Responsive UI with dark mode support

## Environment Variables

Server: [server/.env.example](/c:/Users/DELL/AlgoTrack-AI/server/.env.example)

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
DATABASE_URL=postgresql://postgres:password@db.supabase.co:5432/postgres
JWT_SECRET=super-secret-jwt-key
JWT_EXPIRES_IN=7d
OPENROUTER_API_KEY=
OPENROUTER_MODEL=openai/gpt-4o-mini
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
AI_PROVIDER=auto
```

Client: [client/.env.example](/c:/Users/DELL/AlgoTrack-AI/client/.env.example)

```env
VITE_API_URL=http://localhost:5000/api
```

## Database Setup

Run the schema from [server/sql/schema.sql](/c:/Users/DELL/AlgoTrack-AI/server/sql/schema.sql) against your Supabase PostgreSQL database.

Core tables:

- `users`
- `problem_stats`
- `contest_history`

## Local Setup

1. Install dependencies:
   `cd server && npm install`
   `cd client && npm install`
2. Copy env examples into `.env` files and fill in your database, JWT, and AI values.
3. Run the SQL schema in Supabase.
4. Start the backend:
   `cd server && npm run dev`
5. Start the frontend:
   `cd client && npm run dev`

## API Summary

Full endpoint documentation lives in [docs/API.md](/c:/Users/DELL/AlgoTrack-AI/docs/API.md).

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/profile`
- `PUT /api/profile`
- `GET /api/leetcode/:username`
- `GET /api/analysis/topics`
- `POST /api/ai/study-plan`
- `POST /api/ai/coach`
- `POST /api/ai/explain-problem`
- `GET /api/recommendations`

## Deployment Guide

### Frontend on Vercel

1. Import the `client` folder as a Vercel project.
2. Set `VITE_API_URL` to your Render API base URL plus `/api`.
3. Use the default build command `npm run build`.
4. Use `dist` as the output directory.

### Backend on Render

1. Create a new Web Service pointing to the `server` folder.
2. Build command: `npm install`
3. Start command: `npm start`
4. Add the environment variables from `server/.env.example`.
5. Set `CLIENT_URL` to your deployed Vercel frontend URL.

## Postman

Ready-to-import examples are available in [postman/ALGOTRACK_AI.postman_collection.json](/c:/Users/DELL/AlgoTrack-AI/postman/ALGOTRACK_AI.postman_collection.json).

## Notes

- AI provider selection is isolated behind `server/services/openRouterService.js`, so you can point the backend at OpenRouter or OpenAI without route rewrites.
- LeetCode sync is performed when the user updates their profile with a valid `leetcode_username`.
