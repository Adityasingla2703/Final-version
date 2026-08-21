# AdPilot — Final Integrated Full Stack

This is the final integration package for the AdPilot hackathon project.

## What is fixed

- Existing React/Vite UI and routes are preserved.
- Campaign generation calls `POST /api/campaigns/generate` through the Vite `/api` proxy.
- AI Coach calls `POST /api/coach/ask`.
- Gemini is the **primary** AI provider for the Coach; the hard-coded `localCoachAnswer()` is used only when Gemini is unavailable, times out, has an invalid key/model response, or returns an invalid response.
- Campaign generation also has a safe backend fallback so the application does not become unusable when Gemini is unavailable.
- Gemini requests are bounded by a 30-second backend timeout.
- Frontend campaign and Coach requests have a 35-second network timeout so the UI cannot wait forever on a broken request.
- The campaign analysis progress animation is independent of the network request, preventing the previous finalization/navigation deadlock.
- Vite proxies `/api` to `http://localhost:5000`.
- AI Coach message rendering no longer injects AI text with `dangerouslySetInnerHTML`; this removes an unnecessary XSS risk while keeping the same visual formatting.
- AI Coach normal text uses a readable slate color instead of the previous near-white color.
- No Gemini API key is included in this ZIP.

## Gemini model

The default model is `gemini-3.7-flash`. You can override it with `GEMINI_MODEL` in `.env`.

## Setup

### 1. Backend

Open PowerShell in `backend`:

```powershell
npm.cmd install
```

Create `backend/.env` from `backend/.env.example` and set your own key:

```env
GEMINI_API_KEY=YOUR_NEW_KEY
GEMINI_MODEL=gemini-3.7-flash
GEMINI_TIMEOUT_MS=30000
PORT=5000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Then:

```powershell
npm.cmd start
```

Expected:

```text
AdPilot AI Backend Server running on port 5000
Frontend URL: http://localhost:5173
```

### 2. Frontend

Open a second PowerShell in `frontend`:

```powershell
npm.cmd install
npm.cmd run dev
```

Open:

```text
http://localhost:5173
```

If port 5173 is already occupied, stop the old Vite process before starting this frontend so it stays aligned with the backend CORS configuration.

## AI Coach behavior

Normal path:

```text
React ChatPanel
  -> /api/coach/ask
  -> Express coach controller
  -> Gemini 3.7 Flash
  -> JSON response
  -> ChatPanel
```

Failure path:

```text
Gemini unavailable/error/timeout/invalid response
  -> localCoachAnswer()
  -> ChatPanel
```

The fallback is intentionally silent in the user interface.

## Campaign generation behavior

```text
Create Campaign
  -> /api/campaigns/generate
  -> Express controller
  -> Gemini 3.7 Flash
  -> validated campaign JSON
  -> React campaign mapper
  -> Dashboard
```

If Gemini is unavailable or returns invalid campaign JSON, the backend uses the existing deterministic campaign fallback instead of leaving the frontend stuck.
