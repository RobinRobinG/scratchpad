# Scratchpad

A private notes app. Sign up, write notes with Work or Personal labels, and group related notes on boards. Each account sees only its own notes and boards.

Built with React and Material-UI. Accounts and data are stored in [Supabase](https://supabase.com) (Postgres plus auth), and its free tier is plenty for this app.

## Set up Supabase (one time)

1. Create a project at [supabase.com/dashboard](https://supabase.com/dashboard).
2. Open **SQL Editor → New query**, paste in all of [`supabase/schema.sql`](supabase/schema.sql), and click **Run**. This creates the `notes` and `boards` tables, plus the row level security rules that keep each user's data private.
3. Open **Authentication → URL Configuration**. Set **Site URL** to where the app is hosted, for example `https://your-site.netlify.app`. Under **Redirect URLs**, add the same address plus `http://localhost:3000` for local development. The sign-up confirmation and password-reset emails link back to these addresses.
4. Optional: if you don't want new accounts to confirm their email first, turn off **Confirm email** under **Authentication → Sign In / Providers → Email**.

## Run locally

```sh
cp .env.example .env.local   # then paste your Project URL and anon key into it
npm install
npm start                    # http://localhost:3000
```

## Deploy

The app is a static site. On Netlify (or any static host), use build command `npm run build` and publish directory `build`. Set the two environment variables `REACT_APP_SUPABASE_URL` and `REACT_APP_SUPABASE_ANON_KEY`, then redeploy. `public/_redirects` sends every path to `index.html`, so links such as `/board/<id>` work on reload.

The anon key ends up in the browser bundle by design. Privacy comes from the row level security policies in the database, so never use the `service_role` key in this app.
