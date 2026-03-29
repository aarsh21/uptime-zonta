# CLAUDE.md

## Project Overview

**uptime-zonta** — an uptime monitoring app built with SvelteKit 2, Svelte 5, and SQLite.

## Tech Stack

- **Framework**: SvelteKit 2 with Svelte 5 (rune mode enabled)
- **Language**: TypeScript 5.9 (strict mode)
- **Styling**: Tailwind CSS 4 (via `@tailwindcss/vite` plugin)
- **Database**: SQLite via better-sqlite3
- **ORM**: Drizzle ORM — schema at `src/lib/server/db/schema.ts`
- **Build**: Vite 7, adapter-node for production
- **Testing**: Vitest 4 (`requireAssertions: true`)
- **Package Manager**: Bun

## Commands

```bash
bun dev              # Start dev server
bun run build        # Production build
bun run check        # Type-check with svelte-check
bun run lint         # Prettier + ESLint check
bun run format       # Auto-format with Prettier
bun test             # Run tests once
bun run test:unit    # Run tests in watch mode
bun run db:push      # Push schema changes to DB
bun run db:generate  # Generate migration files
bun run db:migrate   # Run migrations
bun run db:studio    # Open Drizzle Studio
```

## Project Structure

```
src/
├── lib/
│   ├── server/db/       # Database connection + Drizzle schema
│   ├── assets/          # Static assets
│   └── index.ts         # Library exports ($lib)
├── routes/              # SvelteKit file-based routing
├── app.html             # HTML shell
└── app.d.ts             # Ambient type declarations
```

## Conventions

- Use Svelte 5 runes (`$state`, `$derived`, `$effect`, `$props`) — not legacy `let` reactivity
- Server-only code goes in `src/lib/server/` (enforced by SvelteKit)
- DB schema uses Drizzle's `sqliteTable` builder pattern
- `DATABASE_URL` env var is required (see `.env.example`)
- Tests require at least one assertion per test (`requireAssertions: true`)
- ESLint + Prettier are configured; run `bun run lint` before committing
