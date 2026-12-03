import { Trophy, Star, Award, ChevronRight, Flame } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import nederBatting from "@/assets/neder-batting.jpg";
import nederUniform from "@/assets/neder-astros-uniform.jpg";
import nederBolivar2 from "@/assets/neder-bolivar2.jpg";

// SVG mini-bandera de Colombia (amarillo, azul, rojo)
function FlagCO({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 3 2" className={className} aria-hidden>
      <rect width="3" height="2" fill="#CE1126" />
      <rect width="3" height="1.33" fill="#003893" />
      <rect width="3" height="0.67" fill="#FCD116" />
    </svg>
  );
}

// ─── Tipos de era ────────────────────────────────────────────────────
interface Era {
  num: string;
  label: string;
  color: string;
  icon: React.ReactNode;
  title: string;
  items: string[];
}

const ERAS: Era[] = [
  {
    num: "01",
    label: "Etapa 1 · Jugador (Ligas Menores)",
    color: "bg-gold text-navy-deep",
    icon: <span className="text-2xl">⚾</span>,
    title: "Ligas Menores en Estados Unidos",
    items: [
      "Firmado como agente libre internacional por la organización de los New York Yankees",
      "Cambiado a la organización de los Houston Astros el 15 de sept. de 1985",
      "3 temporadas en Ligas Menores (1985–1988): Gulf Coast, Asheville y Auburn",
      "Shortstop y Segunda Base · batea y tira a la derecha",
    ],
  },
  {
    num: "02",
    label: "Etapa 2 · Scout / Buscatalentos",
    color: "bg-red text-primary-foreground",
    icon: <Star className="size-6" />,
    title: "Evaluando y descubriendo talento",
    items: [
      "Buscatalentos de los Indios de Cleveland (4 años)",
      "Buscatalentos de los Cardenales de San Luis (10 años)",
      "Labor como scout con los Astros de Houston (Houston Astros)",
      "Trayectoria buscando y formando peloteros en Colombia y el Caribe",
    ],
  },
  {
    num: "03",
    label: "Etapa 3 · Mánager y formador",
    color: "bg-navy text-on-navy",
    icon: <Trophy className="size-6" />,
    title: "El más ganador de Colombia",
    items: [
      "4 títulos en 8 finales disputadas · etiqueta de ganador",
      "Tigres de Cartagena: 3 títulos consecutivos (2004–2007)",
      "Toros de Sincelejo: campeón 4 feb. 2012 · Mánager del Año (2011–2012)",
      "Trayectoria continua en 2013, 2014, 2015, 2016 y 2017 (Caimanes de Barranquilla, 2017) y final Serie de las Américas 2026",
    ],
  },
  {
    num: "04",
    label: "Selección Colombia y Bolívar",
    color: "bg-gold text-navy-deep",
    icon: <FlagCO className="size-7" />,
    title: "Oro en los Juegos Panamericanos 2023",
    items: [
      "Mánager de la Selección Colombia",
      "Medalla de Oro · Juegos Panamericanos Chile 2023",
      "Bronce en el Mundial Sub-23 · 2021",
      "Campeón Premundial Sub-23 Managua 2023 · 6 victorias seguidas, final 1-0 a Nicaragua",
    ],
  },
];

// ─── Stats hero ───────────────────────────────────────────────────────
const STATS = [
  { value: "1964", label: "Cartagena", sub: "Año de nacimiento" },
  { value: "14+", label: "Años de scout", sub: "Buscatalentos profesional" },
  { value: "4", label: "Títulos", sub: "4 de 8 finales ganadas" },
  { value: "🥇", label: "Panamericanos", sub: "Chile 2023" },
];

// ─── Componente principal ─────────────────────────────────────────────
export function NederHortaSection() {
  return (
    <section id="neder-horta" className="bg-navy-deep text-on-navy overflow-hidden">

      {/* ══ HERO PORTRAIT ══════════════════════════════════════════════ */}
      <div className="relative min-h-[85vh] flex items-end">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={nederUniform}
            alt="Neder Horta posando con uniforme de los Houston Astros"
            className="size-full object-cover object-top"
            loading="lazy"
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/30 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-32 lg:px-8">
          <Reveal>
            <Eyebrow light>El hombre detrás de la fundación</Eyebrow>
            <h2 className="mt-6 font-display text-6xl sm:text-8xl lg:text-[7rem] leading-none">
              Neder<br />
              <span className="text-red">Horta</span>
            </h2>
            <p className="mt-5 max-w-xl text-xl text-on-navy-muted leading-relaxed">
              Nacido en Cartagena en 1964. Pelotero profesional en Ligas Menores,
              buscatalentos de béisbol, mánager campeón y hoy el motor de la fundación
              que forma nuevas generaciones.
            </p>

            {/* Quote */}
            <blockquote className="mt-8 border-l-4 border-red pl-6">
              <p className="font-display text-2xl sm:text-3xl italic">
                "El equipo que dirijo, el equipo que llevo a la final."
              </p>
            </blockquote>

            {/* Quick stats */}
            <div className="mt-10 flex flex-wrap gap-6">
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-display text-5xl text-red">{s.value}</p>
                  <p className="font-semibold uppercase tracking-widest text-sm text-on-navy">{s.label}</p>
                  <p className="text-xs text-on-navy-muted">{s.sub}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Bottom red line */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-red to-gold" />
      </div>

      {/* ══ TIMELINE DE ERAS ══════════════════════════════════════════ */}
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-36">
        <Reveal>
          <Eyebrow light>Una carrera sin igual</Eyebrow>
          <h3 className="mt-5 font-display text-5xl sm:text-6xl">
            Cuatro eras, <span className="text-red">un solo campeón</span>
          </h3>
          <p className="mt-5 max-w-2xl text-lg text-on-navy-muted">
            De las Ligas Menores en Estados Unidos a su labor como buscatalentos y su etapa como
            mánager y formador en Colombia: una vida entera dedicada al diamante.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {ERAS.map((era, i) => (
            <Reveal key={era.num} delay={i * 100}>
              <article className="group relative overflow-hidden rounded-sm border border-on-navy/10 bg-navy/40 p-8 transition-all duration-300 hover:bg-navy hover:shadow-2xl hover:-translate-y-1">
                {/* Number watermark */}
                <span className="absolute -right-2 -top-4 font-display text-8xl text-on-navy/5 select-none">
                  {era.num}
                </span>

                {/* Header */}
                <div className="flex items-center gap-4">
                  <span className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full ${era.color} shadow-lg`}>
                    {era.icon}
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-gold">{era.label}</span>
                    <h4 className="font-display text-xl text-on-navy group-hover:text-red transition-colors">{era.title}</h4>
                  </div>
                </div>

                {/* Items */}
                <ul className="mt-6 space-y-3">
                  {era.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-on-navy-muted">
                      <ChevronRight className="mt-0.5 size-4 shrink-0 text-red" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* ══ FOTOS GALERÍA 3-COL ════════════════════════════════════════ */}
      <div className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Foto 1 – posando uniforme Astros */}
            <div className="relative h-[420px] overflow-hidden rounded-sm">
              <img
                src={nederUniform}
                alt="Neder Horta posando con uniforme Astros y bate"
                className="size-full object-cover object-top transition duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-sm bg-red px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">
                Houston Astros · 1985
              </span>
            </div>

            {/* Foto 2 – en juego (acción) */}
            <div className="relative h-[420px] overflow-hidden rounded-sm">
              <img
                src={nederBatting}
                alt="Neder Horta en posición de bateo en partido oficial"
                className="size-full object-cover object-[center_20%] transition duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-sm bg-navy px-3 py-1 text-xs font-bold uppercase tracking-widest text-gold">
                En el diamante
              </span>
            </div>

            {/* Foto 3 – uniforme Bolívar */}
            <div className="relative h-[420px] overflow-hidden rounded-sm">
              <img
                src={nederBolivar2}
                alt="Neder Horta con uniforme de Bolívar"
                className="size-full object-cover object-[center_10%] transition duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-sm bg-gold px-3 py-1 text-xs font-bold uppercase tracking-widest text-navy-deep">
                Selección Bolívar
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ══ LOGROS CLAVE (HORIZONTAL SCROLLABLE CARDS) ═══════════════ */}
      <div className="bg-navy py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <Flame className="size-6 text-red" />
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Palmarés completo</span>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "🏆",
                title: "3 títulos seguidos",
                sub: "Tigres de Cartagena",
                years: "2004 · 2005 · 2006",
                color: "border-gold",
              },
              {
                icon: "🏆",
                title: "Campeón",
                sub: "Toros de Sincelejo",
                years: "4 feb. 2012 · 5-3 a Leones",
                color: "border-red",
              },
              {
                icon: "🥇",
                title: "Oro Panamericanos",
                sub: "Selección Colombia",
                years: "Santiago de Chile 2023",
                color: "border-gold",
              },
              {
                icon: "🌎",
                title: "Premundial Sub-23",
                sub: "Managua, Nicaragua",
                years: "2023 · 6-0 en la ronda",
                color: "border-red",
              },
              {
                icon: "🎖️",
                title: "Mánager del Año",
                sub: "Liga Colombiana",
                years: "Temporada 2011-2012",
                color: "border-gold",
              },
              {
                icon: "⭐",
                title: "Buscatalentos",
                sub: "Cleveland · San Luis · Houston",
                years: "Scout profesional de béisbol",
                color: "border-red",
              },
              {
                icon: "⚾",
                title: "2013 – 2017",
                sub: "Trayectoria profesional y formativa",
                years: "Incluyendo dirección de Caimanes (2017)",
                color: "border-gold",
              },
              {
                icon: "🥉",
                title: "Bronce Mundial Sub-23",
                sub: "Selección Colombia",
                years: "México 2021",
                color: "border-gold",
              },
              {
                icon: "🌟",
                title: "Mejor entrenador",
                sub: "Departamento Bolívar",
                years: "2021",
                color: "border-red",
              },
            ].map((a) => (
              <Reveal key={a.title + a.sub}>
                <div className={`group border-l-4 ${a.color} bg-navy-deep/60 p-5 transition hover:bg-navy-deep`}>
                  <span className="text-3xl">{a.icon}</span>
                  <p className="mt-3 font-display text-xl text-on-navy group-hover:text-red transition-colors">{a.title}</p>
                  <p className="text-sm font-semibold text-gold">{a.sub}</p>
                  <p className="mt-1 text-xs text-on-navy-muted">{a.years}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ══ LEGADO / CTA ═════════════════════════════════════════════ */}
      <div className="relative overflow-hidden py-24 lg:py-32">
        {/* Background collage */}
        <div className="absolute inset-0">
          <img
            src={nederBolivar2}
            alt="Neder Horta con uniforme Bolívar"
            className="size-full object-cover object-top"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-navy-deep/88" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-red/50 bg-red/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-red">
              <Award className="size-4" /> Su legado vive en cada niño
            </span>
            <h3 className="mt-8 font-display text-5xl sm:text-6xl lg:text-7xl">
              Equipo que dirige,<br />
              <span className="text-red">equipo que lleva a la final.</span>
            </h3>
            <p className="mx-auto mt-8 max-w-2xl text-xl text-on-navy-muted leading-relaxed">
              Por eso nació la Fundación Neder Horta: para que los niños y jóvenes de
              Cartagena y Bolívar tengan la misma oportunidad que él tuvo, con
              disciplina, educación y béisbol.
            </p>

            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="#actividades"
                className="inline-flex items-center gap-2 rounded-sm bg-red px-8 py-4 font-bold uppercase tracking-wider text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_var(--red)]"
              >
                Afiliaciones abiertas <ChevronRight className="size-5" />
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-sm border-2 border-on-navy/70 px-8 py-4 font-bold uppercase tracking-wider text-on-navy transition hover:bg-on-navy hover:text-navy-deep"
              >
                Contáctanos
              </a>
            </div>
          </Reveal>
        </div>
      </div>

    </section>
  );
}
