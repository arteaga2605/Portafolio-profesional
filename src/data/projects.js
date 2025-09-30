// Datos de proyectos con demos y descripciones detalladas
const projects = [
  {
    id: 1,
    title: "CRM Web App",
    description: "CRM completo con autenticación, dashboard analítico y gestión avanzada de clientes. Sistema robusto con integración de múltiples servicios.",
    tech: ["React", "Node.js", "MongoDB", "Express", "JWT"],
    demo: "https://crm-demo.vercel.app",
    github: "https://github.com/tuusuario/crm",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
    features: [
      "Autenticación segura con JWT",
      "Dashboard analítico en tiempo real",
      "Gestión de clientes y leads",
      "Sistema de notificaciones",
      "Exportación de reportes"
    ]
  },
  {
    id: 2,
    title: "Bot de Telegram",
    description: "Bot inteligente con menú interactivo, notificaciones automáticas, base de datos integrada y sistema de comandos personalizados.",
    tech: ["Python", "python-telegram-bot", "SQLite", "AsyncIO"],
    demo: "https://t.me/tubot",
    github: "https://github.com/tuusuario/bot-telegram",
    image: "https://images.unsplash.com/photo-1554224155-8d04421cd6e2?w=400&h=250&fit=crop",
    features: [
      "Menú interactivo con botones",
      "Respuestas automáticas con IA",
      "Gestión de usuarios y permisos",
      "Notificaciones programadas",
      "Integración con APIs externas"
    ]
  },
  {
    id: 3,
    title: "Análisis Deportivos con IA",
    description: "Sistema de predicción de fútbol usando machine learning, análisis estadístico avanzado y visualización de datos en tiempo real.",
    tech: ["Python", "Pandas", "Scikit-learn", "Streamlit", "TensorFlow"],
    demo: "https://share.streamlit.io/tuusuario/deportes",
    github: "https://github.com/tuusuario/deportes",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop",
    features: [
      "Predicciones con 85% de precisión",
      "Análisis de estadísticas históricas",
      "Dashboard interactivo con Streamlit",
      "Modelos ML entrenados",
      "Visualización de datos en tiempo real"
    ]
  },
  {
    id: 4,
    title: "ChatBot Copilot Studio",
    description: "ChatBot empresarial integrado con Office 365 para automatización de tareas, soporte técnico y gestión de procesos internos.",
    tech: ["Copilot Studio", "Power Automate", "SharePoint", "Azure"],
    demo: "https://copilotstudio.microsoft.com/tubot",
    github: "https://github.com/tuusuario/copilot-bot",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=400&h=250&fit=crop",
    features: [
      "Integración completa con Office 365",
      "Automatización de procesos",
      "Soporte técnico 24/7",
      "Gestión de tickets internos",
      "Análisis de sentimiento"
    ]
  },
  {
    id: 5,
    title: "E-commerce Analytics",
    description: "Plataforma de análisis de datos para e-commerce con visualizaciones interactivas, predicciones de ventas y análisis de comportamiento.",
    tech: ["React", "D3.js", "Python", "PostgreSQL", "Redis"],
    demo: "https://analytics-demo.vercel.app",
    github: "https://github.com/tuusuario/ecommerce-analytics",
    image: "https://images.unsplash.com/photo-1553877522-6494745c1044?w=400&h=250&fit=crop",
    features: [
      "Dashboard interactivo con D3.js",
      "Análisis predictivo de ventas",
      "Segmentación de clientes",
      "Análisis de embudo de conversión",
      "Reportes personalizables"
    ]
  },
  {
    id: 6,
    title: "API Gateway Microservices",
    description: "Arquitectura de microservicios con API Gateway, autenticación OAuth2, rate limiting y monitoreo en tiempo real.",
    tech: ["Node.js", "Express", "Docker", "Kubernetes", "Prometheus"],
    demo: "https://api-gateway-demo.herokuapp.com",
    github: "https://github.com/tuusuario/api-gateway",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop",
    features: [
      "Arquitectura de microservicios",
      "Autenticación OAuth2",
      "Rate limiting y throttling",
      "Monitoreo con Prometheus",
      "Documentación automática Swagger"
    ]
  }
];

export default projects;