# BuildControl Companion

Consumer-facing SaaS MVP for UK homeowners managing domestic building projects such as extensions, loft conversions, refurbishments and garden rooms.

## What is included

- Next.js App Router + TypeScript
- Tailwind CSS
- shadcn-style local UI components
- Full interactive MVP interface with sample rear-extension project data
- Cost dashboard, delay dashboard and risk dashboard
- Contract setup wizard
- Cost control module
- Variation Guardian
- Delay Evidence Timeline
- Quote-to-Contract Risk Scanner
- Documents module
- Snagging and completion module
- AI assistant with mock responses when no API key is configured
- PDF export route using `pdf-lib`
- Stripe checkout placeholder route
- Supabase client placeholder and full SQL schema

## Legal and product position

This app gives practical project-management support. It does not provide legal advice, does not reproduce JCT wording, and should be used alongside a legitimately purchased contract and appropriate professional advice.

## Run locally on Windows

Double-click:

```bat
setup-and-run.bat
```

Or run manually from PowerShell or WSL:

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Deploy to Vercel

```bash
npm install
npm run build
```

Then import the folder into Vercel or connect the GitHub repository.

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values when ready.

The app works in demo mode without Supabase, Stripe or OpenAI keys.

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Add your Supabase URL and anon key to `.env.local`.
4. Replace the mock data layer with row-level-security-aware CRUD calls.

## Stripe setup

1. Create products for Project Pack and Build Control Plus.
2. Add the price IDs to `.env.local`.
3. The route `/api/stripe/checkout` returns mock data until `STRIPE_SECRET_KEY` is set.

## PDF exports

The export endpoint is available at:

```text
/api/export/project-pack
/api/export/variation-register
/api/export/delay-timeline
/api/export/snagging-list
/api/export/adviser-review-pack
```

## Next implementation steps

- Add persisted Supabase CRUD actions for each module
- Add Supabase Auth UI
- Add file upload storage bucket policies
- Add Stripe customer portal
- Add production AI provider integration in `/api/ai`
- Add role-based professional review marketplace
