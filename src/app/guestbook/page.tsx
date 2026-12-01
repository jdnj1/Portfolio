import type { Metadata } from "next";
import { desc } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/db";
import { guestbook } from "@/db/schema";
import { GuestbookForm } from "./guestbook-form";
import { Reveal } from "@/components/motion/reveal";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Guestbook",
  description:
    "Firma el guestbook: un mini full-stack real con Server Actions, Drizzle ORM y base de datos.",
};

type GuestbookEntry = {
  id: number;
  name: string;
  message: string;
  createdAtLabel: string;
};

/**
 * Lee las entradas del guestbook. Con `cacheComponents` (Next 16),
 * la lectura va dentro de `use cache` con un tag para poder
 * invalidarla justo después de cada firma nueva.
 */
async function getEntries(): Promise<GuestbookEntry[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("guestbook");

  const rows = await db
    .select()
    .from(guestbook)
    .orderBy(desc(guestbook.createdAt))
    .limit(50);

  const formatter = new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    message: row.message,
    createdAtLabel: formatter.format(row.createdAt),
  }));
}

export default async function GuestbookPage() {
  const entries = await getEntries();

  return (
    <section className="mx-auto max-w-5xl px-6 pt-28 pb-20 md:pt-36">
      <Reveal>
        <p className="font-mono text-sm text-emerald-400">guestbook</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance md:text-4xl">
          Deja tu firma
        </h1>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Esta página es una mini demo full-stack de verdad: el formulario usa
          una Server Action que valida con Zod, escribe en una base de datos
          vía Drizzle ORM e invalida la caché con un tag. Sin datos falsos.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal delay={0.05}>
          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Nueva entrada</CardTitle>
              <CardDescription>
                Se guarda al instante y aparece en la lista.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <GuestbookForm />
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-4">
            <h2 className="font-mono text-sm text-muted-foreground">
              {entries.length === 0
                ? "sin entradas todavía"
                : `${entries.length} ${entries.length === 1 ? "entrada" : "entradas"}`}
            </h2>

            {entries.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border/60 p-10 text-center">
                <p className="font-mono text-sm text-muted-foreground">
                  Nadie ha firmado aún.
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Sé la primera persona en dejar tu mensaje.
                </p>
              </div>
            ) : (
              <ul className="space-y-3">
                {entries.map((entry) => (
                  <li
                    key={entry.id}
                    className="rounded-lg border border-border/60 bg-card/50 p-4"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-medium">{entry.name}</p>
                      <time className="font-mono text-xs text-muted-foreground">
                        {entry.createdAtLabel}
                      </time>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {entry.message}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
