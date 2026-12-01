# Portfolio · Neme

Portfolio personal: landing, casos de estudio y un guestbook full-stack
conectado a una base de datos real.

## Stack

| Capa        | Tecnología                                        |
| ----------- | ------------------------------------------------- |
| Framework   | [Next.js 16](https://nextjs.org) + TypeScript     |
| Estilos     | Tailwind CSS v4 + [shadcn/ui](https://ui.shadcn.com) |
| Animaciones | [Motion](https://motion.dev) + [Lenis](https://lenis.darkroom.engineering) |
| Datos       | [Drizzle ORM](https://orm.drizzle.team) + libSQL (SQLite local / Turso) |
| Validación  | [Zod](https://zod.dev)                             |
| Deploy      | Vercel (recomendado)                              |

## Requisitos

- Node.js 20.19+ (o 22.13+)
- npm

## Puesta en marcha

```bash
# 1. Instalar dependencias
npm install

# 2. Crear .env con DATABASE_URL y DATABASE_AUTH_TOKEN (ver "Base de datos")
#    Sin .env se usa SQLite local: crea local.db con:
npm run db:push

# 3. Arrancar en desarrollo
npm run dev
```

Abre <http://localhost:3000>. El guestbook está en `/guestbook`. El archivo
`.env` está ignorado por Git: si vas a usar Turso, pega allí la URL `libsql://...`
y el token antes de ejecutar `db:push`.

## Scripts

| Comando           | Qué hace                                         |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Servidor de desarrollo (Turbopack)               |
| `npm run build`   | Build de producción                              |
| `npm run start`   | Sirve el build de producción                     |
| `npm run lint`    | ESLint                                           |
| `npm run db:push` | Sincroniza el esquema con la base de datos        |
| `npm run db:studio` | Abre Drizzle Studio para explorar los datos    |

## Estructura

```
src/
├── app/
│   ├── layout.tsx            # Layout raíz: navbar, footer, smooth scroll, SEO
│   ├── page.tsx              # Landing: hero, about, proyectos, contacto
│   ├── not-found.tsx         # 404 personalizada
│   ├── proyectos/[slug]/     # Case study por proyecto (rutas estáticas)
│   └── guestbook/
│       ├── page.tsx          # Lista de entradas (use cache + cacheTag)
│       ├── actions.ts        # Server Action: valida con Zod e inserta
│       └── guestbook-form.tsx# Formulario con useActionState
├── components/
│   ├── ui/                   # Componentes de shadcn/ui
│   ├── sections/             # Hero, About, Projects, Contact
│   ├── motion/               # Reveal (animaciones al hacer scroll)
│   ├── providers/            # SmoothScroll (Lenis)
│   ├── navbar.tsx            # Navbar con menú móvil
│   └── footer.tsx
├── db/
│   ├── index.ts              # Cliente Drizzle (libSQL)
│   └── schema.ts              # Tabla del guestbook
└── lib/
    ├── config.ts             # Nombre, email, redes, ubicación y URL del sitio
    └── projects.ts           # Datos de los proyectos (case studies)
```

## Contenido del sitio

La información personal y los textos de contacto están en `src/lib/config.ts`
(nombre, rol, email, ubicación, disponibilidad, redes y URL del sitio para SEO).
Los proyectos y sus capturas están en `src/lib/projects.ts`: cada entrada genera
su página en `/proyectos/[slug]`, admite varios párrafos de resumen y apunta a
las imágenes de `public/images/projects/<slug>/`.

El acento esmeralda (`emerald-400`) se aplica con clases de Tailwind en los
componentes y en `globals.css` (`.bg-glow`, `::selection`).

## Base de datos (guestbook)

En producción usa **Turso** (libSQL gestionado); en desarrollo, SQLite local.
Todo se configura con dos variables en `.env` (ignorado por Git):

```bash
DATABASE_URL="file:local.db"                 # desarrollo
DATABASE_AUTH_TOKEN=""                       # sin token en local
```

Para apuntar a Turso, sustituye `DATABASE_URL` por la URL `libsql://...` y pega
el token en `DATABASE_AUTH_TOKEN`. `npm run db:push` aplica el esquema a la BD
configurada; `src/db/index.ts` y `drizzle.config.ts` leen ambas variables.

El flujo usa las convenciones de Next.js 16 con `cacheComponents`:

- La lectura (`getEntries`) va dentro de `'use cache'` con `cacheTag('guestbook')`
  y `cacheLife('minutes')`.
- La Server Action inserta con Drizzle y llama `updateTag('guestbook')`
  (read-your-own-writes, Next 16) para refrescar la lista al instante.

Si más adelante cambias de proveedor (por ejemplo, Neon/Postgres), habría que
cambiar el driver a `drizzle-orm/neon-http` (o `node-postgres`), el dialecto de
`drizzle.config.ts` y el esquema a `pgTable`.

## Deploy en Vercel

1. Sube el repo a GitHub.
2. En [vercel.com/new](https://vercel.com/new) importa el repo.
3. Añade `DATABASE_URL` y `DATABASE_AUTH_TOKEN` de Turso en **Production y
   Preview** (Project Settings → Environment Variables). Sin ellas, el
   guestbook intentará usar `file:local.db`, que no persiste en Vercel.
4. Deploy. `next build` ya genera las páginas estáticas de proyectos.

## Detalles técnicos

- **Next.js 16** con `cacheComponents` y Partial Prefetching (defaults del
  scaffold actual): datos del guestbook cacheados con tag, shell estática
  para el resto.
- **Motion** para las animaciones (hero, reveals al scroll) con soporte de
  `prefers-reduced-motion`.
- **Lenis** para smooth scrolling; los enlaces ancla del navbar usan su
  animación con offset.
- Tipografías **Geist** y **Geist Mono** autoalojadas con `next/font`.
