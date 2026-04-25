# Deployment notes — BuildControl Companion

## What the connected tools could not do

The connected GitHub tool can read/search/create files in existing repositories, but it does not expose repository creation. The connected Vercel tool reports that deployment must be run via the Vercel CLI or Git integration; it does not accept an uploaded project ZIP directly.

## Fast Windows deployment route

1. Extract this folder.
2. Open Windows Terminal or PowerShell in the project root.
3. Run:

```bat
deploy-git-vercel.bat
```

The script will:

- install npm dependencies
- run `npm run build`
- initialise git if needed
- create or reuse `kajdep/buildcontrol-companion`
- push to GitHub
- deploy to Vercel production under the Vercel scope `kajalftan-2707s-projects`

## Environment variables for later

The MVP runs with mock placeholders if secrets are missing. Add these in Vercel once ready:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
OPENAI_API_KEY=
NEXT_PUBLIC_APP_URL=https://your-vercel-domain.vercel.app
```

## Suggested first Vercel settings

- Framework: Next.js
- Build command: `npm run build`
- Install command: `npm install`
- Output directory: leave blank/default
- Node.js: 20.x or newer
