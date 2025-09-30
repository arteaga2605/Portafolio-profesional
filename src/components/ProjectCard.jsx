import React, { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaCode, FaEye, FaStar, FaShareAlt } from "react-icons/fa";

// Tarjeta individual de proyecto con efectos interactivos
const ProjectCard = ({ project }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showFeatures, setShowFeatures] = useState(false);

  return (
    <div 
      className="relative bg-white rounded-2xl shadow-lg overflow-hidden card-hover group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container with Overlay */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? "scale-110" : "scale-100"
          }`}
        />
        
        {/* Overlay gradient */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
          isHovered ? "opacity-100" : "opacity-60"
        }`}>
          {/* Tech Stack Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {project.tech.slice(0, 3).map((tech) => (
              <span 
                key={tech}
                className="bg-white/90 text-gray-800 text-xs px-3 py-1 rounded-full font-medium backdrop-blur-sm"
              >
                {tech}
              </span>
            ))}
            {project.tech.length > 3 && (
              <span className="bg-white/90 text-gray-800 text-xs px-3 py-1 rounded-full font-medium backdrop-blur-sm">
                +{project.tech.length - 3}
              </span>
            )}
          </div>

          {/* Hover Actions */}
          <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}>
            <div className="flex space-x-4">
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/90 text-gray-800 p-3 rounded-full hover:bg-white transition-all duration-200 transform hover:scale-110"
              >
                <FaEye className="w-5 h-5" />
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/90 text-gray-800 p-3 rounded-full hover:bg-white transition-all duration-200 transform hover:scale-110"
              >
                <FaCode className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
            {project.title}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <FaStar className="w-4 h-4 text-yellow-500" />
            <span>4.8</span>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Features Toggle */}
        {project.features && (
          <button
            onClick={() => setShowFeatures(!showFeatures)}
            className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors duration-200 mb-4 flex items-center"
          >
            <span>{showFeatures ? "Ocultar" : "Ver"} características</span>
            <svg 
              className={`w-4 h-4 ml-1 transition-transform duration-200 ${showFeatures ? "rotate-180" : ""}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        )}

        {/* Features List */}
        {showFeatures && project.features && (
          <div className="mb-4 space-y-2 animate-on-scroll">
            {project.features.map((feature, index) => (
              <div key={index} className="flex items-center text-sm text-gray-600">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                {feature}
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech) => (
            <span 
              key={tech} 
              className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full font-medium hover:bg-blue-100 transition-colors duration-200"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200 group"
          >
            <FaExternalLinkAlt className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            <span>Demo</span>
          </a>
          
          <div className="flex items-center space-x-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-700 font-medium transition-colors duration-200"
            >
              <FaGithub className="w-4 h-4" />
              <span>Código</span>
            </a>
            <button className="text-gray-400 hover:text-gray-600 transition-colors duration-200">
              <FaShareAlt className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Status Badge */}
      <div className="absolute top-4 right-4">
        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
          Activo
        </span>
      </div>
    </div>
  );
};

export default ProjectCard;