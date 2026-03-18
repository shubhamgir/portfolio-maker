# AI Developer Portfolio Engine

## Goal Description
Build an intelligent, evolving system that generates dynamic, AI-powered portfolio websites for software engineers based on their technical profiles (GitHub, LeetCode, Codeforces, LinkedIn, Resume) using Next.js (App Router), Node.js/Express, PostgreSQL, Redis, and OpenAI API.

## User Review Required
> [!IMPORTANT]
> To fully implement the AI Analysis Engine and live API fetching, we will need:
> 1. OpenAI API Key (for LLM generation)
> 2. GitHub Personal Access Token (to avoid aggressive rate limiting)
> 3. Optionally, PostgreSQL and Redis connection URIs (or we can use local Docker containers or SQLite/memory cache as fallbacks for development).
> Please confirm if I should proceed with building the scaffolding and using mock data/local services, or if you will provide these credentials later.

## Proposed Changes

### Overall Architecture
The project will be split into a frontend and a backend repository (or monorepo within this directory).
- `frontend/`: Next.js App Router, Tailwind CSS, Shadcn UI (or custom CSS for premium design).
- `backend/`: Node.js, Express, Prisma ORM, PostgreSQL, Redis.

### Database Design (Prisma)
- **User**: Stores basic info, linked accounts (GitHub, LeetCode, etc.).
- **Portfolio**: Stores the generated AI JSON (Bio, Projects, Skills, AI Insights).
- **Feedback**: Tracks user edits to the AI-generated content to improve prompts.

### Backend Endpoints
- `POST /api/generate`: Accepts user profiles, triggers data fetchers, runs AI analysis, caches result in Redis, saves to DB.
- `GET /api/portfolio/:id`: Retrieves a cached or DB-stored portfolio.
- `POST /api/feedback`: Records when a user modifies their AI-generated portfolio (Anti-fragile loop).

### Frontend Pages
- `app/page.tsx`: Landing page with a stunning, modern form to collect URLs.
- `app/p/[id]/page.tsx`: Dynamic Portfolio page.

## Verification Plan
### Automated Tests
- Unit tests for the Data Fetching layer (mocking GitHub / Codeforces API responses).
- Unit tests for the Prompt building logic.

### Manual Verification
1. Start local PostgreSQL and Redis servers (or use mock interfaces if unavailable).
2. Run backend (`npm run dev` in `/backend`).
3. Run frontend (`npm run dev` in `/frontend`).
4. Enter test data (e.g., a dummy GitHub username) into the frontend.
5. Verify that the backend successfully fetches data (or uses mock data), calls the OpenAI API (or a mock), and returns a complete, structured JSON portfolio.
6. Verify the frontend beautifully renders the returned portfolio data.
