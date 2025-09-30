// Utilidades de búsqueda y filtrado

// Función principal de búsqueda en proyectos
export const searchProjects = (projects, searchTerm, selectedTech, sortBy) => {
  let filtered = projects;

  // Filtrar por término de búsqueda
  if (searchTerm) {
    filtered = filtered.filter(project =>
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.tech.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (project.features && project.features.some(feature => 
        feature.toLowerCase().includes(searchTerm.toLowerCase())
      ))
    );
  }

  // Filtrar por tecnología
  if (selectedTech !== "all") {
    filtered = filtered.filter(project =>
      project.tech.includes(selectedTech)
    );
  }

  // Ordenar resultados
  switch (sortBy) {
    case "recent":
      filtered = [...filtered].sort((a, b) => b.id - a.id);
      break;
    case "name":
      filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "tech-count":
      filtered = [...filtered].sort((a, b) => b.tech.length - a.tech.length);
      break;
    default:
      filtered = [...filtered].sort((a, b) => b.id - a.id);
  }

  return filtered;
};

// Función para obtener todas las tecnologías únicas
export const getAllTechnologies = (projects) => {
  const techSet = new Set();
  projects.forEach(project => {
    project.tech.forEach(tech => techSet.add(tech));
  });
  return ["all", ...Array.from(techSet).sort()];
};

// Función para obtener estadísticas de proyectos
export const getProjectStats = (projects) => {
  const totalProjects = projects.length;
  const activeProjects = projects.filter(p => p.demo && p.demo !== "#").length;
  const totalTechnologies = new Set(projects.flatMap(p => p.tech)).size;
  const averageTechPerProject = Math.round(
    projects.reduce((acc, p) => acc + p.tech.length, 0) / totalProjects
  );

  return {
    totalProjects,
    activeProjects,
    totalTechnologies,
    averageTechPerProject
  };
};

// Función para destacar texto coincidente en búsqueda
export const highlightText = (text, searchTerm) => {
  if (!searchTerm) return text;
  
  const regex = new RegExp(`(${searchTerm})`, 'gi');
  return text.replace(regex, '<mark class="bg-yellow-200 px-1 rounded">$1</mark>');
};

// Función para filtrar habilidades
export const filterSkills = (skills, searchTerm, category = "all") => {
  let filtered = skills;

  // Filtrar por búsqueda
  if (searchTerm) {
    filtered = Object.keys(filtered).reduce((acc, key) => {
      const categorySkills = filtered[key];
      const filteredTechs = categorySkills.technologies.filter(tech =>
        tech.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (tech.description && tech.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      
      if (filteredTechs.length > 0) {
        acc[key] = {
          ...categorySkills,
          technologies: filteredTechs
        };
      }
      
      return acc;
    }, {});
  }

  // Filtrar por categoría
  if (category !== "all") {
    filtered = { [category]: filtered[category] };
  }

  return filtered;
};

// Función para ordenar habilidades
export const sortSkills = (skills, sortBy = "name") => {
  const sorted = {};
  
  Object.keys(skills).forEach(category => {
    let technologies = [...skills[category].technologies];
    
    switch (sortBy) {
      case "name":
        technologies.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "level":
        technologies.sort((a, b) => b.level - a.level);
        break;
      case "experience":
        technologies.sort((a, b) => {
          const aExp = parseInt(a.experience) || 0;
          const bExp = parseInt(b.experience) || 0;
          return bExp - aExp;
        });
        break;
      default:
        technologies.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    sorted[category] = {
      ...skills[category],
      technologies
    };
  });
  
  return sorted;
};

// Función de debounce para optimizar búsquedas
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Función para guardar búsquedas recientes
export const saveRecentSearch = (searchTerm, maxItems = 5) => {
  if (!searchTerm || searchTerm.length < 2) return;
  
  const recentSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
  const updatedSearches = [searchTerm, ...recentSearches.filter(item => item !== searchTerm)]
    .slice(0, maxItems);
  
  localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
};

// Función para obtener búsquedas recientes
export const getRecentSearches = () => {
  return JSON.parse(localStorage.getItem('recentSearches') || '[]');
};

// Función para limpiar búsquedas recientes
export const clearRecentSearches = () => {
  localStorage.removeItem('recentSearches');
};