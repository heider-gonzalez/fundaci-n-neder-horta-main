import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type GalleryItem = {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
};

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const move = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, move]);

  const current = index === null ? undefined : items[index];

  return (
    <>
      <div className="grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-4">
        {items.map((it, i) => (
          <button
            key={it.src}
            type="button"
            onClick={() => setIndex(i)}
            className={cn("group relative overflow-hidden rounded-sm bg-navy focus-visible:outline-2 focus-visible:outline-red", it.className)}
            aria-label={it.caption ? `Ampliar: ${it.caption}` : `Ampliar fotografía ${i + 1}`}
          >
            <img
              src={it.src}
              alt={it.alt}
              loading="lazy"
              className={cn("size-full object-cover object-top transition duration-700 group-hover:scale-105", it.imgClassName)}
            />
            <span className="absolute inset-0 bg-linear-to-t from-navy-deep/85 via-navy-deep/10 to-transparent opacity-75 transition group-hover:opacity-95" />
            {it.caption && (
              <span className="absolute bottom-3 left-3 right-3 text-left text-xs font-semibold uppercase tracking-wider text-on-navy sm:text-sm">
                {it.caption}
              </span>
            )}
          </button>
        ))}
      </div>
      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.caption || current.alt} className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-deep/95 p-4 sm:p-8" onClick={close}>
          <img src={current.src} alt={current.alt} className="max-h-[82vh] max-w-full rounded-sm object-contain shadow-2xl" onClick={(e) => e.stopPropagation()} />
          <div className="absolute bottom-5 left-4 right-4 text-center">
            {current.caption && <p className="text-sm font-semibold uppercase tracking-widest text-on-navy">{current.caption}</p>}
            <p className="mt-1 text-xs uppercase tracking-widest text-on-navy-muted">{(index ?? 0) + 1} / {items.length}</p>
          </div>
          <button type="button" aria-label="Cerrar" onClick={close} className="absolute right-4 top-4 inline-flex size-12 items-center justify-center rounded-full bg-on-navy/10 text-on-navy transition hover:bg-red">
            <X />
          </button>
          <button type="button" aria-label="Anterior" onClick={(e) => { e.stopPropagation(); move(-1); }} className="absolute left-3 inline-flex size-12 items-center justify-center rounded-full bg-on-navy/10 text-on-navy transition hover:bg-red">
            <ChevronLeft />
          </button>
          <button type="button" aria-label="Siguiente" onClick={(e) => { e.stopPropagation(); move(1); }} className="absolute right-3 inline-flex size-12 items-center justify-center rounded-full bg-on-navy/10 text-on-navy transition hover:bg-red">
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}
