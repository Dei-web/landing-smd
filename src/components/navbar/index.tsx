import { Menu, X } from "lucide-react";
import logo from "../../assets/logo.png";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevenir scroll cuando el menú está abierto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  // Scroll al elemento cuando cambia la URL
  useEffect(() => {
    if (location.hash) {
      // Pequeño delay para asegurar que el DOM esté listo
      setTimeout(() => {
        const targetElement = document.querySelector(location.hash);
        if (targetElement) {
          const navHeight = 100;
          const targetPosition =
            targetElement.getBoundingClientRect().top +
            window.pageYOffset -
            navHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      }, 100);
    } else if (location.pathname === "/") {
      // Si estamos en home sin hash, scroll al top
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  // Función para scroll suave mejorada
  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    e.preventDefault();
    setIsMenuOpen(false);

    // Si estamos en una página diferente a home, navegar primero
    if (location.pathname !== "/") {
      navigate(`/${targetId}`);
    } else {
      // Si ya estamos en home, hacer scroll directamente
      setTimeout(() => {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          const navHeight = 100;
          const targetPosition =
            targetElement.getBoundingClientRect().top +
            window.pageYOffset -
            navHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      }, 100);
    }
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    handleSmoothScroll(e, href);
  };

  return (
    <>
      {/* Overlay para móviles */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 z-40 md:hidden ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      <nav
        className={`fixed w-full py-3 z-50 transition-all duration-300 ${
          isScrolled || isMenuOpen
            ? "bg-white/80 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center space-x-3 animate-fade-in"
            >
              <img
                className="w-14 h-16 sm:w-16 sm:h-20"
                alt="Page logo"
                src={logo}
              />
              <div>
                <h1
                  className={`text-xl sm:text-2xl font-bold transition-colors duration-300 ${
                    isScrolled || isMenuOpen ? "text-gray-900" : "text-white"
                  }`}
                >
                  SMD Logística
                </h1>
                <p
                  className={`text-xs font-mono transition-colors duration-300 ${
                    isScrolled || isMenuOpen ? "text-gray-600" : "text-blue-300"
                  }`}
                >
                  Transport Solutions
                </p>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/#servicios"
                onClick={(e) => handleLinkClick(e, "#servicios")}
                className={`nav-link font-medium pb-1 transition-colors duration-300 ${
                  isScrolled
                    ? "text-gray-700 hover:text-gray-900"
                    : "text-white hover:text-blue-200"
                }`}
              >
                Servicios
              </Link>
              <Link
                to="/taller"
                className={`nav-link font-medium pb-1 transition-colors duration-300 ${
                  isScrolled
                    ? "text-gray-700 hover:text-gray-900"
                    : "text-white hover:text-blue-200"
                }`}
              >
                Servicio de taller
              </Link>
              <Link
                to="/#nosotros"
                onClick={(e) => handleLinkClick(e, "#nosotros")}
                className={`nav-link font-medium pb-1 transition-colors duration-300 ${
                  isScrolled
                    ? "text-gray-700 hover:text-gray-900"
                    : "text-white hover:text-blue-200"
                }`}
              >
                Nosotros
              </Link>
              <Link
                to="/#galeria"
                onClick={(e) => handleLinkClick(e, "#galeria")}
                className={`nav-link font-medium pb-1 transition-colors duration-300 ${
                  isScrolled
                    ? "text-gray-700 hover:text-gray-900"
                    : "text-white hover:text-blue-200"
                }`}
              >
                Galeria
              </Link>
              <Link
                to="/#contacto"
                onClick={(e) => handleLinkClick(e, "#contacto")}
                className="curtain-btn-desktop px-6 py-3 rounded-full group/linkContact font-semibold transition-all duration-300 hover:shadow-xl text-white relative"
              >
                <span
                  className={`relative z-10 transition-all duration-300 ${
                    isScrolled
                      ? "text-gray-700 group-hover/linkContact:text-white"
                      : "text-blue-200 group-hover/linkContact:text-white"
                  }`}
                >
                  Contacto
                </span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled || isMenuOpen
                  ? "text-gray-700 hover:bg-gray-100 active:bg-gray-200"
                  : "text-white hover:bg-white/10 active:bg-white/20"
              }`}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X size={28} className="transition-transform duration-300 rotate-90" />
              ) : (
                <Menu size={28} className="transition-transform duration-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className=" shadow-xl">
            <div className="px-4 py-6 space-y-1">
              {[
                { href: "#servicios", label: "Servicios" },
                { href: "#nosotros", label: "Nosotros" },
                { href: "#galeria", label: "Galería" },
              ].map((item, idx) => (
                <Link
                  key={idx}
                  to={`/${item.href}`}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  style={{ animationDelay: `${0.05 * (idx + 1)}s` }}
                  className="animate-slide-in-item opacity-0 block text-center text-lg font-medium px-6 py-4 rounded-xl text-gray-700 hover:text-blue-600 hover:bg-blue-50 active:bg-blue-100 active:scale-[0.98] transition-all duration-200"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/taller"
                onClick={() => setIsMenuOpen(false)}
                style={{ animationDelay: "0.2s" }}
                className="animate-slide-in-item opacity-0 block text-center text-lg font-medium px-6 py-4 rounded-xl text-gray-700 hover:text-blue-600 hover:bg-blue-50 active:bg-blue-100 active:scale-[0.98] transition-all duration-200"
              >
                Servicio de taller
              </Link>
              <Link
                to="/#contacto"
                onClick={(e) => handleLinkClick(e, "#contacto")}
                style={{ animationDelay: "0.25s" }}
                className="animate-slide-in-item opacity-0 curtain-btn-mobile block rounded-full text-center font-semibold transition-all duration-300 text-white relative text-lg px-8 py-4 mt-2 bg-blue-600"
              >
                <span className="relative z-10">Contacto</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
