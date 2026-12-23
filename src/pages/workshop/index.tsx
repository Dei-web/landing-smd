import Seo from "../../components/seo";
import { SITE_URL } from "../../config/seo";
import Footer from "../../components/footer";
import MapUbication from "../../components/map";
import Navbar from "../../components/navbar";
import FAQ from "./components/FAQ";
import Hero from "./components/Hero";
import PaintingCarousel from "./components/PaintingCarousel";
import Services from "./components/Services";

const workshopJsonLd = [
  {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/taller#faq`,
    mainEntity: [
      {
        "@type": "Question",
        name: "¿Ofrecen garantía en las reparaciones?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sí, todas nuestras reparaciones cuentan con garantía. El tiempo de garantía varía según el tipo de servicio: 30 días para servicios generales, 90 días para reparaciones mecánicas mayores, y 1 año para repuestos originales instalados.",
        },
      },
      {
        "@type": "Question",
        name: "¿Qué formas de pago aceptan?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Aceptamos múltiples formas de pago: efectivo, tarjetas de crédito y débito, transferencias bancarias, Nequi y Daviplata.",
        },
      },
    ],
  },
];

export default function WorkShop() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Seo
        title="Taller Mecánico en Barranquilla | SMD Taller Automotriz"
        description="Taller mecánico en Barranquilla: diagnóstico preciso, mantenimiento preventivo, reparación de motor, frenos, suspensión y pintura con garantía. Agenda tu cita en SMD."
        path="/taller"
        jsonLd={workshopJsonLd}
      />
      <Navbar />

      <Hero />

      <Services />

      <PaintingCarousel />

      <FAQ />

      <MapUbication changeBackground />

      <Footer />
    </div>
  );
}
