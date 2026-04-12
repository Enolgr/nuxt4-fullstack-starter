# Nuxt Boilerplate

A Nuxt 4 boilerplate template with ESLint, Nuxt UI, Drizzle ORM, Better Auth, Pinia, and Vitest.

## Stack

- **[Nuxt 4](https://nuxt.com)** — full-stack framework
- **[Nuxt UI](https://ui.nuxt.com)** — UI component library (includes Tailwind CSS)
- **[Drizzle ORM](https://orm.drizzle.team)** — type-safe ORM for PostgreSQL
- **[Better Auth](https://better-auth.com)** — authentication framework for TypeScript
- **[Pinia](https://pinia.vuejs.org)** — state management
- **[Vitest](https://vitest.dev)** + **[Testing Library](https://testing-library.com/docs/vue-testing-library/intro)** — unit and component testing
- **[Zod](https://zod.dev)** — environment variable validation
- **[ESLint](https://eslint.org)** — linting with `@antfu/eslint-config`

## CI/CD

The CI pipeline runs on every pull request to `main` with two parallel jobs: **lint** and **test**.

The lint job requires the following secrets set in your repository (Settings → Secrets and variables → Actions → Environment: `Build`):

| Secret | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `BETTER_AUTH_SECRET` | Better Auth secret key |
| `BETTER_AUTH_URL` | Base URL of your app |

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
| `BETTER_AUTH_SECRET` | Secret key (min 32 chars — run `openssl rand -base64 32`) |
| `BETTER_AUTH_URL` | Base URL of your app (e.g. `http://localhost:3000`) |

### 3. Set up the database

Generate the Better Auth tables, then create and apply Drizzle migrations:

```bash
pnpm auth:generate         # adds Better Auth tables to server/db/schemas/
pnpm db:generate           # generate Drizzle migration files
pnpm db:migrate            # apply migrations to the database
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
| `pnpm test` | Run tests in watch mode |
| `pnpm test:run` | Run tests once (CI) |
| `pnpm auth:generate` | Generate Better Auth tables into `server/db/schemas/` |
| `pnpm db:generate` | Generate migrations from schema changes |
| `pnpm db:migrate` | Apply pending migrations |
| `pnpm db:studio` | Open Drizzle Studio (database GUI) |

## Database

Schemas are defined in `server/db/schemas/` — one file per entity. After any schema change:

```bash
pnpm db:generate   # generates a new migration file in server/db/migrations/
pnpm db:migrate    # applies pending migrations to the database
```

Example schema (`server/db/schemas/users.ts`):

```ts
import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
```

Use `db` in server routes:

```ts
import { db } from "~/server/db/client";
import { users } from "~/server/db/schemas/users";

export default defineEventHandler(async () => {
  return db.select().from(users);
});
```

## Authentication

The auth instance is in `server/lib/auth.ts`. The API handler is mounted at `/api/auth/*` automatically.

**Use session in a component:**

```vue
<script setup lang="ts">
import { authClient } from "~/lib/authClient";

const { data: session } = await authClient.useSession(useFetch);
</script>
```

**Protect a route with middleware** (`app/middleware/auth.ts`):

```ts
import { authClient } from "~/lib/authClient";

export default defineNuxtRouteMiddleware(async () => {
  const { data: session } = await authClient.useSession(useFetch);
  if (!session.value) {
    return navigateTo("/login");
  }
});
```

**Access session in a server route:**

```ts
import { auth } from "~/server/lib/auth";

export default defineEventHandler(async (event) => {
  const session = await auth.api.getSession({ headers: event.headers });
  if (!session) throw createError({ statusCode: 401 });
  return session.user;
});
```

## State management

Stores live in `app/stores/` and are auto-imported by Nuxt.

```ts
// app/stores/counter.ts
export const useCounterStore = defineStore("counter", () => {
  const count = ref(0);
  const increment = () => count.value++;
  return { count, increment };
});
```

```vue
<script setup lang="ts">
const counter = useCounterStore();
</script>
```

## Testing

Tests live in `app/tests/` and use Vitest + Vue Testing Library. Run them with:

```bash
pnpm test:run
```

Example component test:

```ts
import { render, screen } from "@testing-library/vue";
import { expect, it } from "vitest";

it("renders a heading", () => {
  render({ template: `<h1>Hello</h1>` });
  expect(screen.getByRole("heading", { name: /hello/i })).toBeInTheDocument();
});
```

## Project structure

```
├── app/
│   ├── assets/            # Global styles
│   ├── lib/
│   │   └── authClient.ts  # Better Auth Vue client
│   ├── middleware/        # Route middleware
│   ├── stores/            # Pinia stores
│   └── tests/             # Unit and component tests
├── server/
│   ├── api/
│   │   └── auth/
│   │       └── [...all].ts    # Better Auth API handler
│   ├── db/
│   │   ├── client.ts          # Drizzle client instance
│   │   ├── schemas/           # Database schemas (one file per entity)
│   │   └── migrations/        # Auto-generated migration files
│   ├── lib/
│   │   └── auth.ts            # Better Auth server instance
│   └── utils/
│       ├── env.ts             # Environment variable schema (Zod)
│       └── tryParseEnv.ts     # Env validation helper
├── .env.example           # Environment variable template
├── drizzle.config.ts      # Drizzle Kit configuration
└── vitest.config.ts       # Vitest configuration
```
