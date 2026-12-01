"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

type GalleryImage = {
  src: string;
  alt: string;
};

type ProjectGalleryProps = {
  images: GalleryImage[];
  title: string;
};

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (activeIndex !== null) {
      if (!restoreFocusRef.current) {
        restoreFocusRef.current = document.activeElement as HTMLElement | null;
      }
      return;
    }

    const trigger = restoreFocusRef.current;
    restoreFocusRef.current = null;
    trigger?.focus();
  }, [activeIndex]);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? current : (current - 1 + images.length) % images.length,
    );
  }, [images.length]);
  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? current : (current + 1) % images.length,
    );
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const html = document.documentElement;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = html.style.overflow;
    const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;

    document.body.style.overflow = "hidden";
    html.style.overflow = "hidden";
    lenis?.stop();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      html.style.overflow = previousHtmlOverflow;
      lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, showNext, showPrevious]);

  if (images.length === 0) return null;

  const [featured, ...rest] = images;
  const activeImage = activeIndex === null ? null : images[activeIndex];

  return (
    <>
      <div className="mt-4 space-y-4">
        <GalleryButton
          image={featured}
          index={0}
          title={title}
          onOpen={setActiveIndex}
          className="aspect-[16/10] sm:aspect-video"
          sizes="(min-width: 768px) 768px, 100vw"
          eager
        />

        {rest.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {rest.map((image, index) => {
              const imageIndex = index + 1;
              return (
                <GalleryButton
                  key={`${image.src}-${imageIndex}`}
                  image={image}
                  index={imageIndex}
                  title={title}
                  onOpen={setActiveIndex}
                  className="aspect-video"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              );
            })}
          </div>
        ) : null}
      </div>

      <AnimatePresence>
        {activeImage !== null && activeIndex !== null ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Imagen ampliada de ${title}`}
          >
            <motion.button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              className="absolute inset-0 bg-background/90 backdrop-blur-sm"
              initial={false}
              onClick={close}
            />

            <motion.div
              className="relative z-10 w-full max-w-6xl"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.98, y: 8 }
              }
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="mb-3 flex items-center justify-between gap-4 text-sm text-muted-foreground">
                <p className="min-w-0 truncate">
                  <span className="font-mono text-emerald-400">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(images.length).padStart(2, "0")}
                  </span>
                  <span className="mx-2 text-border">·</span>
                  <span className="truncate">{activeImage.alt}</span>
                </p>
                <button
                  type="button"
                  onClick={close}
                  autoFocus
                  className="inline-flex shrink-0 items-center gap-2 rounded-md border border-border/60 bg-card/70 px-3 py-1.5 text-foreground transition-colors hover:border-emerald-400/40 hover:text-emerald-400"
                >
                  <X className="size-4" />
                  Cerrar
                </button>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-border/60 bg-card/30">
                <div className="relative h-[min(72vh,52rem)] w-full">
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    sizes="(min-width: 1280px) 1152px, calc(100vw - 3rem)"
                    className="object-contain"
                    loading="eager"
                  />
                </div>

                {images.length > 1 ? (
                  <>
                    <LightboxNavButton
                      direction="previous"
                      onClick={showPrevious}
                      label="Imagen anterior"
                    />
                    <LightboxNavButton
                      direction="next"
                      onClick={showNext}
                      label="Imagen siguiente"
                    />
                  </>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

type GalleryButtonProps = {
  image: GalleryImage;
  index: number;
  title: string;
  onOpen: (index: number) => void;
  className: string;
  sizes: string;
  eager?: boolean;
};

function GalleryButton({
  image,
  index,
  title,
  onOpen,
  className,
  sizes,
  eager = false,
}: GalleryButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      className={`group relative block w-full overflow-hidden rounded-xl border border-border/60 bg-card/30 text-left transition-colors hover:border-emerald-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 ${className}`}
      aria-label={`Ampliar imagen: ${image.alt}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-border/60 bg-background/75 px-2.5 py-1 text-xs text-foreground/90 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <ZoomIn className="size-3.5 text-emerald-400" />
        Ampliar
      </div>
      <span className="sr-only">Abrir imagen de {title}</span>
    </button>
  );
}

type LightboxNavButtonProps = {
  direction: "previous" | "next";
  onClick: () => void;
  label: string;
};

function LightboxNavButton({ direction, onClick, label }: LightboxNavButtonProps) {
  const Icon = direction === "previous" ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-background/75 text-foreground backdrop-blur-sm transition-colors hover:border-emerald-400/40 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 ${
        direction === "previous" ? "left-3" : "right-3"
      }`}
    >
      <Icon className="size-5" />
    </button>
  );
}
