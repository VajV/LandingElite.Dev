# ELITE.DEV Landing

Premium agency landing page with a lead form, Telegram notifications, and lead storage in Supabase.

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- GSAP
- Three.js / React Three Fiber
- Telegram Bot API
- Supabase REST API

## Running Locally

```bash
npm install
npm run dev
```

The site will open at:

```text
http://localhost:3000
```

## Environment Variables

Create a `.env.local` file in the project root and fill in the values:

```env
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

After changing `.env.local`, restart the dev server.

## Telegram

Lead submissions are sent via an API route:

```text
POST /api/leads
```

Required:

- `TELEGRAM_BOT_TOKEN` — bot token from BotFather
- `TELEGRAM_CHAT_ID` — user or group ID where submissions are delivered

## Supabase

Create the `leads` table via SQL Editor:

```sql
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact text not null,
  message text not null,
  service text,
  status text not null default 'new',
  source text not null default 'landing',
  created_at timestamptz not null default now()
);
```

If the table was already created without the `service` column, run:

```sql
alter table leads
add column if not exists service text;
```

## How Lead Submission Works

1. The user selects a service in the services section.
2. A modal window opens with a detailed description.
3. After selection, the service is populated in the form.
4. The form submits data to `/api/leads`.
5. The API saves the lead in Supabase.
6. The API sends a notification to Telegram.

## Anti-Spam

Server-side rate limiting is enabled:

```text
1 submission per IP every 30 seconds
```

Client-side also has a local resubmission block for 30 seconds.

## Deploying to Vercel

1. Push the project to GitHub.
2. Create a project on Vercel.
3. Add env variables in Vercel Project Settings.
4. Run the deployment.
5. Verify lead submission on the production domain.

## What to Replace Before Handing Off to a Client

- Real Instagram/VK/GitHub links in `Footer.tsx`
- Service texts in `ServicesGrid.tsx`
- Telegram bot token and chat id
- Supabase project URL and secret key
- Domain and SEO metadata
