# Portfolio Sukit (webliu)

Next.js portfolio with i18n (TH/EN), Supabase, and admin panel.

## Getting Started

1. Copy env and fill in your Supabase keys:

```bash
cp .env.example .env.local
```

2. Install and run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app will redirect to `/en` or `/th`.

## Deploy on Vercel

1. Push your repo to GitHub (e.g. [Tem537/portfolio-sukit](https://github.com/Tem537/portfolio-sukit)).

2. Go to [Vercel](https://vercel.com) → **Add New** → **Project** → Import your repo.

3. **Environment Variables** (Settings → Environment Variables) — add:

   | Name | Value | Notes |
   |------|--------|--------|
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://xxx.supabase.co` | From [Supabase](https://supabase.com/dashboard) → Project → Settings → API |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJ...` | Same page, anon public key |
   | `SUPABASE_SERVICE_ROLE_KEY` | `eyJ...` | Same page, service_role (secret) — needed for admin |

4. **Supabase Auth redirect**  
   In Supabase: Authentication → URL Configuration → **Redirect URLs**, add:
   - `https://your-app.vercel.app/auth/callback`
   - `https://your-app.vercel.app/**`  
   And set **Site URL** to `https://your-app.vercel.app`.

5. Deploy: Vercel will run `npm run build` and deploy. Your site will be at `https://your-app.vercel.app`.

## Scripts

- `npm run dev` — development
- `npm run build` — production build
- `npm run start` — run production build locally
- `npm run lint` — ESLint
