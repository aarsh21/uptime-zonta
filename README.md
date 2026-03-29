# uptime-zonta

Uptime monitoring app built with SvelteKit 2, Svelte 5, Bun, SQLite, and Drizzle ORM.

## Local development

```sh
bun install
cp .env.example .env
bun dev
```

`DATABASE_URL` is required for any server or database work.

## Quality gates

```sh
bun run check
bun run lint
bun test
bun run build
```

`bun run ci` runs the full verification pipeline locally.

## Git hooks

Husky is configured through `prepare` and installs:

- `pre-commit`: `bun run check` and `bun run lint`
- `pre-push`: `bun test` and `bun run build`

## Database

```sh
bun run db:push
bun run db:generate
bun run db:migrate
bun run db:studio
```
