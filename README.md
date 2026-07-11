# KOTO

Premium waitlist landing page for KOTO — Learn Japanese. One Scroll at a Time.

## Stack

- React + TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- Lucide icons
- Supabase (waitlist emails)

## Local development

```bash
npm install
cp .env.example .env
npm run dev
```

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the SQL in `supabase/schema.sql`
3. Go to **Project Settings → API** and copy:
   - Project URL → `VITE_SUPABASE_URL`
   - `anon` `public` key → `VITE_SUPABASE_ANON_KEY`
4. Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

5. Restart the dev server

Emails are stored in the `waitlist_emails` table. View them in **Supabase → Table Editor**.

## Production build

```bash
npm run build
npm start
```

## Deploy on Railway

1. Push this repo to GitHub
2. Create a new Railway project from the repo
3. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Railway will build with `npm run build` and start with `npm start`
