import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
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

export function Projects() {
  return (
    <section id="proyectos" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          label="02 · proyectos"
          title="Lo que he construido"
          description="Qué hice en cada proyecto, con qué tecnologías y cómo se ve el resultado."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.1} className="h-full">
              <Link href={`/proyectos/${project.slug}`} className="group block h-full">
                <Card className="h-full transition-all duration-300 group-hover:-translate-y-1 group-hover:ring-emerald-400/30">
                  <CardHeader>
                    <p className="font-mono text-xs text-muted-foreground">
                      {project.year} · {project.role}
                    </p>
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    <CardDescription>{project.tagline}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="secondary" className="font-mono text-[11px]">
                          {tech}
                        </Badge>
                      ))}
                      {project.stack.length > 3 ? (
                        <Badge variant="outline" className="font-mono text-[11px]">
                          +{project.stack.length - 3}
                        </Badge>
                      ) : null}
                    </div>
                    <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-emerald-400">
                      Ver caso completo
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
