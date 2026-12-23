import { useState, useEffect, useRef } from "react";
import integralMantenimiento from "../../../assets/integral-de-mantenimiento-seguridad.webp";
import integralesSeguridad from "../../../assets/integrales-de-seguridad.webp";
import inteligenciaUrbana from "../../../assets/inteligencia-urbana.webp";
import transplus from "../../../assets/transplus.webp";

export default function MainClients() {
  const clients = [
    {
      id: 1,
      name: "Inteligencia Urbana S.A.S",
      logo: inteligenciaUrbana,
    },
    {
      id: 2,
      name: "TransPlus",
      logo: transplus,
    },
    {
      id: 3,
      name: "Integral de Mantenimiento y Seguridad",
      logo: integralMantenimiento,
    },
    {
      id: 4,
      name: "Integrales de Seguridad Ltda",
      logo: integralesSeguridad,
    },
  ];

  const [rotation, setRotation] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const isHoveringRef = useRef(false);

  const getActiveClientIndex = () => {
    const normalizedRotation = ((rotation % 360) + 360) % 360;
    const anglePerClient = 360 / clients.length;

    let closestIndex = 0;
    let minDiff = Infinity;

    for (let i = 0; i < clients.length; i++) {
      const clientAngle = (anglePerClient * i) % 360;
      const diff = Math.min(
        Math.abs(normalizedRotation - clientAngle),
        Math.abs(normalizedRotation - clientAngle + 360),
        Math.abs(normalizedRotation - clientAngle - 360),
      );

      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = i;
      }
    }

    return closestIndex;
  };

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      if (!isHoveringRef.current) {
        setRotation((prev) => prev - 0.2);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleRotate = (direction: "left" | "right") => {
    setIsPlaying(false);
    setIsTransitioning(true);
    const angle = 360 / clients.length;
    setRotation((prev) => prev + (direction === "left" ? -angle : angle));
    setTimeout(() => {
      setIsTransitioning(false);
      setIsPlaying(true);
    }, 2000);
  };

  const handleMouseEnter = () => {
    isHoveringRef.current = true;
  };

  const handleMouseLeave = () => {
    isHoveringRef.current = false;
  };

  const handleClientClick = (index: number) => {
    setIsPlaying(false);
    setIsTransitioning(true);
    const anglePerClient = 360 / clients.length;
    const targetAngle = anglePerClient * index;

    const currentNormalized = ((rotation % 360) + 360) % 360;
    const diff = targetAngle - currentNormalized;

    let leftRotation;
    if (diff > 0) {
      leftRotation = rotation - (360 - diff);
    } else if (diff < 0) {
      leftRotation = rotation + diff;
    } else {
      leftRotation = rotation;
    }

    setRotation(leftRotation);
    setTimeout(() => {
      setIsTransitioning(false);
      setIsPlaying(true);
    }, 2000);
  };

  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-b from-slate-50 to-slate-100 overflow-hidden">


      <div className="font-['DM_Sans',system-ui,sans-serif] max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mb-4 md:mb-6 flex justify-center">
            <span className="section-badge bg-blue-50 text-blue-700 px-4 md:px-6 py-2 md:py-3 rounded-full text-xs md:text-sm font-bold tracking-wide uppercase shadow-lg border border-blue-200">
              Clientes
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 md:mb-6">
            Nuestros Clientes Principales
          </h2>
          <p className="text-lg text-slate-600">
            Empresas que confían en nosotros
          </p>
        </div>

        {/* 3D Carousel */}
        <div className="clients-carousel-3d">
          <div
            className={`clients-carousel-container ${isTransitioning ? "transitioning" : ""}`}
            style={{
              transform: `rotateY(${rotation}deg)`,
            }}
          >
            {clients.map((client, index) => {
              const angle = (360 / clients.length) * index;
              const activeIndex = getActiveClientIndex();
              const isFront = index === activeIndex;

              return (
                <div
                  key={client.id}
                  className={`clients-carousel-item ${isFront ? "front" : ""}`}
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(280px)`,
                  }}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  onClick={() => handleClientClick(index)}
                >
                  <div className="clients-carousel-card">
                    <div className="clients-logo-container">
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="clients-client-logo"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <p className="clients-client-name">{client.name}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <button
            className="clients-nav-button left"
            onClick={() => handleRotate("right")}
            aria-label="Anterior"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            className="clients-nav-button right"
            onClick={() => handleRotate("left")}
            aria-label="Siguiente"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center items-center gap-3 mt-10 mb-8">
          {[...clients].reverse().map((client, reverseIndex) => {
            const index = clients.length - 1 - reverseIndex;
            const activeIndex = getActiveClientIndex();
            const isActive = index === activeIndex;

            return (
              <button
                key={client.id}
                onClick={() => handleClientClick(index)}
                className={`group relative transition-all duration-300 ${
                  isActive ? "w-12" : "w-3"
                }`}
                aria-label={`Ir a ${client.name}`}
              >
                {/* Background bar */}
                <div
                  className={`h-3 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-blue-600 shadow-lg shadow-blue-500/50"
                      : "bg-slate-200 hover:bg-slate-300"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
