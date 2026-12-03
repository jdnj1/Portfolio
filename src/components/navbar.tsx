"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  /**
   * En la home los enlaces de sección son `<a href="#id">` para que
   * Lenis anime el scroll. Fuera de la home deben apuntar a `/#id`,
   * o el navegador los resolvería contra la página actual (p. ej.
   * `/guestbook#proyectos`, que no existe).
   */
  const isHome = pathname === "/";
  const navLinkClassName =
    "text-sm text-muted-foreground transition-colors hover:text-foreground";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hasBackground = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        hasBackground
          ? "border-b border-border/60 bg-background/80 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight"
          onClick={() => setOpen(false)}
        >
          <span className="text-emerald-400">~/</span>
          Portfolio
          <span className="text-emerald-400">.{siteConfig.name}</span>
        </Link>

        {/* Navegación escritorio */}
        <div className="hidden items-center gap-6 md:flex">
          {siteConfig.navLinks.map((link) => {
            const isAnchor = link.href.startsWith("#");
            const href = isAnchor && !isHome ? `/${link.href}` : link.href;

            return isAnchor && isHome ? (
              <a key={link.href} href={href} className={navLinkClassName}>
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={href} className={navLinkClassName}>
                {link.label}
              </Link>
            );
          })}
          <Button asChild size="sm">
            {isHome ? (
              <a href="#contacto">Contacto</a>
            ) : (
              <Link href="/#contacto">Contacto</Link>
            )}
          </Button>
        </div>

        {/* Botón menú móvil */}
        <button
          type="button"
          className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Menú móvil */}
      {open ? (
        <div className="border-b border-border/60 bg-background/95 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-4 px-6 pt-2 pb-6">
            {siteConfig.navLinks.map((link) => {
              const isAnchor = link.href.startsWith("#");
              const href = isAnchor && !isHome ? `/${link.href}` : link.href;

              return isAnchor && isHome ? (
                <a
                  key={link.href}
                  href={href}
                  className={navLinkClassName}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={href}
                  className={navLinkClassName}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <Button asChild size="sm" className="w-fit">
              {isHome ? (
                <a href="#contacto" onClick={() => setOpen(false)}>
                  Contacto
                </a>
              ) : (
                <Link href="/#contacto" onClick={() => setOpen(false)}>
                  Contacto
                </Link>
              )}
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
