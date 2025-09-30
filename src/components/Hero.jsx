import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaDownload } from "react-icons/fa";

const Hero = () => {
  const [typedText, setTypedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    "Desarrollador Full Stack",
    "Especialista en CRM",
    "Creador de Bots",
    "Analista de Datos",
    "Ingeniero de Automatización"
  ];

  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const typeWriter = () => {
      const currentRoleText = roles[currentRole];
      
      if (isDeleting) {
        setTypedText(currentRoleText.substring(0, typedText.length - 1));
      } else {
        setTypedText(currentRoleText.substring(0, typedText.length + 1));
      }

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && typedText === currentRoleText) {
        typeSpeed = 2000;
        setIsDeleting(true);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setCurrentRole((prev) => (prev + 1) % roles.length);
      }

      setTimeout(typeWriter, typeSpeed);
    };

    const timer = setTimeout(typeWriter, 200);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentRole, roles]);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        <div className="absolute inset-0 bg-black/20"></div>
        {/* Animated particles */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Avatar */}
          <div className="mb-8 animate-on-scroll">
            <div className="relative inline-block">
              <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1 animate-pulse-glow">
                <div className="w-full h-full rounded-full bg-white p-2">
                  <div className="w-full h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                    <span className="text-4xl font-bold text-white">DP</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="animate-on-scroll">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              <span className="block">Hola, soy</span>
              <span className="block text-gradient bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Desarrollador
              </span>
            </h1>

            <div className="text-2xl md:text-3xl text-white/90 mb-8 h-16">
              <span className="inline-block">
                {typedText}
                <span className="animate-pulse">|</span>
              </span>
            </div>

            <p className="text-xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
              Especializado en crear soluciones digitales innovadoras. Desde CRM empresariales hasta 
              bots inteligentes y sistemas de análisis de datos. Apasionado por la automatización 
              y la inteligencia artificial aplicada al desarrollo de software.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a
                href="#proyectos"
                onClick={(e) => scrollToSection(e, "#proyectos")}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Ver Mis Proyectos
              </a>
              <a
                href="#contacto"
                onClick={(e) => scrollToSection(e, "#contacto")}
                className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                Contáctame
              </a>
            </div>

            {/* Social Links */}
            <div className="flex justify-center space-x-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-all duration-300 transform hover:scale-110"
              >
                <FaGithub className="w-6 h-6" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-all duration-300 transform hover:scale-110"
              >
                <FaLinkedin className="w-6 h-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-all duration-300 transform hover:scale-110"
              >
                <FaTwitter className="w-6 h-6" />
              </a>
              <a
                href="mailto:tuemail@example.com"
                className="text-white/80 hover:text-white transition-all duration-300 transform hover:scale-110"
              >
                <FaEnvelope className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;