# Deployment Guide: AI Developer Portfolio Engine

## Frontend Deployment (Vercel)
1. Push your code to a GitHub repository.
2. Go to Vercel (https://vercel.com/) and import the `frontend` folder.
3. In Vercel Project Settings, override the `Build Command` if needed, but Next.js defaults will work.
4. Add Environment Variables:
   - `NEXT_PUBLIC_API_URL` -> URL of your deployed backend
5. Click **Deploy**.

## Backend Deployment (Railway or Render)
1. Connect your repository to Railway/Render and select the `backend` folder.
2. In Railway:
   - Add a PostgreSQL Database plugin.
   - Add a Redis Database plugin.
3. Configure Environment Variables:
   - `DATABASE_URL` -> connected from Railway Postgres
   - `REDIS_URL` -> connected from Railway Redis
   - `OPENAI_API_KEY` -> Your OpenAI key
   - `GITHUB_TOKEN` -> GitHub Personal Access token for API rate-limits
   - `PORT` -> (Set automatically by Railway/Render)
4. Update the **Build Command**:
   `npm install && npx prisma generate && npm run build`
5. Update the **Start Command**:
   `npx prisma migrate deploy && npm start`
6. Click **Deploy**.

## Local Testing
1. Ensure Docker is running.
2. Run `docker-compose up -d` in the root folder.
3. In `backend/`:
   `npm install`
   `npx prisma db push`
   `npm run dev`
4. In `frontend/`:
   `npm install`
   `npm run dev`
