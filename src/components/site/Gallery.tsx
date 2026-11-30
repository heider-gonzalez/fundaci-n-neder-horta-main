import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type GalleryItem = { src: string; alt: string; caption: string; className?: string };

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
      <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4">
        {items.map((it, i) => (
          <button
            key={it.src}
            type="button"
            onClick={() => setIndex(i)}
            className={cn("group relative overflow-hidden rounded-sm bg-navy focus-visible:outline-2 focus-visible:outline-red", it.className)}
            aria-label={`Ampliar: ${it.caption}`}
          >
            <img src={it.src} alt={it.alt} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-linear-to-t from-navy-deep/85 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
            <span className="absolute bottom-3 left-3 right-3 text-left text-sm font-semibold uppercase tracking-wider text-on-navy">
              {it.caption}
            </span>
          </button>
        ))}
      </div>
      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.caption} className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-deep/95 p-4" onClick={close}>
          <img src={current.src} alt={current.alt} className="max-h-[85vh] max-w-full rounded-sm object-contain shadow-2xl" onClick={(e) => e.stopPropagation()} />
          <p className="absolute bottom-6 left-0 right-0 text-center text-sm uppercase tracking-widest text-on-navy">{current.caption}</p>
          <button type="button" aria-label="Cerrar" onClick={close} className="absolute right-4 top-4 inline-flex size-12 items-center justify-center rounded-full bg-on-navy/10 text-on-navy hover:bg-red">
            <X />
          </button>
          <button type="button" aria-label="Anterior" onClick={(e) => { e.stopPropagation(); move(-1); }} className="absolute left-3 inline-flex size-12 items-center justify-center rounded-full bg-on-navy/10 text-on-navy hover:bg-red">
            <ChevronLeft />
          </button>
          <button type="button" aria-label="Siguiente" onClick={(e) => { e.stopPropagation(); move(1); }} className="absolute right-3 inline-flex size-12 items-center justify-center rounded-full bg-on-navy/10 text-on-navy hover:bg-red">
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}
