import { Reveal } from "@/components/motion/reveal";

type SectionHeadingProps = {
  /** Etiqueta corta en mono, ej. "01 · sobre-mi" */
  label: string;
  title: string;
  description?: string;
};

export function SectionHeading({ label, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="font-mono text-sm text-emerald-400">{label}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-xl text-muted-foreground">{description}</p>
      ) : null}
    </Reveal>
  );
}
