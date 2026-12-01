"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { siteConfig } from "@/lib/config";
import { Button } from "@/components/ui/button";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const entrance = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: "easeOut" as const },
        };

  return (
    <section
      id="inicio"
      className="relative flex scroll-mt-24 items-center overflow-hidden pt-32 pb-20 md:pt-40"
    >
      {/* Fondo: grid + brillo */}
      <div
        aria-hidden
        className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_65%_60%_at_50%_35%,black,transparent)]"
      />
      <div
        aria-hidden
        className="bg-glow absolute inset-x-0 top-0 h-96"
      />

      <div className="relative mx-auto grid w-full max-w-5xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div {...entrance(0.05)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              {siteConfig.availability}
            </span>
          </motion.div>

          <motion.h1
            {...entrance(0.15)}
            className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl"
          >
            Hola, soy {siteConfig.name}.
            <span className="mt-2 block bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
              Construyo productos web de principio a fin.
            </span>
          </motion.h1>

          <motion.p
            {...entrance(0.25)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            {siteConfig.role}. Me gusta trabajar en todas las capas — modelo de datos, API e interfaz.
            Aprendo probando: este portfolio lo he construido con Next.js 16, React 19 y desarrollo asistido por IA.
          </motion.p>

          <motion.p
            {...entrance(0.35)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            El{" "}
            <a
              href="/guestbook"
              className="font-medium text-foreground underline decoration-emerald-400/60 underline-offset-4 transition-colors hover:decoration-emerald-400"
            >
              guestbook
            </a>
            {" "}corre sobre una base de datos real: pásate y deja tu firma.
          </motion.p>

          <motion.div
            {...entrance(0.45)}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg">
              <a href="#proyectos">
                Ver proyectos
                <ArrowDown className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#contacto">Contacto</a>
            </Button>
            <div className="ml-1 flex items-center gap-1">
              <Button asChild size="icon-lg" variant="ghost" aria-label="GitHub">
                <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer">
                  <GithubIcon className="size-5" />
                </a>
              </Button>
              <Button asChild size="icon-lg" variant="ghost" aria-label="LinkedIn">
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedinIcon className="size-5" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Tarjeta terminal decorativa */}
        <motion.div
          {...entrance(0.5)}
          className="hidden lg:block"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-xl border border-border/70 bg-card/70 shadow-2xl shadow-emerald-500/5 backdrop-blur"
          >
            <div className="flex items-center gap-1.5 border-b border-border/70 px-4 py-3">
              <span className="size-3 rounded-full bg-red-400/80" />
              <span className="size-3 rounded-full bg-yellow-400/80" />
              <span className="size-3 rounded-full bg-emerald-400/80" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">
                {siteConfig.name.toLowerCase()}@portfolio: ~
              </span>
            </div>
            <div className="space-y-2.5 px-5 py-5 font-mono text-sm">
              <p>
                <span className="text-emerald-400">$</span> whoami
              </p>
              <p className="text-muted-foreground">{siteConfig.role.toLowerCase()}</p>
              <p>
                <span className="text-emerald-400">$</span> cat stack.txt
              </p>
              <p className="text-muted-foreground">
                typescript · react · next.js · sqlite
              </p>
              <p>
                <span className="text-emerald-400">$</span> status
              </p>
              <p className="text-muted-foreground">
                construyendo cosas
                <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-emerald-400 align-[-2px]" />
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
