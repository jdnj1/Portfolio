import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/**
 * Tabla del guestbook.
 *
 * En desarrollo usa SQLite local (`local.db`); en producción, Turso.
 * La conexión se configura con DATABASE_URL y DATABASE_AUTH_TOKEN
 * (ver README).
 */
export const guestbook = sqliteTable("guestbook", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  message: text("message").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export type GuestbookRow = typeof guestbook.$inferSelect;
export type NewGuestbookRow = typeof guestbook.$inferInsert;
