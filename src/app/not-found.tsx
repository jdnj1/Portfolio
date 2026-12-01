import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-emerald-400">Error 404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
        Esta página no existe
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        La URL que buscas no existe o fue movida a otro sitio. Puede pasar
        hasta en los mejores deployments.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">
          <ArrowLeft className="size-4" />
          Volver al inicio
        </Link>
      </Button>
    </section>
  );
}
