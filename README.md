# DJ VAN HARDEN — UNDERGROUND DNA

Next.js artist platform foundation.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase SSR client helpers (credentials not yet connected)
- Vercel deployment target

## Local development
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add the Supabase project URL and publishable/anon key to `.env.local`.
5. Run `npm run dev`.

## Checks
- `npm run lint`
- `npm run typecheck`
- `npm run build`

## Security
Never commit `.env.local`, service-role keys, passwords, or other secrets.
Apply Supabase Row Level Security policies before exposing database tables.

## Deployment
Connect this GitHub repository and the `phase-1-foundation` branch to Vercel.
Configure environment variables in Vercel before enabling features that need Supabase.
