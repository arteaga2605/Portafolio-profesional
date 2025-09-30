import React, { useState } from "react";
import { 
  FaReact, FaNodeJs, FaPython, FaDatabase, FaDocker, FaGitAlt, 
  FaAws, FaLinux, FaJs, FaHtml5, FaCss3, FaSass 
} from "react-icons/fa";
import { 
  SiMongodb, SiPostgresql, SiRedis, SiTensorflow, SiScikitlearn, 
  SiTailwindcss, SiNextdotjs, SiExpress, SiKubernetes, SiJenkins 
} from "react-icons/si";
import { DiDjango } from "react-icons/di";

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const skills = {
    frontend: {
      title: "Frontend",
      icon: <FaReact className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
      technologies: [
        { name: "React", icon: <FaReact className="w-8 h-8" />, level: 95 },
        { name: "Next.js", icon: <SiNextdotjs className="w-8 h-8" />, level: 90 },
        { name: "JavaScript", icon: <FaJs className="w-8 h-8" />, level: 95 },
        { name: "TypeScript", icon: <FaJs className="w-8 h-8" />, level: 85 },
        { name: "HTML5", icon: <FaHtml5 className="w-8 h-8" />, level: 98 },
        { name: "CSS3", icon: <FaCss3 className="w-8 h-8" />, level: 95 },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="w-8 h-8" />, level: 92 },
        { name: "Sass", icon: <FaSass className="w-8 h-8" />, level: 88 }
      ]
    },
    backend: {
      title: "Backend",
      icon: <FaNodeJs className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500",
      technologies: [
        { name: "Node.js", icon: <FaNodeJs className="w-8 h-8" />, level: 93 },
        { name: "Express.js", icon: <SiExpress className="w-8 h-8" />, level: 90 },
        { name: "Python", icon: <FaPython className="w-8 h-8" />, level: 88 },
        { name: "Django", icon: <DiDjango className="w-8 h-8" />, level: 85 },
        { name: "PHP", icon: <FaNodeJs className="w-8 h-8" />, level: 80 },
        { name: "GraphQL", icon: <FaNodeJs className="w-8 h-8" />, level: 82 },
        { name: "REST APIs", icon: <FaNodeJs className="w-8 h-8" />, level: 95 }
      ]
    },
    database: {
      title: "Bases de Datos",
      icon: <FaDatabase className="w-6 h-6" />,
      color: "from-orange-500 to-red-500",
      technologies: [
        { name: "MongoDB", icon: <SiMongodb className="w-8 h-8" />, level: 90 },
        { name: "PostgreSQL", icon: <SiPostgresql className="w-8 h-8" />, level: 88 },
        { name: "MySQL", icon: <FaDatabase className="w-8 h-8" />, level: 85 },
        { name: "Redis", icon: <SiRedis className="w-8 h-8" />, level: 82 },
        { name: "SQLite", icon: <FaDatabase className="w-8 h-8" />, level: 90 }
      ]
    },
    ml: {
      title: "Machine Learning",
      icon: <SiTensorflow className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
      technologies: [
        { name: "TensorFlow", icon: <SiTensorflow className="w-8 h-8" />, level: 85 },
        { name: "Scikit-learn", icon: <SiScikitlearn className="w-8 h-8" />, level: 88 },
        { name: "Pandas", icon: <FaPython className="w-8 h-8" />, level: 92 },
        { name: "NumPy", icon: <FaPython className="w-8 h-8" />, level: 90 },
        { name: "Matplotlib", icon: <FaPython className="w-8 h-8" />, level: 85 },
        { name: "Streamlit", icon: <FaPython className="w-8 h-8" />, level: 88 }
      ]
    },
    devops: {
      title: "DevOps & Cloud",
      icon: <FaDocker className="w-6 h-6" />,
      color: "from-indigo-500 to-blue-500",
      technologies: [
        { name: "Docker", icon: <FaDocker className="w-8 h-8" />, level: 90 },
        { name: "Kubernetes", icon: <SiKubernetes className="w-8 h-8" />, level: 85 },
        { name: "AWS", icon: <FaAws className="w-8 h-8" />, level: 88 },
        { name: "Jenkins", icon: <SiJenkins className="w-8 h-8" />, level: 82 },
        { name: "Linux", icon: <FaLinux className="w-8 h-8" />, level: 90 },
        { name: "Git", icon: <FaGitAlt className="w-8 h-8" />, level: 95 }
      ]
    }
  };

  const categories = Object.keys(skills);

  return (
    <section id="habilidades" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Mis <span className="text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Habilidades</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tecnologías y herramientas que domino, con años de experiencia 
            en el desarrollo de soluciones escalables e innovadoras.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-on-scroll">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
              activeCategory === "all"
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
            }`}
          >
            Todas
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 flex items-center space-x-2 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
              }`}
            >
              {skills[category].icon}
              <span>{skills[category].title}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="space-y-8">
          {categories.map((category) => {
            if (activeCategory !== "all" && activeCategory !== category) return null;
            
            return (
              <div
                key={category}
                className={`bg-white rounded-2xl p-8 shadow-lg animate-on-scroll ${
                  activeCategory === "all" ? "opacity-100" : "opacity-100"
                }`}
              >
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${skills[category].color} flex items-center justify-center text-white mr-4`}>
                    {skills[category].icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {skills[category].title}
                  </h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {skills[category].technologies.map((tech, index) => (
                    <div
                      key={tech.name}
                      className="group relative bg-gray-50 rounded-xl p-4 hover:bg-white hover:shadow-lg transition-all duration-300"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className={`text-3xl bg-gradient-to-r ${skills[category].color} bg-clip-text text-transparent`}>
                          {tech.icon}
                        </div>
                        <span className="text-2xl font-bold text-gray-400 group-hover:text-blue-600 transition-colors duration-300">
                          {tech.level}%
                        </span>
                      </div>
                      
                      <h4 className="font-semibold text-gray-900 mb-2">{tech.name}</h4>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${skills[category].color} rounded-full transition-all duration-1000 ease-out`}
                          style={{ 
                            width: `${tech.level}%`,
                            animationDelay: `${index * 100}ms`
                          }}
                        />
                      </div>
                      
                      {/* Hover Tooltip */}
                      <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                        {tech.level}% de dominio
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Experience Summary */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white animate-on-scroll">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">5+</div>
              <div className="text-lg opacity-90">Años de Experiencia</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-lg opacity-90">Proyectos Completados</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">25+</div>
              <div className="text-lg opacity-90">Tecnologías Dominadas</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;