import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

/**
 * Cliente de Drizzle ORM.
 *
 * Por defecto apunta a un SQLite local (`local.db`) para desarrollo.
 * Con `DATABASE_URL=libsql://...` y `DATABASE_AUTH_TOKEN` apunta a Turso.
 */
const url = process.env.DATABASE_URL || "file:local.db";
const authToken = process.env.DATABASE_AUTH_TOKEN;

const client = createClient({
  url,
  // Con SQLite local no hay token; con Turso se pasa desde .env / Vercel.
  ...(authToken ? { authToken } : {}),
});

export const db = drizzle({ client, schema });
