import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">DP</span>
                </div>
                <span className="text-2xl font-bold">DevPortfolio</span>
              </div>
              
              <p className="text-gray-400 mb-6 max-w-md">
                Desarrollador Full Stack apasionado por crear soluciones digitales innovadoras. 
                Especializado en CRM, automatización y análisis de datos.
              </p>

              <div className="flex space-x-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600 transition-all duration-200 transform hover:scale-110"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600 transition-all duration-200 transform hover:scale-110"
                >
                  <FaLinkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600 transition-all duration-200 transform hover:scale-110"
                >
                  <FaTwitter className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Enlaces Rápidos</h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#inicio"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector("#inicio").scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    Inicio
                  </a>
                </li>
                <li>
                  <a
                    href="#proyectos"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector("#proyectos").scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    Proyectos
                  </a>
                </li>
                <li>
                  <a
                    href="#habilidades"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector("#habilidades").scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    Habilidades
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector("#contacto").scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    Contacto
                  </a>
                </li>
              </ul>
            </div>

            {/* Technologies */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Tecnologías</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "React", "Node.js", "Python", "MongoDB", "PostgreSQL", 
                  "Docker", "AWS", "TensorFlow", "Next.js", "TypeScript"
                ].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs bg-gray-800 text-gray-400 px-3 py-1 rounded-full hover:bg-gray-700 transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} DevPortfolio. Todos los derechos reservados.
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>Hecho con Dedicacion y mucho código </span>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center z-50"
          aria-label="Volver arriba"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </div>
    </footer>
  );
};

export default Footer;