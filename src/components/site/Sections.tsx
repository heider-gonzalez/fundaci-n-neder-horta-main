import { ArrowRight, ArrowUp, ArrowUpRight, CalendarDays, Gift, HandHeart, Handshake, MapPin, MessageCircle, Package, Users } from "lucide-react";
import hero from "@/assets/hero-kids-field.jpg";
import pBaseball from "@/assets/program-baseball.jpg";
import pBasket from "@/assets/program-basketball.jpg";
import pValues from "@/assets/program-values.jpg";
import pEdu from "@/assets/program-education.jpg";
import pVolley from "@/assets/program-volleyball.jpg";
import logo from "@/assets/fundeha-logo.png";
import nederBateo from "@/assets/neder-bateo.webp";
import nederAstros from "@/assets/neder-astros.webp";
import nederBolivar from "@/assets/neder-bolivar.png";
import flyerNavidad from "@/assets/flyer-navidad.webp";
import flyerVelitas from "@/assets/flyer-velitas.png";
import flyerAfiliaciones from "@/assets/flyer-afiliaciones.png";
import flyerDonar from "@/assets/flyer-donar.webp";
import flyerFundacion from "@/assets/flyer-fundacion.png";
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
      <img src={hero} alt="Niños y jóvenes jugando fútbol al atardecer en Cartagena" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-deep via-navy-deep/80 to-navy/20" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-deep via-transparent to-transparent" />
      <span aria-hidden className="pointer-events-none absolute -right-6 top-20 font-display text-[16rem] text-outline md:text-[26rem]">33</span>
      <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-32 lg:px-8 lg:pb-28">
        <Reveal>
          <Eyebrow light>Cartagena · Colombia</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-5xl sm:text-7xl lg:text-8xl">
            El deporte <span className="text-red">transforma</span> vidas.
            <span className="mt-2 block text-3xl sm:text-5xl lg:text-6xl">Juntos construimos oportunidades.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-on-navy-muted sm:text-xl">
            Promovemos el desarrollo integral de niños y jóvenes a través del deporte, la educación y la inclusión, creando oportunidades para crecer, aprender y soñar.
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
    <section id="nosotros" className="relative overflow-hidden bg-background py-24 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-12 lg:px-8">
        <Reveal className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
            <img src={nederBateo} alt="Neder Horta al bate en su etapa como beisbolista" loading="lazy" className="size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-8 -right-6 w-2/5 overflow-hidden rounded-sm border-8 border-background shadow-2xl lg:-right-8">
            <img src={nederAstros} alt="Neder Horta con uniforme de béisbol" loading="lazy" className="aspect-[3/4] size-full object-cover" />
          </div>
          <span className="absolute -left-4 -top-4 bg-red px-6 py-3 font-display text-2xl text-primary-foreground shadow-xl">#33</span>
        </Reveal>
        <div className="lg:col-span-6 lg:pl-12">
          <Reveal>
            <Eyebrow>Nosotros</Eyebrow>
            <h2 className="mt-5 font-display text-5xl text-navy sm:text-6xl lg:text-7xl">
              Más que deporte, <span className="text-red">construimos oportunidades.</span>
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              La Fundación Neder Horta nace de la pasión por el deporte de quien le da su nombre: Neder Horta, beisbolista cartagenero. Hoy esa pasión se convierte en una herramienta para fomentar el desarrollo, la integración, el aprendizaje y el bienestar de niños y jóvenes de Cartagena.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              A través del béisbol, el fútbol, el baloncesto y el voleibol, acompañamos a cada participante para que crezca con disciplina, trabajo en equipo y confianza en sí mismo.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <blockquote className="relative mt-12 border-l-4 border-red bg-navy p-8 text-on-navy sm:p-10">
              <span aria-hidden className="absolute -top-6 right-6 font-display text-8xl text-red">“</span>
              <p className="font-display text-3xl normal-case sm:text-4xl">Creemos que cada niño merece la oportunidad de descubrir su potencial.</p>
              <footer className="mt-4 text-sm uppercase tracking-widest text-gold">Fundación Neder Horta</footer>
            </blockquote>
          </Reveal>
          <Reveal delay={250}>
            <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {["Béisbol", "Fútbol", "Baloncesto", "Voleibol"].map((s) => (
                <li key={s} className="border-t-2 border-navy pt-3 font-display text-xl text-navy">{s}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-12 overflow-hidden rounded-sm bg-gradient-to-br from-navy-deep to-navy p-8 shadow-2xl">
              <div className="flex items-center gap-2">
                <span className="text-3xl">🏆</span>
                <h3 className="font-display text-2xl text-on-navy">Neder Horta: Una trayectoria ganadora</h3>
              </div>
              <p className="mt-3 text-lg text-on-navy-muted italic">"El equipo que dirijo, el equipo que llevo a la final."</p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="flex items-center gap-4 rounded-sm bg-navy/50 p-4 transition-all hover:bg-navy hover:scale-105">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-red text-primary-foreground shadow-lg">
                    <span className="font-display text-3xl font-bold">14</span>
                  </div>
                  <div>
                    <p className="font-display text-xl text-on-navy">Años en MLB</p>
                    <p className="text-sm text-on-navy-muted">Scout profesional</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-sm bg-navy/50 p-4 transition-all hover:bg-navy hover:scale-105">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-red text-primary-foreground shadow-lg">
                    <span className="font-display text-3xl font-bold">4</span>
                  </div>
                  <div>
                    <p className="font-display text-xl text-on-navy">Títulos</p>
                    <p className="text-sm text-on-navy-muted">4 de 8 finales ganadas</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-sm bg-navy/50 p-4 transition-all hover:bg-navy hover:scale-105">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-gold text-navy-deep shadow-lg">
                    <span className="text-3xl">🇨🇴</span>
                  </div>
                  <div>
                    <p className="font-display text-xl text-on-navy">Selección Colombia</p>
                    <p className="text-sm text-on-navy-muted">Oro Panamericanos 2023</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-sm bg-navy/50 p-4 transition-all hover:bg-navy hover:scale-105">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-gold text-navy-deep shadow-lg">
                    <span className="text-3xl">⭐</span>
                  </div>
                  <div>
                    <p className="font-display text-xl text-on-navy">Etiqueta Ganador</p>
                    <p className="text-sm text-on-navy-muted">Mánager del Año 2011-2012</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const PROGRAMS = [
  { n: "01", emoji: "⚽", title: "Formación deportiva", text: "Entrenamiento en béisbol, fútbol, baloncesto y voleibol con enfoque en técnica, disciplina y juego limpio.", img: pBaseball },
  { n: "02", emoji: "🏀", title: "Recreación y actividad física", text: "Espacios seguros para moverse, jugar y disfrutar del deporte como parte de una vida sana.", img: pBasket },
  { n: "03", emoji: "🏆", title: "Habilidades y valores", text: "Liderazgo, respeto, trabajo en equipo y superación aprendidos dentro y fuera de la cancha.", img: pValues },
  { n: "04", emoji: "🤝", title: "Inclusión y participación", text: "Un lugar para todos: niñas, niños y jóvenes participando sin importar su condición.", img: pVolley },
  { n: "05", emoji: "📚", title: "Educación integral", text: "Acompañamiento escolar y formación personal que complementan el camino deportivo.", img: pEdu },
];

export function Programs() {
  return (
    <section id="programas" className="court-lines relative bg-navy-deep py-24 text-on-navy lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <Eyebrow light>Áreas de impacto</Eyebrow>
            <h2 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl">El deporte como <span className="text-red">punto de partida</span></h2>
          </div>
          <p className="text-lg text-on-navy-muted">Estas son las áreas de enfoque con las que trabajamos el desarrollo de cada niño y joven. Su contenido se irá actualizando a medida que la fundación confirme sus programas oficiales.</p>
        </Reveal>
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {PROGRAMS.map((p, i) => (
            <Reveal key={p.n} delay={i * 80} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <article className="group relative h-[26rem] overflow-hidden rounded-sm shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <img src={p.img} alt={p.title} loading="lazy" width={1024} height={1280} className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-linear-to-t from-navy-deep via-navy-deep/50 to-transparent transition-all duration-300 group-hover:from-navy-deep/90" />
                <span className="absolute right-5 top-4 font-display text-6xl text-outline transition-transform duration-300 group-hover:scale-110">{p.n}</span>
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <span className="text-3xl transition-transform duration-300 group-hover:scale-125" aria-hidden>{p.emoji}</span>
                  <h3 className="mt-3 font-display text-3xl transition-colors duration-300 group-hover:text-red">{p.title}</h3>
                  <p className="mt-3 max-h-0 overflow-hidden text-on-navy-muted opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100 max-lg:max-h-40 max-lg:opacity-100">{p.text}</p>
                  <span className="mt-4 block h-1 w-12 bg-red transition-all duration-500 group-hover:w-full" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const ACTIVITIES = [
  { tag: "Inscripciones", date: "Afiliaciones abiertas", title: "¡Inscribe a tu hijo hoy!", text: "Abrimos cupos para béisbol, fútbol, baloncesto y voleibol. Cupos limitados: únete a la familia FUNDEHA.", img: flyerAfiliaciones, msg: "Hola, quiero inscribir a mi hijo/a en la Fundación Neder Horta." },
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
    { src: hero, alt: "Niños jugando fútbol", caption: "Fútbol en comunidad", className: "col-span-2 row-span-2" },
    { src: nederBolivar, alt: "Neder Horta con el uniforme de Bolívar", caption: "Neder Horta · Bolívar", className: "row-span-2" },
    { src: pBaseball, alt: "Entrenamiento de béisbol", caption: "Béisbol" },
    { src: pBasket, alt: "Baloncesto al atardecer", caption: "Baloncesto" },
    { src: flyerNavidad, alt: "Flyer Jornada Navideña", caption: "Jornada navideña" },
    { src: pValues, alt: "Equipo unido", caption: "Trabajo en equipo", className: "col-span-2" },
    { src: pVolley, alt: "Voleibol en arena", caption: "Voleibol" },
    { src: pEdu, alt: "Apoyo escolar", caption: "Educación" },
    { src: flyerFundacion, alt: "Banner Fundación Neder Horta", caption: "Educación, deporte e inclusión", className: "col-span-2" },
  ];
  return (
    <section id="galeria" className="bg-muted py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <Eyebrow>Galería</Eyebrow>
          <h2 className="mt-5 font-display text-5xl text-navy sm:text-6xl lg:text-7xl">Momentos que <span className="text-red">nos inspiran</span></h2>
        </Reveal>
        <Reveal className="mt-12"><Gallery items={items} /></Reveal>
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
