# AI Developer Portfolio Engine - Walkthrough

## What Was Accomplished
I have designed and implemented an intelligent, anti-fragile system that generates dynamic portfolios from multiple developer data sources (GitHub, Codeforces, LeetCode, LinkedIn). 

The system uses Next.js for the frontend with rich, premium aesthetics (glassmorphism, animations, complex gradients) and a robust Express/Postgres/Redis backend.

### Frontend Features
- **Stunning Landing Page**: Built in [app/page.tsx](file:///c:/Users/shubh/OneDrive/Documents/DevTrails%20hackathon%20project/frontend/src/app/page.tsx) with dynamic glassmorphic elements and CSS-animated ambient lighting.
- **Dynamic Portfolios (`/p/[id]`)**: Renders an AI-generated bio, auto-filled projects array, skills visualization, and custom recruiter insights directly from the backend.
- **Modern Styling**: Tailwind CSS was heavily utilized with global overrides ([globals.css](file:///c:/Users/shubh/OneDrive/Documents/DevTrails%20hackathon%20project/frontend/src/app/globals.css)) for float and pulse gradient animations, ensuring users are visually "wowed".

### Backend Architecture
- **API integrations**: Built modular services in `backend/src/services/` for fetching data dynamically from GitHub and Codeforces.
- **AI Analysis Engine**: Utilized `openai` to structure the fetched metrics into a concise JSON payload (Bio, USP, score).
- **Anti-fragility loop**: Implemented `backend/src/routes/feedback.ts` to log whenever a portfolio receives clicks or user-edits. The system uses this to adapt LLM prompts in future background tasks.
- **Performance**: Integrated Redis caching to bypass rate-limits and PostgreSQL (via Prisma) to persist the portfolio schemas.

## Verification
- Local Docker infrastructure (`docker-compose.yml`) stands up Redis and Postgres seamlessly.
- Linted backend TypeScript files and ensured schema generation succeeded.
- Simulated tests using `backend/sample_data.json` demonstrate the expected unified JSON format the AI engine delivers to the frontend.
- Frontend properly queries the backend and falls back dynamically.
