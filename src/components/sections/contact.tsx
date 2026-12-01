import { Mail, PenLine } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contacto" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 px-6 py-16 text-center md:py-20">
            <div
              aria-hidden
              className="bg-glow absolute inset-x-0 top-0 h-64"
            />
            <div className="relative">
              <p className="font-mono text-sm text-emerald-400">03 · contacto</p>
              <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                ¿Buscas un full-stack para tu equipo?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Estoy abierto a nuevos retos profesionales. Si buscas un
                full-stack para tu equipo, escríbeme — respondo rápido.
              </p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">
                {siteConfig.availability}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="lg">
                  <a href={`mailto:${siteConfig.email}`}>
                    <Mail className="size-4" />
                    {siteConfig.email}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LinkedinIcon className="size-4" />
                    LinkedIn
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon className="size-4" />
                    GitHub
                  </a>
                </Button>
              </div>

              <p className="mt-6 text-sm text-muted-foreground">
                También disponible para colaboraciones puntuales.
              </p>

              <p className="mt-8 text-sm text-muted-foreground">
                ¿Solo pasabas por aquí?{" "}
                <Link
                  href="/guestbook"
                  className="inline-flex items-center gap-1 font-medium text-foreground underline decoration-emerald-400/60 underline-offset-4 transition-colors hover:decoration-emerald-400"
                >
                  <PenLine className="size-3.5" />
                  Deja tu firma en el guestbook
                </Link>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
