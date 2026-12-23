import { useEffect } from "react";
import Footer from "../../components/footer";
import Navbar from "../../components/navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import VehiclesGallery from "./components/VehiclesGallery";
import AboutSection from "./components/AboutSection";
import { WhatsappFloat } from "../../components/whastapp";
import { ContactForm } from "./components/ContactForm";
import MapUbication from "../../components/map";
import ValuesSection from "./components/ValuesSection";
import MainClients from "./components/MainClients";
import AlliesSection from "./components/AlliesSection";
import TallerSection from "./components/ServiceWorkshop";

const Home = () => {
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-up-visible");
        }
      });
    },
    {
      threshold: 0,
      rootMargin: "0px",
    }
  );

  const sections = document.querySelectorAll(".animate-on-scroll");

  sections.forEach((section) => observer.observe(section));

  return () => {
    observer.disconnect();
  };
}, []);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Hero sin animación - se muestra inmediatamente */}
      <Hero />

      {/* Secciones con animación de scroll */}
      <div className="animate-on-scroll">
        <ValuesSection />
      </div>

      <div className="animate-on-scroll">
        <Services />
      </div>

      <div className="animate-on-scroll">
        <AboutSection />
      </div>

      <div className="animate-on-scroll">
        <VehiclesGallery />
      </div>

      <div className="animate-on-scroll">
        <TallerSection />
      </div>

      <div className="animate-on-scroll">
        <ContactForm />
      </div>

      <div className="animate-on-scroll">
        <MainClients />
      </div>

      <div className="animate-on-scroll">
        <AlliesSection />
      </div>

      <div className="animate-on-scroll">
        <MapUbication />
      </div>

      <Footer />

      <WhatsappFloat />
    </div>
  );
};

export default Home;
