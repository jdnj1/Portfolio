import type { Metadata } from "next";
import Link from "next/link";
import { ProjectGallery } from "@/components/project-gallery";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getProject, projects } from "@/lib/projects";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

// Estas páginas son estáticas (3 slugs conocidos). Optamos fuera de la
// validación de navegación instantánea: `params` se lee fuera de <Suspense>
// y eso avisaría en dev sin aportar beneficio aquí.
export const instant = false;

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Proyecto no encontrado" };
  }

  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;

  return (
    <article className="mx-auto max-w-3xl px-6 pt-28 pb-20 md:pt-36">
      <Reveal>
        <Link
          href="/#proyectos"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Todos los proyectos
        </Link>

        <header className="mt-8">
          <p className="font-mono text-sm text-muted-foreground">
            {project.year} · {project.role}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{project.tagline}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech} variant="secondary" className="font-mono">
                {tech}
              </Badge>
            ))}
          </div>
        </header>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-12 space-y-10">
          <section>
            <h2 className="font-mono text-sm text-emerald-400">
              01 · resumen
            </h2>
            <div className="mt-3 space-y-4 text-lg leading-relaxed text-muted-foreground">
              {project.overview.map((paragraph, index) => (
                <p key={`${paragraph}-${index}`}>{paragraph}</p>
              ))}
            </div>
          </section>

          {project.images.length > 0 ? (
            <section>
              <h2 className="font-mono text-sm text-emerald-400">
                02 · vistas
              </h2>
              <ProjectGallery images={project.images} title={project.title} />
            </section>
          ) : null}

          {project.links.length > 0 ? (
            <div className="flex flex-wrap gap-3 pt-2">
              {project.links.map((link) => (
                <Button key={link.href} asChild variant="outline">
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="size-4" />
                    {link.label}
                  </a>
                </Button>
              ))}
            </div>
          ) : null}
        </div>
      </Reveal>

      <Separator className="mt-14" />

      <nav className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-between">
        {previous ? (
          <Link
            href={`/proyectos/${previous.slug}`}
            className="group flex items-center gap-3 rounded-lg border border-border/60 bg-card/50 p-4 transition-colors hover:border-emerald-400/30"
          >
            <ArrowLeft className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5" />
            <span>
              <span className="block font-mono text-xs text-muted-foreground">
                Anterior
              </span>
              <span className="text-sm font-medium">{previous.title}</span>
            </span>
          </Link>
        ) : (
          <span aria-hidden className="hidden sm:block sm:flex-1" />
        )}
        {next ? (
          <Link
            href={`/proyectos/${next.slug}`}
            className="group flex items-center gap-3 rounded-lg border border-border/60 bg-card/50 p-4 text-right transition-colors hover:border-emerald-400/30"
          >
            <span className="flex-1">
              <span className="block font-mono text-xs text-muted-foreground">
                Siguiente
              </span>
              <span className="text-sm font-medium">{next.title}</span>
            </span>
            <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : (
          <span aria-hidden className="hidden sm:block sm:flex-1" />
        )}
      </nav>
    </article>
  );
}
