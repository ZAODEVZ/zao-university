# Track 3: Supabase

Supabase gives your brand a database: a place to keep things like a sign-up list or your releases.

Finish [Track 2](02-vercel.md) first.

## Todos

- [ ] Sign up at [supabase.com](https://supabase.com/dashboard) with **Continue with GitHub**.
- [ ] Create a **New project**. Pick the region closest to your fans, and save the database password in a password manager (not in the repo).
- [ ] Open **Table Editor**, then **New table**. Name it `signups` and add two columns:
  - `email` (type `text`)
  - `created_at` (type `timestamptz`, default `now()`)
- [ ] Keep **Row Level Security** turned on for the table (it's on by default). Then add one policy: **Insert**, for the `anon` role, with check `true`. This lets your site add sign-ups but not read them.
- [ ] Go to **Project Settings**, then **API**, and copy two values: the **Project URL** and the **anon public** key. Only these two go anywhere near your site. The `service_role` key never leaves Supabase.
- [ ] In Vercel, open your project, then **Settings**, then **Environment Variables**, and add:
  - `SUPABASE_URL` = your Project URL
  - `SUPABASE_ANON_KEY` = your anon public key
- [ ] Add one test row by hand in the Table Editor, then delete it.

## Check

- The `signups` table exists with Row Level Security on and one Insert policy.
- Both values are saved in Vercel, and **neither** is written in any file on GitHub.

## Words you'll see

- **Table:** like a sheet in a spreadsheet, with columns and rows.
- **Row Level Security (RLS):** rules for who can read or write each row. Always on.
- **anon key:** the public key a website may use. Safe in a browser only because RLS limits what it can do.
- **service_role key:** the master key. Server-only, never in a site or a repo.
