import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { About, Activities, BackToTop, Contact, Footer, GallerySection, Help, Hero, Programs, WhatsAppFloat, NederHortaSection } from "@/components/site/Sections";

const TITLE = "Fundación Neder Horta — Educación, deporte e inclusión | Cartagena";
const DESC = "Fundación de Cartagena que usa el deporte para transformar vidas: formación en béisbol, fútbol, baloncesto y voleibol, educación e inclusión para niños y jóvenes.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <NederHortaSection />
        <Programs />
        <Activities />
        <GallerySection />
        <Help />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <BackToTop />
    </>
  );
}
