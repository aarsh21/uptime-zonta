## Project Overview

**uptime-zonta** — an uptime monitoring app built with SvelteKit 2, Svelte 5, and SQLite.

## Tech Stack

- **Framework**: SvelteKit 2 with Svelte 5 (rune mode enabled)
- **Language**: TypeScript 5.9 (strict mode)
- **Styling**: Tailwind CSS 4 (via `@tailwindcss/vite` plugin)
- **Database**: SQLite via better-sqlite3
- **ORM**: Drizzle ORM — schema at `src/lib/server/db/schema.ts`
- **Build**: Vite 8, adapter-node for production
- **Testing**: Vitest 4 (`requireAssertions: true`)
- **Package Manager**: Bun

## Core Priorities

1. Performance first.
2. Reliability first.
3. Keep behavior predictable under load and during failures (session restarts, reconnects, partial streams).

If a tradeoff is required, choose correctness and robustness over short-term convenience.

## Maintainability

Long term maintainability is a core priority. If you add new functionality, first check if there is shared logic that can be extracted to a separate module. Duplicate logic across multiple files is a code smell and should be avoided. Don't be afraid to change existing code. Don't take shortcuts by just adding local logic to solve a problem.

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

## **btca Research Tool**

Use `btca ask` whenever you need documentation for these libraries.

Available `btca` resources: `svelte`, `sveltekit`, `tailwindcss`, `vite`, `vitest`, `typescript`, `drizzle`, `better-sqlite3`, `shadcn-svelte`.

Example usage:

```bash
# Ask about a specific resource
btca ask -r svele -q "how does reactivity work in svelte ?"

# Ask about multiple resources
btca ask -r svelte -r sveltekit -q "how does layouting system work in Sveltekit"
```

## Conventions

- Use Svelte 5 runes (`$state`, `$derived`, `$effect`, `$props`) — not legacy `let` reactivity
- Server-only code goes in `src/lib/server/` (enforced by SvelteKit)
- DB schema uses Drizzle's `sqliteTable` builder pattern
- `DATABASE_URL` env var is required (see `.env.example`)
- Tests require at least one assertion per test (`requireAssertions: true`)
- ESLint + Prettier are configured; run `bun run lint` before committing
- ALWAYS USE bun.
- ALWAYS USE shadcn-svelte components available components are: accordion,alert,alert-dialog,aspect-ratio,avatar,badge,breadcrumb,button,calendar,card,carousel,chart,checkbox,collapsible,command,context-menu,dialog,drawer,dropdown-menu,hover-card,input,input-otp,kbd,label,menubar,navigation-menu,pagination,popover,progress,radio-group,range-calendar,resizable,scroll-area,select,separator,sheet,sidebar,skeleton,slider,sonner,switch,table,tabs,textarea,toggle,toggle-group,tooltip
- ALWAYS USE shadcn colours from layout.css.

### General Principles

- Keep things in one function unless composable or reusable
- Avoid `try`/`catch` where possible
- Avoid using the `any` type
- Prefer single word variable names where possible
- Rely on type inference when possible; avoid explicit type annotations or interfaces unless necessary for exports or clarity
- Prefer functional array methods (flatMap, filter, map) over for loops; use type guards on filter to maintain type inference downstream
