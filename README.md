# Nonprofit Policy Assistant (frontend)

The web app for a RAG assistant that answers questions about a small nonprofit's policies, with a citation for every answer. Ask a question, open the source passage behind each citation, or upload your own PDF, text or Markdown file.

> General information from policy documents. Not legal or HR advice. An independent portfolio project.

- **Backend:** [policy-assistant](https://github.com/MubarakAfolabi/policy-assistant) (Express, Postgres + pgvector)
- **Live demo:** https://policy-assistant-frontend-roan.vercel.app/

## Features

- Cited answers with expandable sources, plus clear messages for "not sure", "couldn't verify" and "can't help with that".
- Library sidebar listing the documents the assistant uses.
- Upload your own document (5 MB max, 5 per visitor). It is private to your browser session and deleted after 24 hours.
- Started chats hide the example cards and keep the question box at the bottom.

## Stack

Next.js · React 19 · TypeScript · Tailwind CSS v4 · zustand

## Run it

You need the backend running first (see its README).

```bash
cp .env.example .env.local     # NEXT_PUBLIC_API_URL=http://localhost:4000
npm install
npm run dev                    # http://localhost:3000
```

| Variable              | Purpose                                                                |
| --------------------- | ---------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | Base URL of the API. For production, set it to the deployed API's URL. |

Only this URL is read in the browser. No API keys belong in this repo; they live with the backend.

## Deploy

1. Push the repo to GitHub and import it in Vercel.
2. Add `NEXT_PUBLIC_API_URL` set to your API's URL.
3. Deploy, then put the Vercel URL in the API's `ALLOWED_ORIGIN` so the browser is allowed to call it.

Free API hosts sleep when idle, so the first question after a quiet period can take about a minute.

## Notes

- The visitor id is a random value kept in `localStorage` and sent as `X-Session-Id`. It separates one visitor's uploads from another's but is not a login.
- Uploaded text is sent to third-party AI services by the hosted backend, so the upload box warns not to use confidential files.

## Layout

```
app/            page and layout
component/      home, chat, library, layout
lib/            api client, session id, citation and time helpers
stores/         zustand stores for chat and documents
types/
```
