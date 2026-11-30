import { ArrowRight, ArrowUp, ArrowUpRight, CalendarDays, Gift, HandHeart, Handshake, Heart, MapPin, MessageCircle, Package, Users } from "lucide-react";
export { NederHortaSection } from "./NederHorta";
import hero from "@/assets/hero-baseball.jpg";
import pBaseball from "@/assets/program-baseball.jpg";
import logo from "@/assets/fundeha-logo.png";
import nederBateo from "@/assets/neder-astros-full.jpg";
import flyerNavidad from "@/assets/flyer-navidad.webp";
import flyerVelitas from "@/assets/flyer-velitas.png";
import flyerAfiliaciones from "@/assets/flyer-afiliaciones.png";
import flyerDonar from "@/assets/flyer-donar.webp";
import gEquipoInicios from "@/assets/galeria-equipo-inicios.jpg";
import gAstrosCard from "@/assets/galeria-astros-card.jpg";
import gHorta33 from "@/assets/galeria-horta-33.jpg";
import gBolivarEquipo from "@/assets/galeria-bolivar-equipo.jpg";
import gTigresAbrazo from "@/assets/galeria-tigres-abrazo.jpg";
import gWbscMexico from "@/assets/galeria-wbsc-mexico.jpg";
import gColombiaEmocion from "@/assets/galeria-tigres-himno.jpg";
import gTigresCampo from "@/assets/galeria-colombia-emocion.jpg";
import gDeportista2021 from "@/assets/galeria-tigres-campo.jpg";
import gTigresHimno from "@/assets/galeria-deportista-2021.jpg";
import gBolivarJoven from "@/assets/galeria-bolivar-joven.jpg";
import gPanamCampeones from "@/assets/galeria-panam-campeones.jpg";
import gPremiosAltius from "@/assets/galeria-premios-altius.jpg";
import gAnilloCardinals from "@/assets/galeria-anillo-cardinals.jpg";
import gAnilloDetalle from "@/assets/galeria-anillo-horta-detalle.jpg";
import gAnilloAstros from "@/assets/galeria-anillo-astros.jpg";
import gAnillosHorta from "@/assets/galeria-anillos-horta.jpg";
import mencionBatboy from "@/assets/mencion-batboy.jpg";
import { Eyebrow, Reveal } from "./Reveal";
import { Gallery } from "./Gallery";
import { ContactForm } from "./ContactForm";
import { ADDRESS, MAPS_URL, NAV, SOCIALS, WHATSAPP_DISPLAY, whatsappLink } from "./data";
import { useEffect, useState } from "react";

const btnRed = "inline-flex items-center justify-center gap-2 rounded-sm bg-red px-7 py-4 font-bold uppercase tracking-wider text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_var(--red)]";
const btnGhost = "inline-flex items-center justify-center gap-2 rounded-sm border-2 border-on-navy/70 px-7 py-4 font-bold uppercase tracking-wider text-on-navy transition hover:bg-on-navy hover:text-navy-deep";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-navy-deep text-on-navy">
      <img src={hero} alt="Joven pelotero practicando béisbol al atardecer en Cartagena" width={1920} height={1080} fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover object-[75%_center]" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-deep via-navy-deep/80 to-navy/20" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-deep via-transparent to-transparent" />
      <span aria-hidden className="pointer-events-none absolute -right-6 top-20 font-display text-[16rem] text-outline md:text-[26rem]">33</span>
      <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-32 lg:px-8 lg:pb-28">
        <Reveal>
          <Eyebrow light>Cartagena · Béisbol y formación</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-5xl sm:text-7xl lg:text-8xl">
            El béisbol <span className="text-red">transforma</span> vidas.
            <span className="mt-2 block text-3xl sm:text-5xl lg:text-6xl">Formando talento, disciplina y futuro.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-on-navy-muted sm:text-xl">
            Acompañamos el desarrollo de niños y jóvenes en Cartagena a través del béisbol, la disciplina y los valores, inspirados en el legado de Néder Horta.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#nosotros" className={btnRed}>Conoce nuestra fundación <ArrowRight className="size-5" /></a>
            <a href="#ayudar" className={btnGhost}>Quiero ayudar</a>
          </div>
        </Reveal>
      </div>
      <div className="absolute bottom-0 left-0 h-1.5 w-full bg-linear-to-r from-red via-red to-navy" />
    </section>
  );
}

export function About() {
  return (
    <section id="nosotros" className="relative overflow-x-clip bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">

          {/* ── Imagen (sticky en desktop para evitar espacio vacío) ── */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <Reveal className="relative">
              <div className="relative aspect-[3/4] max-h-[600px] w-full overflow-hidden rounded-sm shadow-2xl">
                <img src={nederBateo} alt="Neder Horta con uniforme de los Astros sosteniendo un bate" loading="lazy" className="size-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-on-navy">
                  <p className="text-xs font-bold uppercase tracking-widest text-gold">Ligas Menores · 1985</p>
                  <p className="mt-1 font-display text-2xl">Neder Horta · Org. Houston Astros</p>
                </div>
              </div>
              <span className="absolute -left-3 -top-3 bg-red px-5 py-2.5 font-display text-2xl text-primary-foreground shadow-xl">#33</span>
            </Reveal>
          </div>

          {/* ── Texto ── */}
          <div className="flex flex-col gap-7 lg:col-span-7">
            <Reveal>
              <Eyebrow>Nosotros</Eyebrow>
              <h2 className="mt-4 font-display text-4xl text-navy sm:text-5xl lg:text-6xl">
                Más que deporte, <span className="text-red">construimos oportunidades.</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                La Fundación Neder Horta nace de la pasión y trayectoria de quien le da su nombre: Néder Horta, beisbolista, scout y mánager cartagenero. Hoy el béisbol es el eje central con el que impulsamos el desarrollo deportivo, la disciplina y el bienestar de niños y jóvenes de Cartagena.
              </p>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                A través de procesos de formación en el diamante y el acompañamiento en valores, preparamos a cada participante para crecer con carácter, trabajo en equipo y confianza en sí mismo, complementando nuestra labor con semilleros en otras disciplinas.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <blockquote className="relative border-l-4 border-red bg-navy p-7 text-on-navy">
                <span aria-hidden className="absolute -top-5 right-5 font-display text-7xl leading-none text-red">“</span>
                <p className="font-display text-2xl normal-case sm:text-3xl">Creemos que cada niño merece la oportunidad de descubrir su potencial.</p>
                <footer className="mt-3 text-sm uppercase tracking-widest text-gold">Fundación Neder Horta</footer>
              </blockquote>
            </Reveal>
            <Reveal delay={180}>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {["Béisbol formativo", "Disciplina", "Valores", "Oportunidades"].map((s) => (
                  <li key={s} className="border-t-2 border-navy pt-3 font-display text-lg text-navy">{s}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={240}>
              <div className="rounded-sm bg-gradient-to-br from-navy-deep to-navy p-6 shadow-xl">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🏆</span>
                  <div>
                    <h3 className="font-display text-xl text-on-navy">Neder Horta: El hombre campeón</h3>
                    <p className="text-xs text-on-navy-muted">Ligas Menores · Buscatalentos · Mánager · Colombia</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    { n: "14+", label: "Años scout", color: "bg-red text-primary-foreground" },
                    { n: "4", label: "Títulos", color: "bg-red text-primary-foreground" },
                    { n: "🥇", label: "Panam.", color: "bg-gold text-navy-deep" },
                    { n: "8", label: "Finales", color: "bg-gold text-navy-deep" },
                  ].map((s) => (
                    <div key={s.label} className={`flex flex-col items-center rounded-sm ${s.color} p-3 text-center`}>
                      <span className="font-display text-2xl font-bold leading-none">{s.n}</span>
                      <span className="mt-1 text-[0.6rem] font-bold uppercase tracking-widest opacity-90">{s.label}</span>
                    </div>
                  ))}
                </div>
                <a href="#neder-horta" className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gold transition-colors hover:text-on-navy">
                  Ver trayectoria completa <ArrowRight className="size-4" />
                </a>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}

const BASEBALL_PILLARS = [
  {
    n: "01",
    title: "Formación y entrenamiento",
    text: "Procesos de iniciación y desarrollo técnico en el diamante para niños y jóvenes, fortaleciendo fundamentos, constancia y juego limpio.",
  },
  {
    n: "02",
    title: "Talento, disciplina y valores",
    text: "Formamos personas íntegras: respeto, liderazgo, trabajo en equipo y superación personal dentro y fuera del terreno de juego.",
  },
  {
    n: "03",
    title: "Acompañamiento e implementos",
    text: "Guía cercana de entrenadores y gestión de implementos y espacios deportivos para que ningún niño se quede sin la oportunidad de practicar.",
  },
  {
    n: "04",
    title: "El legado de Néder Horta",
    text: "La experiencia de toda una vida en el béisbol profesional y formativo puesta al servicio de las nuevas generaciones de Cartagena y Bolívar.",
  },
];

export function Programs() {
  return (
    <section id="programas" className="court-lines relative bg-navy-deep py-24 text-on-navy lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <Eyebrow light>Programa principal</Eyebrow>
            <h2 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl">
              El béisbol como <span className="text-red">escuela de vida</span>
            </h2>
          </div>
          <p className="text-lg text-on-navy-muted">
            Nuestro eje central es la formación de niños y jóvenes a través del béisbol: un camino de disciplina, acompañamiento y oportunidades reales de crecimiento personal.
          </p>
        </Reveal>

        {/* ── Programa principal: Béisbol ── */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
              <img
                src={pBaseball}
                alt="Entrenador acompañando a un niño en práctica de béisbol en Cartagena"
                loading="lazy"
                width={1024}
                height={1280}
                className="size-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy-deep/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="inline-block bg-red px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">
                  Eje principal
                </span>
                <p className="mt-3 font-display text-3xl text-on-navy">Formación en béisbol</p>
                <p className="mt-1 text-sm text-on-navy-muted">Disciplina · Talento · Valores</p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-2">
              {BASEBALL_PILLARS.map((item, i) => (
                <Reveal key={item.n} delay={i * 80}>
                  <article className="h-full border-t-2 border-red/70 bg-navy/45 p-6 transition-colors hover:bg-navy/75">
                    <span className="font-display text-3xl text-gold">{item.n}</span>
                    <h3 className="mt-3 font-display text-2xl text-on-navy">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-on-navy-muted">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal delay={280}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappLink("Hola, quiero conocer más sobre la formación en béisbol de la Fundación Neder Horta.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnRed}
                >
                  Conocer sobre inscripciones <ArrowRight className="size-5" />
                </a>
                <a href="#ayudar" className={btnGhost}>
                  Apoyar con implementos
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ── Bloque secundario discreto: Otros semilleros deportivos ── */}
        <Reveal delay={150}>
          <div className="mt-20 border-t border-on-navy/15 pt-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                  El deporte también abre caminos
                </p>
                <h3 className="mt-2 font-display text-3xl text-on-navy sm:text-4xl">
                  Otros semilleros deportivos
                </h3>
                <p className="mt-3 text-base leading-relaxed text-on-navy-muted">
                  Conservando la esencia multideportiva de nuestro escudo, la fundación también acompaña semilleros complementarios como espacios de recreación, inclusión y formación en valores para niños y jóvenes.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {["Fútbol", "Baloncesto", "Voleibol"].map((sport) => (
                  <span
                    key={sport}
                    className="rounded-sm border border-on-navy/20 bg-navy/40 px-4 py-2 text-xs font-bold uppercase tracking-widest text-on-navy-muted"
                  >
                    {sport}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const ACTIVITIES = [
  { tag: "Inscripciones", date: "Afiliaciones abiertas", title: "¡Inscribe a tu hijo hoy!", text: "Abrimos cupos principalmente en béisbol, junto a nuestros semilleros deportivos. Únete a la familia FUNDEHA.", img: flyerAfiliaciones, msg: "Hola, quiero inscribir a mi hijo/a en la Fundación Neder Horta." },
  { tag: "Jornada solidaria", date: "Navidad", title: "Jornada Navideña: ¡Regalemos sonrisas!", text: "Una jornada para entregar regalos a nuestros niños. Únete, dona un regalo y haz feliz a un niño esta Navidad.", img: flyerNavidad, msg: "Hola, quiero donar un regalo para la Jornada Navideña." },
  { tag: "Encuentro comunitario", date: "7 de diciembre", title: "Día de Velitas", text: "Celebramos en comunidad una de las tradiciones más queridas, junto a las familias de la fundación.", img: flyerVelitas, msg: "Hola, quiero más información sobre el Día de Velitas." },
  { tag: "Campaña", date: "Todo el año", title: "¡Gracias por donar!", text: "Cada aporte se convierte en implementos, actividades y oportunidades. Tu ayuda cambia vidas.", img: flyerDonar, msg: "Hola, quiero hacer una donación a la Fundación Neder Horta." },
];

export function Activities() {
  const [first, ...rest] = ACTIVITIES;
  return (
    <section id="actividades" className="bg-background py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Actividades y eventos</Eyebrow>
            <h2 className="mt-5 font-display text-5xl text-navy sm:text-6xl lg:text-7xl">Lo que vivimos <span className="text-red">en comunidad</span></h2>
          </div>
          <a href={whatsappLink("Hola, quiero conocer las próximas actividades de la fundación.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold uppercase tracking-wider text-navy hover:text-red">
            Próximas actividades <ArrowUpRight className="size-5" />
          </a>
        </Reveal>
        {first && (
          <Reveal className="mt-14">
            <article className="grid overflow-hidden rounded-sm bg-navy text-on-navy lg:grid-cols-2">
              <img src={first.img} alt={first.title} loading="lazy" className="aspect-square size-full object-cover" />
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <span className="w-fit bg-red px-3 py-1 text-xs font-bold uppercase tracking-widest">{first.tag}</span>
                <p className="mt-6 flex items-center gap-2 text-gold"><CalendarDays className="size-4" /> {first.date}</p>
                <h3 className="mt-3 font-display text-4xl sm:text-5xl">{first.title}</h3>
                <p className="mt-5 text-lg text-on-navy-muted">{first.text}</p>
                <a href={whatsappLink(first.msg)} target="_blank" rel="noopener noreferrer" className={`${btnRed} mt-8 w-fit`}>Conocer más <ArrowRight className="size-5" /></a>
              </div>
            </article>
          </Reveal>
        )}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {rest.map((a, i) => (
            <Reveal key={a.title} delay={i * 100}>
              <article className="group h-full border-b-4 border-navy bg-card transition-all duration-300 hover:-translate-y-2 hover:border-red hover:shadow-xl">
                <div className="overflow-hidden"><img src={a.img} alt={a.title} loading="lazy" className="aspect-square w-full object-cover transition duration-700 group-hover:scale-105" /></div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
                    <span className="text-red transition-colors duration-300 group-hover:scale-110">{a.tag}</span>
                    <span className="text-muted-foreground">{a.date}</span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl text-navy transition-colors duration-300 group-hover:text-red">{a.title}</h3>
                  <p className="mt-3 text-muted-foreground">{a.text}</p>
                  <a href={whatsappLink(a.msg)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-bold uppercase tracking-wider text-navy transition-all duration-300 group-hover:text-red group-hover:translate-x-1">
                    Conocer más <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  const items = [
    { src: gPanamCampeones, alt: "Selección Colombia campeona en torneo Panamericano Sub-23", caption: "Campeones Panam Sub-23 · Colombia", className: "col-span-2 row-span-2", imgClassName: "object-center" },
    { src: gAstrosCard, alt: "Tarjeta de colección de Néder Horta con Auburn Astros en Ligas Menores", caption: "Auburn Astros · Ligas Menores", className: "row-span-2", imgClassName: "object-top" },
    { src: gTigresAbrazo, alt: "Néder Horta abrazando a un jugador con uniforme de Tigres de Cartagena", caption: "Tigres de Cartagena", imgClassName: "object-top" },
    { src: gDeportista2021, alt: "Reconocimiento Deportista del Año 2021 ACORD", caption: "Deportista del Año 2021", imgClassName: "object-[center_15%]" },
    { src: gAnilloCardinals, alt: "Anillo conmemorativo de béisbol en la trayectoria de Néder Horta", caption: "Reconocimientos del béisbol", imgClassName: "object-center" },
    { src: gAnilloAstros, alt: "Anillo conmemorativo de béisbol conservado como recuerdo profesional", caption: "Anillos y recuerdos especiales", imgClassName: "object-center" },
    { src: gAnillosHorta, alt: "Dos anillos conmemorativos de béisbol con el apellido Horta", caption: "Recuerdos de una trayectoria", className: "col-span-2", imgClassName: "object-center" },
    { src: gAnilloDetalle, alt: "Vista lateral de anillo conmemorativo con el apellido Horta grabado", caption: "Momentos que permanecen", className: "col-span-2", imgClassName: "object-center" },
    { src: gBolivarEquipo, alt: "Selección Bolívar posando con su bandera en el terreno de juego", caption: "Selección Bolívar", className: "col-span-2", imgClassName: "object-center" },
    { src: gWbscMexico, alt: "Ceremonia de premiación Mundial Sub-23 WBSC en México", caption: "Mundial Sub-23 · México", className: "col-span-2", imgClassName: "object-[center_20%]" },
    { src: gColombiaEmocion, alt: "Momento emotivo con la Selección Colombia en el terreno", caption: "Pasión por Colombia", className: "col-span-2", imgClassName: "object-[center_20%]" },
    { src: gPremiosAltius, alt: "Néder Horta en los Premios Altius 2023 del Comité Olímpico Colombiano", caption: "Premios Altius 2023", className: "row-span-2", imgClassName: "object-top" },
    { src: gBolivarJoven, alt: "Néder Horta junto a un joven pelotero con uniforme de Bolívar", caption: "Formando nuevas generaciones", className: "row-span-2", imgClassName: "object-top" },
    { src: gTigresCampo, alt: "Néder Horta caminando en el estadio con uniforme de Tigres de Cartagena", caption: "En el diamante · Tigres", imgClassName: "object-top" },
    { src: gTigresHimno, alt: "Néder Horta con uniforme de Tigres de Cartagena sosteniendo su gorra", caption: "Respeto y compromiso", imgClassName: "object-top" },
    { src: gHorta33, alt: "Néder Horta señalando su camiseta número 33", caption: "Camiseta #33", imgClassName: "object-[center_25%]" },
    { src: gEquipoInicios, alt: "Fotografía histórica de equipo juvenil de béisbol en el terreno", caption: "Recuerdos en el terreno", imgClassName: "object-center" },
  ];
  return (
    <section id="galeria" className="bg-muted py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Galería de recuerdos</Eyebrow>
            <h2 className="mt-5 font-display text-5xl text-navy sm:text-6xl lg:text-7xl">
              Trayectoria real en <span className="text-red">el diamante</span>
            </h2>
          </div>
          <p className="max-w-md text-base text-muted-foreground">
            Fotografías reales de campeonatos, reconocimientos y momentos que reflejan una vida dedicada al béisbol. Selecciona cualquier imagen para ampliarla.
          </p>
        </Reveal>

        <Reveal className="mt-12"><Gallery items={items} /></Reveal>

        {/* ── Mención especial en memoria del antiguo batboy ── */}
        <Reveal delay={120}>
          <article className="mt-16 overflow-hidden rounded-sm bg-navy-deep text-on-navy shadow-xl">
            <div className="h-1 w-full bg-linear-to-r from-gold/60 via-gold to-gold/60" />
            <div className="grid items-center gap-8 p-7 sm:p-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-sm overflow-hidden rounded-sm border border-gold/30 shadow-2xl">
                  <img
                    src={mencionBatboy}
                    alt="Néder Horta junto a su antiguo batboy y compañero de camino en el terreno de béisbol"
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="lg:col-span-7">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-gold">
                  <Heart className="size-4 text-gold" aria-hidden /> Mención especial · En memoria
                </p>
                <h3 className="mt-4 font-display text-3xl text-on-navy sm:text-5xl">
                  Un compañero que permanece en el corazón
                </h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-on-navy-muted">
                  Antiguo batboy · Compañero de muchas jornadas
                </p>
                <blockquote className="mt-6 border-l-2 border-gold/60 pl-5 text-lg leading-relaxed text-on-navy/90 italic sm:text-xl">
                  “Hay personas que se vuelven parte de nuestra historia para siempre. Durante muchos años estuvo acompañando a Néder en su camino por el béisbol, compartiendo entrenamientos, jornadas y recuerdos que hoy permanecen intactos. Su presencia, su lealtad y su cariño siguen vivos en cada paso de esta fundación.”
                </blockquote>
                <p className="mt-5 text-sm text-on-navy-muted">
                  Con gratitud y respeto por una amistad que trascendió el diamante.
                </p>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

const WAYS = [
  { icon: HandHeart, title: "Donaciones", text: "Tu aporte económico financia actividades, transporte e implementos.", msg: "Hola, quiero hacer una donación." },
  { icon: Users, title: "Voluntariado", text: "Comparte tu tiempo y talento como entrenador, tutor o apoyo en eventos.", msg: "Hola, quiero ser voluntario/a." },
  { icon: Package, title: "Implementos deportivos", text: "Balones, bates, guantes, uniformes y calzado en buen estado.", msg: "Hola, quiero donar implementos deportivos." },
  { icon: Gift, title: "Regalos y aportes", text: "Haz parte de nuestras jornadas solidarias y navideñas.", msg: "Hola, quiero aportar regalos para las jornadas." },
  { icon: Handshake, title: "Alianzas y patrocinio", text: "Empresas y organizaciones que quieran sumar su marca al cambio.", msg: "Hola, represento una organización y queremos ser aliados." },
];

export function Help() {
  return (
    <section id="ayudar" className="relative overflow-hidden bg-red py-24 text-primary-foreground lg:py-36">
      <span aria-hidden className="pointer-events-none absolute -left-10 bottom-0 font-display text-[18rem] leading-none text-primary-foreground/10 md:text-[28rem]">NH</span>
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em]"><span className="h-0.5 w-10 bg-current" /> Cómo ayudar</p>
          <h2 className="mt-5 font-display text-5xl sm:text-6xl lg:text-8xl">Tú también puedes ser parte del cambio.</h2>
          <p className="mt-6 text-xl text-primary-foreground/85">Cada balón, cada hora y cada aporte abre una puerta para un niño de Cartagena.</p>
        </Reveal>
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {WAYS.map((w, i) => (
            <Reveal key={w.title} delay={i * 80}>
              <a href={whatsappLink(w.msg)} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col bg-navy-deep p-7 text-on-navy transition-all duration-300 hover:-translate-y-2 hover:bg-navy hover:shadow-xl">
                <w.icon className="size-9 text-red transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />
                <h3 className="mt-6 font-display text-2xl transition-colors duration-300 group-hover:text-red">{w.title}</h3>
                <p className="mt-3 flex-1 text-sm text-on-navy-muted">{w.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gold transition-all duration-300 group-hover:translate-x-1">Escríbenos <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <div className="flex flex-col gap-6 border-2 border-dashed border-primary-foreground/40 p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-display text-3xl">Información para donaciones</h3>
              <p className="mt-2 text-primary-foreground/85">Muy pronto publicaremos aquí los medios oficiales para donar. Mientras tanto, escríbenos y te contamos cómo hacerlo.</p>
            </div>
            <a href={whatsappLink("Hola, quiero saber cómo donar a la Fundación Neder Horta.")} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-on-navy px-7 py-4 font-bold uppercase tracking-wider text-navy-deep transition hover:-translate-y-0.5">
              <MessageCircle className="size-5" /> Quiero donar
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contacto" className="bg-background py-24 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <Eyebrow>Contacto</Eyebrow>
          <h2 className="mt-5 font-display text-5xl text-navy sm:text-6xl lg:text-7xl">Hablemos <span className="text-red">hoy</span></h2>
          <p className="mt-6 text-lg text-muted-foreground">¿Quieres inscribir a tu hijo, apoyar o conocer más? Estamos a un mensaje de distancia.</p>
          <ul className="mt-10 space-y-6">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4">
                <span className="inline-flex size-12 shrink-0 items-center justify-center bg-navy text-on-navy transition group-hover:bg-red"><MessageCircle /></span>
                <span><span className="block text-sm uppercase tracking-widest text-muted-foreground">WhatsApp</span><span className="font-display text-3xl text-navy">{WHATSAPP_DISPLAY}</span></span>
              </a>
            </li>
            <li>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4">
                <span className="inline-flex size-12 shrink-0 items-center justify-center bg-navy text-on-navy transition group-hover:bg-red"><MapPin /></span>
                <span><span className="block text-sm uppercase tracking-widest text-muted-foreground">Ubicación</span><span className="text-lg font-semibold text-navy">{ADDRESS}</span></span>
              </a>
            </li>
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            {SOCIALS.map((s) => (
              <a key={s.name} href={s.href} className="rounded-sm border-2 border-navy px-5 py-2 text-sm font-bold uppercase tracking-wider text-navy transition hover:bg-navy hover:text-on-navy">{s.name}</a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="border-t-4 border-red bg-card p-8 shadow-xl sm:p-10">
            <h3 className="font-display text-3xl text-navy">Escríbenos</h3>
            <div className="mt-6"><ContactForm /></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="court-lines bg-navy-deep pt-20 text-on-navy">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-4">
            <img src={logo} alt="Logo Fundación Neder Horta" loading="lazy" width={88} height={88} className="size-22 object-contain" />
            <div>
              <p className="font-display text-3xl">Fundación Neder Horta</p>
              <p className="mt-1 text-gold">Educación, deporte e inclusión</p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-on-navy-muted">Usamos el deporte como herramienta de transformación social para niños y jóvenes de Cartagena.</p>
        </div>
        <nav aria-label="Pie de página">
          <p className="font-display text-xl text-red">Navegación</p>
          <ul className="mt-4 space-y-2">
            {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className="text-on-navy-muted hover:text-on-navy">{n.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <p className="font-display text-xl text-red">Contacto</p>
          <ul className="mt-4 space-y-3 text-on-navy-muted">
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-on-navy">WhatsApp: {WHATSAPP_DISPLAY}</a></li>
            <li>{ADDRESS}</li>
            <li className="flex gap-4 pt-2">{SOCIALS.map((s) => <a key={s.name} href={s.href} className="hover:text-on-navy">{s.name}</a>)}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-on-navy/10 py-6 text-center text-sm text-on-navy-muted">© {new Date().getFullYear()} Fundación Neder Horta (FUNDEHA). Todos los derechos reservados.</div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp" className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-red text-primary-foreground shadow-xl transition-all duration-300 hover:scale-110 animate-[pulse_2s_ease-in-out_infinite]">
      <MessageCircle className="size-7" />
    </a>
  );
}

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Volver arriba"
      className="fixed bottom-5 left-5 z-40 inline-flex size-12 items-center justify-center rounded-full bg-navy text-on-navy shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-red hover:text-primary-foreground md:bottom-20 md:left-10"
    >
      <ArrowUp className="size-5" />
    </button>
  );
}
