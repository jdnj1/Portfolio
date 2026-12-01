import { MapPin, Sparkles, Briefcase } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const skillGroups = [
  {
    title: "Frontend",
    description: "Tecnologías que uso para construir interfaces",
    items: ["React", "Angular", "TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    description: "Tecnologías del servidor y la base de datos",
    items: ["Node.js", "PostgreSQL", "MySQL", "MongoDB", "Server Actions", "REST"],
  },
  {
    title: "Herramientas",
    description: "Software y servicios que uso",
    items: ["Git", "Docker", "Vitest", "Karma", "Jasmine"],
  },
  {
    title: "Forma de trabajar",
    description: "Aptitudes y metodologías que aplico",
    items: ["Trabajo en equipo", "Scrum", "Kanban"],
  },
];

export function About() {
  return (
    <section id="sobre-mi" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          label="01 · sobre-mi"
          title="Quién hay detrás del código"
        />

        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr]">
          <Reveal>
            <div className="space-y-5 leading-relaxed text-muted-foreground">
              <p>
                Soy {siteConfig.fullName}, graduado en Ingeniería Multimedia por la Universidad de Alicante.
                Gracias a los proyectos realizados en la carrera he obtenido una gran serie de
                aptitudes y conocimientos orientados al desarrollo web.
              </p>
              <p>
                Lo que más disfruto es ese punto donde el backend y el
                frontend se encuentran: diseñar una API que sea sencilla de
                consumir desde la UI, y una UI que comunique lo que el
                usuario necesita sin fricción.
              </p>
              <p>
                El desarrollo asistido por IA era una de las cosas que quería probar,
                así que lo incorporé a este proyecto desde el principio. Este método de trabajo
                me sirve para explorar alternativas, acelerar la implementación y revisar código.
                El criterio y las decisiones de arquitectura siguen siendo míos: este portfolio lo
                planifiqué y revisé entero.
              </p>
              <p>
                Con más de dos años trabajando como desarrollador,
                ahora busco un nuevo reto en un equipo del que seguir creciendo y al que pueda aportar
                lo que ya sé.
              </p>

              <div className="grid gap-3 pt-2 sm:grid-cols-3">
                {[
                  { icon: MapPin, label: "Ubicación", value: siteConfig.location },
                  { icon: Briefcase, label: "Rol", value: siteConfig.role },
                  { icon: Sparkles, label: "Estado", value: "Disponible" },
                ].map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="rounded-lg border border-border/60 bg-card/50 p-3"
                  >
                    <p className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      <Icon className="size-3.5 text-emerald-400" />
                      {label}
                    </p>
                    <p className="mt-1 text-sm font-medium">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="space-y-4">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={0.1 + index * 0.08}>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-mono text-sm text-emerald-400">
                      {group.title}
                    </CardTitle>
                    <CardDescription className="sr-only">
                      {group.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Badge key={item} variant="secondary">
                        {item}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
