import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { About, Activities, BackToTop, Contact, Footer, GallerySection, Help, Hero, Programs, WhatsAppFloat, NederHortaSection } from "@/components/site/Sections";

const TITLE = "Fundación Neder Horta — Béisbol, formación y oportunidades | Cartagena";
const DESC = "Fundación de Cartagena enfocada en el béisbol como eje de formación para niños y jóvenes, junto a semilleros deportivos, valores y el legado de Néder Horta.";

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
