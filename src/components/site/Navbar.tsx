import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/fundeha-logo.png";
import { NAV, whatsappLink } from "./data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "bg-navy-deep/95 shadow-lg backdrop-blur-md" : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 lg:px-8" aria-label="Principal">
        <a href="#inicio" className="flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src={logo} alt="Logo Fundación Neder Horta" width={44} height={44} className="size-11 object-contain drop-shadow" />
          <span className="hidden whitespace-nowrap text-on-navy sm:block">
            <span className="block font-display text-xs leading-none tracking-wider">Fundación</span>
            <span className="block font-display text-sm leading-tight text-red">Neder Horta</span>
          </span>
        </a>
        <ul className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className="group relative whitespace-nowrap px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-on-navy/85 transition-colors hover:text-on-navy"
              >
                {n.label}
                <span className="absolute inset-x-2.5 bottom-0.5 h-0.5 origin-left scale-x-0 bg-red transition-transform group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={whatsappLink("Hola, quiero apoyar a la Fundación Neder Horta.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 whitespace-nowrap rounded-sm bg-red px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-8px_var(--red)] md:inline-flex"
          >
            Apoyar la fundación
          </a>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-on-navy xl:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-on-navy/10 xl:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-4">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-3 font-display text-2xl text-on-navy hover:text-red">
                  {n.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href={whatsappLink("Hola, quiero apoyar a la Fundación Neder Horta.")}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-sm bg-red py-4 text-center font-bold uppercase tracking-wider text-primary-foreground"
              >
                Apoyar la fundación
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
