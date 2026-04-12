# Nuxt Boilerplate

A Nuxt 4 boilerplate template with ESLint, Nuxt UI, Drizzle ORM, and environment variable validation.

## Stack

- **[Nuxt 4](https://nuxt.com)** — full-stack framework
- **[Nuxt UI](https://ui.nuxt.com)** — UI component library (includes Tailwind CSS)
- **[Drizzle ORM](https://orm.drizzle.team)** — type-safe ORM for PostgreSQL
- **[Zod](https://zod.dev)** — environment variable validation
- **[ESLint](https://eslint.org)** — linting with `@antfu/eslint-config`

## Getting started

### 1. Clone and install dependencies

```bash
pnpm install
```

### 2. Set up environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `NODE_ENV` | Environment (`development`, `production`) |
| `DATABASE_URL` | PostgreSQL connection string |

### 3. Set up the database

Create your schemas in `server/db/schemas/` (one file per entity), then generate and run migrations:

```bash
pnpm db:generate   # generate migration files from your schemas
pnpm db:migrate    # apply migrations to the database
```

### 4. Start the development server

```bash
pnpm dev
```

The app will be available at `http://localhost:3000`.

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Run ESLint and auto-fix |
| `pnpm db:generate` | Generate migrations from schema changes |
| `pnpm db:migrate` | Apply pending migrations |
| `pnpm db:studio` | Open Drizzle Studio (database GUI) |

## Project structure

```
├── app/
│   ├── assets/        # Global styles
│   └── app.vue        # Root component
├── server/
│   ├── db/
│   │   ├── client.ts          # Drizzle client instance
│   │   ├── schemas/           # Database schemas (one file per entity)
│   │   └── migrations/        # Auto-generated migration files
│   └── utils/
│       ├── env.ts             # Environment variable schema (Zod)
│       └── tryParseEnv.ts     # Env validation helper
├── .env.example       # Environment variable template
└── drizzle.config.ts  # Drizzle Kit configuration
```
