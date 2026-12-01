# FDE Network

Forward-deployed engineers, picked on proof of work. See `CLAUDE.md` for rules and `PROGRESS.md` for status.

## Run it locally
1. `pnpm install`
2. Copy `.env.example` to `.env` and set `DATABASE_URL` and `ADMIN_PASSWORD`.
3. `pnpm db:push` (creates the tables; never use `prisma migrate dev`)
4. `pnpm dev`, then open http://localhost:3000. Admin is at /admin (user `admin`, your password).

## Pages
`/` home · `/hire` company form · `/join` engineer form (`?role=<slug>` when applying from a role) ·
`/roles` and `/roles/<slug>` open roles · `/privacy` · `/terms` · `/admin` overview, company requests,
engineers (status, fit label, notes), roles (create from a request, open, close).

## Map
`src/contracts` Zod schemas shared by forms and API · `src/app/api` the two form endpoints ·
`src/app/admin` admin pages and server actions · `src/lib` db, roles, fit rubric, copy (`content.ts`), site name.
