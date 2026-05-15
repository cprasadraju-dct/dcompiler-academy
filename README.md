# DCompiler Academy

A production-ready training company website built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **Supabase** (Postgres + Auth). Includes:

- Marketing landing page with course showcase
- Cookie consent banner (GDPR-friendly, essential vs. all)
- Email + password sign up, login, email confirmation, logout
- Protected student dashboard
  - Course catalog (C, C++, Java, SQL, Web Dev, Mobile)
  - "My courses" with enroll / unenroll
  - Profile management (name, phone, change password)
  - Contact / inquiry form (saved to DB)
- Row Level Security so students can only see their own data
- Ready to deploy to Vercel

---

## 1. Prerequisites

You'll need a free account on each:

1. **Supabase** — https://supabase.com (database + auth)
2. **Vercel** — https://vercel.com (hosting)
3. **GitHub** — https://github.com (push your code so Vercel can deploy it)

And on your computer:

- **Node.js 18.17+** — https://nodejs.org
- **Git** — https://git-scm.com

---

## 2. Set up the Supabase project

1. Sign in at https://supabase.com and click **New project**.
2. Pick a name (e.g. `dcompiler-academy`), set a strong DB password, choose a region close to your users.
3. Wait ~1 minute for the project to provision.
4. In the left sidebar, open **SQL Editor → New query**, paste the entire contents of `supabase/schema.sql`, and click **Run**. This creates the `profiles`, `courses`, `enrollments`, and `inquiries` tables, sets up Row Level Security, and seeds the six courses.
5. Open **Authentication → Providers → Email**:
   - Make sure **Email** is enabled.
   - For development you can disable "Confirm email" to skip the confirmation step. For production keep it enabled.
6. Open **Authentication → URL Configuration**:
   - **Site URL**: `http://localhost:3000` (change to your Vercel URL after deploying)
   - **Redirect URLs**: add `http://localhost:3000/auth/callback` and later `https://YOUR-APP.vercel.app/auth/callback`
7. Open **Project Settings → API** and copy:
   - **Project URL** → this is `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → this is `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## 3. Run locally

```bash
# 1. install dependencies
npm install

# 2. create your local env file
cp .env.local.example .env.local
# then edit .env.local and paste the values from step 2.7 above

# 3. start the dev server
npm run dev
```

Open http://localhost:3000

You should be able to:
- Click **Sign up**, create an account
- (If "Confirm email" is on) check your inbox and click the confirmation link
- Log in and land on the dashboard
- Browse the catalog, enroll in courses, see them in **My courses**
- Edit your profile and submit the contact form

---

## 4. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: DCompiler Academy"
# create a new repo on GitHub, then:
git remote add origin https://github.com/YOUR-USER/dcompiler-academy.git
git branch -M main
git push -u origin main
```

---

## 5. Deploy to Vercel

1. Go to https://vercel.com/new and **Import** the GitHub repo you just pushed.
2. Framework preset will auto-detect as **Next.js**. Leave defaults.
3. Expand **Environment Variables** and add the same three keys from `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` — set to your future Vercel URL, e.g. `https://dcompiler-academy.vercel.app`
4. Click **Deploy**. After ~1 minute you'll get a live URL.
5. Back in Supabase, open **Authentication → URL Configuration** and:
   - Update **Site URL** to your production URL
   - Add `https://YOUR-APP.vercel.app/auth/callback` to **Redirect URLs**
6. Push any commit and Vercel auto-redeploys.

That's it — your training site is live.

---

## 6. Project structure

```
.
├── app/
│   ├── layout.js              # Root layout + cookie consent
│   ├── page.js                # Public landing page
│   ├── globals.css            # Tailwind base
│   ├── login/                 # Login page + server action
│   ├── signup/                # Signup page + check-email page
│   ├── auth/
│   │   ├── callback/          # Email confirmation handler
│   │   └── logout/            # POST /auth/logout
│   ├── dashboard/             # Protected by middleware + layout
│   │   ├── layout.js
│   │   ├── page.js            # Overview
│   │   ├── courses/           # Catalog + enroll/unenroll actions
│   │   ├── my-courses/        # Student's enrolled courses
│   │   ├── profile/           # Edit name/phone/password
│   │   └── contact/           # Inquiry form
│   ├── privacy/               # Privacy policy
│   └── terms/                 # Terms of service
├── components/
│   ├── CookieConsent.js
│   ├── DashboardNav.js
│   ├── Logo.js
│   └── PublicNav.js
├── lib/supabase/
│   ├── client.js              # Browser Supabase client
│   ├── server.js              # Server Components / actions
│   └── middleware.js          # Session refresh + route guards
├── middleware.js              # Wires lib/supabase/middleware
├── supabase/schema.sql        # DB schema, RLS, seed data
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## 7. Customizing

- **Brand color** — edit `theme.extend.colors.brand` in `tailwind.config.js`.
- **Course list** — re-run the SQL `insert ... on conflict` block, or edit rows in the Supabase Table Editor.
- **Cookie consent text** — `components/CookieConsent.js`.
- **Privacy policy / terms** — `app/privacy/page.js` and `app/terms/page.js`.
- **Inquiry email notifications** — currently inquiries are stored in the `inquiries` table. To get email alerts, either set up a Supabase Database Webhook → Resend/SendGrid, or write a small Edge Function.

---

## 8. Going to production checklist

- [ ] Replace placeholder privacy and terms text with your real policies.
- [ ] In Supabase, keep "Confirm email" **enabled**.
- [ ] Add a custom domain in Vercel → Project → Settings → Domains.
- [ ] Update Supabase Site URL + Redirect URLs to your custom domain.
- [ ] Set `NEXT_PUBLIC_SITE_URL` in Vercel env vars to your custom domain.
- [ ] Review the RLS policies in `supabase/schema.sql` — they restrict each student to their own data.
- [ ] Set up a backup/export schedule in Supabase (Settings → Database).

Need to extend it — admin panel for instructors, payments via Stripe, course content/videos, certificates? The schema is ready to grow.
