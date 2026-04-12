import { defineConfig } from "drizzle-kit";

import env from "./server/utils/env";

export default defineConfig({
  dialect: "postgresql",
  schema: "./server/db/schemas/*.ts",
  out: "./server/db/migrations",
  dbCredentials: {
    url: env.DATABASE_URL,
  },
});
