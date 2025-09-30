#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 Configurador de Portafolio Profesional\n');

const questions = [
  {
    name: 'name',
    question: '¿Cuál es tu nombre completo?',
    default: 'Tu Nombre'
  },
  {
    name: 'title',
    question: '¿Cuál es tu título profesional?',
    default: 'Desarrollador Full Stack'
  },
  {
    name: 'email',
    question: '¿Cuál es tu email?',
    default: 'tuemail@example.com'
  },
  {
    name: 'phone',
    question: '¿Cuál es tu número de teléfono?',
    default: '+1 (555) 123-4567'
  },
  {
    name: 'location',
    question: '¿Cuál es tu ubicación?',
    default: 'Ciudad de México, MX'
  },
  {
    name: 'github',
    question: '¿Cuál es tu usuario de GitHub?',
    default: 'tuusuario'
  },
  {
    name: 'linkedin',
    question: '¿Cuál es tu usuario de LinkedIn?',
    default: 'tuusuario'
  },
  {
    name: 'twitter',
    question: '¿Cuál es tu usuario de Twitter?',
    default: 'tuusuario'
  }
];

const answers = {};
let currentQuestion = 0;

function askQuestion() {
  if (currentQuestion >= questions.length) {
    return generateFiles();
  }

  const q = questions[currentQuestion];
  rl.question(`${q.question} (${q.default}): `, (answer) => {
    answers[q.name] = answer || q.default;
    currentQuestion++;
    askQuestion();
  });
}

function generateFiles() {
  console.log('\n📁 Generando archivos personalizados...\n');

  // 1. Actualizar package.json
  const packageJsonPath = path.join(__dirname, 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  packageJson.author = answers.name;
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

  // 2. Crear archivo .env
  const envContent = `# Variables de entorno
REACT_APP_NAME=${answers.name}
REACT_APP_TITLE=${answers.title}
REACT_APP_EMAIL=${answers.email}
REACT_APP_PHONE=${answers.phone}
REACT_APP_LOCATION=${answers.location}
REACT_APP_GITHUB=https://github.com/${answers.github}
REACT_APP_LINKEDIN=https://linkedin.com/in/${answers.linkedin}
REACT_APP_TWITTER=https://twitter.com/${answers.twitter}
`;

  fs.writeFileSync(path.join(__dirname, '.env'), envContent);

  // 3. Actualizar README.md
  const readmePath = path.join(__dirname, 'README.md');
  let readmeContent = fs.readFileSync(readmePath, 'utf8');
  readmeContent = readmeContent
    .replace(/tuemail@example.com/g, answers.email)
    .replace(/https://github.com\/tuusuario/g, `https://github.com/${answers.github}`)
    .replace(/https:\/\/linkedin.com\/in\/tuusuario/g, `https://linkedin.com/in/${answers.linkedin}`)
    .replace(/https:\/\/twitter.com\/tuusuario/g, `https://twitter.com/${answers.twitter}`);

  fs.writeFileSync(readmePath, readmeContent);

  // 4. Crear archivo de configuración personalizada
  const configContent = `// Configuración personal del portafolio
export const personalConfig = {
  name: "${answers.name}",
  title: "${answers.title}",
  email: "${answers.email}",
  phone: "${answers.phone}",
  location: "${answers.location}",
  social: {
    github: "https://github.com/${answers.github}",
    linkedin: "https://linkedin.com/in/${answers.linkedin}",
    twitter: "https://twitter.com/${answers.twitter}"
  }
};

export default personalConfig;
`;

  fs.writeFileSync(path.join(__dirname, 'src/config/personal.js'), configContent);

  console.log('✅ Archivos generados exitosamente!\n');
  console.log('📋 Próximos pasos:');
  console.log('1. Ejecuta: npm install');
  console.log('2. Ejecuta: npm start');
  console.log('3. Abre http://localhost:3000 en tu navegador');
  console.log('4. Personaliza tus proyectos en src/data/projects.js');
  console.log('5. Actualiza tus habilidades en src/components/Skills.jsx\n');

  rl.close();
}

// Crear directorio de configuración si no existe
const configDir = path.join(__dirname, 'src/config');
if (!fs.existsSync(configDir)) {
  fs.mkdirSync(configDir, { recursive: true });
}

askQuestion();