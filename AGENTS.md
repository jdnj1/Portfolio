<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio — guía para agentes

## Objetivo del proyecto

- Portfolio público (contenido en español, dark-only) para mostrar trabajo y
  buscar nuevas oportunidades profesionales.
- Proyecto de aprendizaje: es la primera experiencia del autor programando con
  IA y su primera incursión en Next.js 16 / React 19. Prioriza claridad sobre
  ingenio, explica las decisiones no obvias y no añadas dependencias nuevas
  sin justificarlas.

El README cubre setup, estructura y personalización; aquí solo lo no obvio.

## Comandos

- `npm run dev` — desarrollo (Turbopack)
- `npm run build` — build + typecheck (no hay script de typecheck aparte)
- `npm run lint` — ESLint
- `npm run db:push` — aplica `src/db/schema.ts` a la BD (necesario antes de usar el guestbook)
- No hay tests. Verificación única: `npm run build` y `npm run lint`.

## Next.js 16 con cacheComponents

`next.config.ts` activa `cacheComponents: true`. Consecuencias:

- No uses `export const dynamic`/`force-dynamic`; cachea con `'use cache'` +
  `cacheLife` + `cacheTag` (patrón en `src/app/guestbook/page.tsx`).
- Valores dependientes del reloj (`new Date()`) deben ir dentro de `'use cache'`.
- `params` es `Promise`: `const { slug } = await params`. Hay helpers globales
  `PageProps`/`LayoutProps` (no requieren import).
- Invalidación desde Server Actions: `updateTag("tag")` (1 arg,
  read-your-own-writes). `revalidateTag` ahora exige 2 args
  (`revalidateTag(tag, "max")`); la forma de 1 arg está deprecada.

## shadcn/ui v4 (preset radix-nova)

- Los componentes de `src/components/ui/` importan `cn` desde el paquete `"cn"`,
  no desde `@/lib/utils` (que solo re-exporta). No normalices esos imports.
- CLI: `npx shadcn@latest add <componente>`. `init` usa `-b radix -p nova`
  (no existe `--base-color`).

## Estilos e iconos

- Fuentes: la variable de Geist debe seguir siendo `--font-sans` (la mapea
  `globals.css`); Geist Mono usa `--font-geist-mono`.
- `lucide-react` 1.x eliminó iconos de marca (`Github`, `Linkedin`): usa los
  SVGs de `@/components/icons`.

## Base de datos

- Drizzle + `@libsql/client`; por defecto SQLite local `local.db` (gitignored).
  `DATABASE_URL` la sobrescribe.
- Tras cambiar `src/db/schema.ts`: `npm run db:push`.
- En Vercel el SQLite local no persiste: Turso (libSQL) o migrar a Postgres
  (ver README).

## Contenido

- Datos personales: `src/lib/config.ts`. Proyectos: `src/lib/projects.ts`
  (generan `/proyectos/[slug]`).
- UI en español, dark-only (clase `dark` fija en `<html>`), acento emerald-400.
- El copy va en español y en primera persona, con tono profesional: el sitio se
  usa para buscar oportunidades laborales, así que no dejes placeholders ni
  texto de relleno en lo que edites.

## Entorno

- Node 20.15 produce warnings `EBADENGINE` al instalar pero todo funciona
  (el README pide 20.19+). No lo "arregles" cambiando la versión.

## Límites
- ✅ Siempre: actualizar @MEMORY.md al terminar cada tarea.
- ⚠️ Pregunta antes: crear archivos nuevos, cambiar el formato de los datos guardados.

## Verificacion
- No hay tests automáticos. Después de cada cambio, verifica con el MCP de Chrome
  DevTools: prueba la funcionalidad, revisa la consola y comprueba la
  vista móvil