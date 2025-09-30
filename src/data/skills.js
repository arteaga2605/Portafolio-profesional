// Datos de habilidades organizadas por categorías
const skillsData = {
  frontend: {
    title: "Frontend Development",
    icon: "FaReact",
    color: "from-blue-500 to-cyan-500",
    technologies: [
      { name: "React", level: 95, experience: "3+ años" },
      { name: "Next.js", level: 90, experience: "2+ años" },
      { name: "JavaScript", level: 95, experience: "4+ años" },
      { name: "TypeScript", level: 85, experience: "2+ años" },
      { name: "HTML5", level: 98, experience: "5+ años" },
      { name: "CSS3", level: 95, experience: "5+ años" },
      { name: "Tailwind CSS", level: 92, experience: "2+ años" },
      { name: "Sass", level: 88, experience: "3+ años" }
    ]
  },
  backend: {
    title: "Backend Development",
    icon: "FaNodeJs",
    color: "from-green-500 to-emerald-500",
    technologies: [
      { name: "Node.js", level: 93, experience: "3+ años" },
      { name: "Express.js", level: 90, experience: "3+ años" },
      { name: "Python", level: 88, experience: "4+ años" },
      { name: "Django", level: 85, experience: "2+ años" },
      { name: "PHP", level: 80, experience: "3+ años" },
      { name: "GraphQL", level: 82, experience: "1+ año" },
      { name: "REST APIs", level: 95, experience: "4+ años" }
    ]
  },
  database: {
    title: "Bases de Datos",
    icon: "FaDatabase",
    color: "from-orange-500 to-red-500",
    technologies: [
      { name: "MongoDB", level: 90, experience: "3+ años" },
      { name: "PostgreSQL", level: 88, experience: "3+ años" },
      { name: "MySQL", level: 85, experience: "4+ años" },
      { name: "Redis", level: 82, experience: "2+ años" },
      { name: "SQLite", level: 90, experience: "5+ años" }
    ]
  },
  ml: {
    title: "Machine Learning & Data Science",
    icon: "SiTensorflow",
    color: "from-purple-500 to-pink-500",
    technologies: [
      { name: "TensorFlow", level: 85, experience: "2+ años" },
      { name: "Scikit-learn", level: 88, experience: "3+ años" },
      { name: "Pandas", level: 92, experience: "4+ años" },
      { name: "NumPy", level: 90, experience: "4+ años" },
      { name: "Matplotlib", level: 85, experience: "3+ años" },
      { name: "Streamlit", level: 88, experience: "2+ años" }
    ]
  },
  devops: {
    title: "DevOps & Cloud",
    icon: "FaDocker",
    color: "from-indigo-500 to-blue-500",
    technologies: [
      { name: "Docker", level: 90, experience: "3+ años" },
      { name: "Kubernetes", level: 85, experience: "2+ años" },
      { name: "AWS", level: 88, experience: "2+ años" },
      { name: "Jenkins", level: 82, experience: "1+ año" },
      { name: "Linux", level: 90, experience: "5+ años" },
      { name: "Git", level: 95, experience: "5+ años" }
    ]
  },
  tools: {
    title: "Herramientas & Otros",
    icon: "FaTools",
    color: "from-gray-500 to-gray-700",
    technologies: [
      { name: "VS Code", level: 95, experience: "4+ años" },
      { name: "Postman", level: 90, experience: "3+ años" },
      { name: "Figma", level: 75, experience: "2+ años" },
      { name: "Jira", level: 85, experience: "3+ años" },
      { name: "Slack", level: 88, experience: "4+ años" },
      { name: "Trello", level: 82, experience: "3+ años" }
    ]
  }
};

// Función para obtener todas las habilidades
export const getAllSkills = () => skillsData;

// Función para buscar habilidades por nombre
export const searchSkills = (searchTerm) => {
  const results = {};
  
  Object.keys(skillsData).forEach(category => {
    const filteredTechs = skillsData[category].technologies.filter(tech =>
      tech.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    if (filteredTechs.length > 0) {
      results[category] = {
        ...skillsData[category],
        technologies: filteredTechs
      };
    }
  });
  
  return results;
};

// Función para obtener habilidades por nivel
export const getSkillsByLevel = (minLevel) => {
  const results = {};
  
  Object.keys(skillsData).forEach(category => {
    const filteredTechs = skillsData[category].technologies.filter(tech =>
      tech.level >= minLevel
    );
    
    if (filteredTechs.length > 0) {
      results[category] = {
        ...skillsData[category],
        technologies: filteredTechs
      };
    }
  });
  
  return results;
};

// Estadísticas generales
export const getSkillsStats = () => {
  const allTechs = Object.values(skillsData).flatMap(category => category.technologies);
  
  return {
    totalTechnologies: allTechs.length,
    averageLevel: Math.round(allTechs.reduce((acc, tech) => acc + tech.level, 0) / allTechs.length),
    categoriesCount: Object.keys(skillsData).length,
    technologiesByCategory: Object.keys(skillsData).reduce((acc, category) => {
      acc[category] = skillsData[category].technologies.length;
      return acc;
    }, {})
  };
};

export default skillsData;