import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/**
 * Tabla del guestbook.
 *
 * En desarrollo usa SQLite local (`local.db`). Para producción
 * mira el README: migrar a Turso, Neon u otra base de datos
 * real es un cambio de driver y credenciales.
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
