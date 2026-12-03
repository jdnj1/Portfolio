import Link from "next/link";
import { cacheLife } from "next/cache";
import { siteConfig } from "@/lib/config";

/**
 * El año actual se calcula dentro de `use cache` porque, con
 * `cacheComponents`, los valores dependientes del reloj deben
 * ir cacheados o diferirse al tiempo de petición.
 */
export async function Footer() {
  "use cache";
  cacheLife("days");

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
        <p>
          © {year}{" "}
          <span className="font-mono">
            <span className="text-emerald-400">~/</span>
            Portfolio
            <span className="text-emerald-400">.{siteConfig.name}</span>
          </span>
        </p>
        <p className="font-mono text-xs">
          Hecho con Next.js, Tailwind CSS y Motion
        </p>
        <nav className="flex items-center gap-4">
          <Link
            href="/guestbook"
            className="transition-colors hover:text-foreground"
          >
            Guestbook
          </Link>
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
