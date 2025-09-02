// CV Generator with Real Content and PDF Export
// This script generates CVs with realistic content and exports them to PDF

// Required dependencies (install these first):
// npm install puppeteer fs-extra path

const puppeteer = require('puppeteer');
const fs = require('fs-extra');
const path = require('path');

// Names for each language
const names = {
  en: [
    ['John', 'Smith'], ['Michael', 'Johnson'], ['David', 'Williams'], ['James', 'Brown'], 
    ['Robert', 'Jones'], ['Mary', 'Miller'], ['Patricia', 'Davis'], ['Jennifer', 'Garcia'],
    ['Linda', 'Rodriguez'], ['Elizabeth', 'Wilson'], ['Barbara', 'Martinez'], ['Susan', 'Anderson']
  ],
  fr: [
    ['Jean', 'Dupont'], ['Pierre', 'Martin'], ['Jacques', 'Bernard'], ['Michel', 'Dubois'], 
    ['Philippe', 'Thomas'], ['Marie', 'Robert'], ['Sophie', 'Richard'], ['Catherine', 'Petit'],
    ['Anne', 'Durand'], ['Isabelle', 'Leroy'], ['Nathalie', 'Moreau'], ['Claire', 'Simon']
  ],
  es: [
    ['Carlos', 'García'], ['José', 'Rodríguez'], ['Antonio', 'González'], ['Manuel', 'Fernández'], 
    ['Javier', 'López'], ['María', 'Martínez'], ['Ana', 'Sánchez'], ['Carmen', 'Pérez'],
    ['Isabel', 'Gómez'], ['Pilar', 'Ruiz'], ['Teresa', 'Hernández'], ['Elena', 'Díaz']
  ]
};

// Define sectors with relevant job titles, skills, and descriptions
const sectors = {
  'Technology': {
    jobTitles: {
      en: ['Software Engineer', 'Data Scientist', 'Web Developer', 'DevOps Engineer', 'UX Designer', 'Product Manager'],
      fr: ['Ingénieur Logiciel', 'Scientifique de Données', 'Développeur Web', 'Ingénieur DevOps', 'Designer UX', 'Chef de Produit'],
      es: ['Ingeniero de Software', 'Científico de Datos', 'Desarrollador Web', 'Ingeniero DevOps', 'Diseñador UX', 'Gerente de Producto']
    },
    skills: {
      en: ['UI/UX', 'Visual Design', 'Leadership', 'Coaching', 'JavaScript', 'Python', 'AWS', 'React'],
      fr: ['UI/UX', 'Design Visuel', 'Leadership', 'Coaching', 'JavaScript', 'Python', 'AWS', 'React'],
      es: ['UI/UX', 'Diseño Visual', 'Liderazgo', 'Coaching', 'JavaScript', 'Python', 'AWS', 'React']
    },
    aboutMe: {
      en: [
        "Experienced software engineer with a passion for building scalable applications. Skilled in full-stack development with expertise in cloud technologies and agile methodologies.",
        "Data scientist combining strong analytical skills with technical expertise to extract meaningful insights from complex datasets. Experienced in machine learning and statistical analysis.",
        "Web developer with 5+ years of experience creating responsive and user-friendly websites. Proficient in modern frameworks and committed to writing clean, maintainable code."
      ],
      fr: [
        "Ingénieur logiciel expérimenté passionné par le développement d'applications évolutives. Compétent en développement full-stack avec une expertise en technologies cloud et méthodologies agiles.",
        "Scientifique de données combinant de solides compétences analytiques et une expertise technique pour extraire des informations significatives de données complexes. Expérimenté en apprentissage automatique et analyse statistique.",
        "Développeur web avec plus de 5 ans d'expérience dans la création de sites web réactifs et conviviaux. Maîtrise des frameworks modernes et engagé à écrire du code propre et maintenable."
      ],
      es: [
        "Ingeniero de software experimentado con pasión por construir aplicaciones escalables. Hábil en desarrollo full-stack con experiencia en tecnologías cloud y metodologías ágiles.",
        "Científico de datos que combina fuertes habilidades analíticas con experiencia técnica para extraer información significativa de conjuntos de datos complejos. Experimentado en aprendizaje automático y análisis estadístico.",
        "Desarrollador web con más de 5 años de experiencia creando sitios web responsivos y fáciles de usar. Dominio de frameworks modernos y comprometido con la escritura de código limpio y mantenible."
      ]
    },
    experience: {
      en: [
        "Led development of cloud-based analytics platform, resulting in 40% improvement in processing speeds and 25% increase in user engagement.",
        "Implemented CI/CD pipeline that reduced deployment time by 65% and decreased bug reports by 30% through automated testing.",
        "Designed and built RESTful API services that process over 1M requests daily with 99.9% uptime.",
        "Optimized database queries and implemented caching strategies that improved application performance by 50%."
      ],
      fr: [
        "Dirigé le développement d'une plateforme d'analyse basée sur le cloud, résultant en une amélioration de 40% des vitesses de traitement et une augmentation de 25% de l'engagement des utilisateurs.",
        "Implémenté un pipeline CI/CD qui a réduit le temps de déploiement de 65% et diminué les rapports de bugs de 30% grâce aux tests automatisés.",
        "Conçu et construit des services API RESTful qui traitent plus d'un million de requêtes quotidiennes avec 99,9% de disponibilité.",
        "Optimisé les requêtes de base de données et implémenté des stratégies de mise en cache qui ont amélioré les performances de l'application de 50%."
      ],
      es: [
        "Dirigí el desarrollo de una plataforma de análisis basada en la nube, resultando en una mejora del 40% en velocidades de procesamiento y un aumento del 25% en la participación de usuarios.",
        "Implementé un pipeline CI/CD que redujo el tiempo de despliegue en un 65% y disminuyó los informes de errores en un 30% mediante pruebas automatizadas.",
        "Diseñé y construí servicios API RESTful que procesan más de 1 millón de solicitudes diarias con un 99,9% de tiempo de actividad.",
        "Optimicé consultas de bases de datos e implementé estrategias de almacenamiento en caché que mejoraron el rendimiento de la aplicación en un 50%."
      ]
    },
    education: {
      en: [
        "Bachelor of Science in Computer Science with focus on software engineering. Completed thesis on distributed systems optimization.",
        "Master's degree in Data Science with specialization in machine learning algorithms. Research project on predictive analytics for healthcare.",
        "Full Stack Web Development certification with emphasis on modern JavaScript frameworks and responsive design principles."
      ],
      fr: [
        "Licence en Informatique avec spécialisation en génie logiciel. Thèse complétée sur l'optimisation des systèmes distribués.",
        "Master en Science des Données avec spécialisation en algorithmes d'apprentissage automatique. Projet de recherche sur l'analyse prédictive pour la santé.",
        "Certification en Développement Web Full Stack avec accent sur les frameworks JavaScript modernes et les principes de conception responsive."
      ],
      es: [
        "Licenciatura en Informática con enfoque en ingeniería de software. Tesis completada sobre optimización de sistemas distribuidos.",
        "Maestría en Ciencia de Datos con especialización en algoritmos de aprendizaje automático. Proyecto de investigación sobre análisis predictivo para el sector salud.",
        "Certificación en Desarrollo Web Full Stack con énfasis en frameworks modernos de JavaScript y principios de diseño responsivo."
      ]
    }
  },
  'Marketing': {
    jobTitles: {
      en: ['Marketing Manager', 'Social Media Specialist', 'Brand Manager', 'Content Strategist', 'SEO Specialist'],
      fr: ['Responsable Marketing', 'Spécialiste des Médias Sociaux', 'Responsable de Marque', 'Stratège de Contenu', 'Spécialiste SEO'],
      es: ['Gerente de Marketing', 'Especialista en Redes Sociales', 'Gerente de Marca', 'Estratega de Contenido', 'Especialista en SEO']
    },
    skills: {
      en: ['UI/UX', 'Visual Design', 'Leadership', 'Coaching', 'Social Media', 'Brand Strategy', 'Content Creation', 'Analytics'],
      fr: ['UI/UX', 'Design Visuel', 'Leadership', 'Coaching', 'Médias Sociaux', 'Stratégie de Marque', 'Création de Contenu', 'Analytique'],
      es: ['UI/UX', 'Diseño Visual', 'Liderazgo', 'Coaching', 'Redes Sociales', 'Estrategia de Marca', 'Creación de Contenido', 'Analítica']
    },
    aboutMe: {
      en: [
        "Results-driven marketing professional with expertise in developing and executing comprehensive marketing strategies across digital and traditional channels.",
        "Creative social media specialist with a proven track record of growing brand presence and engagement through innovative content strategies and community management.",
        "Strategic brand manager passionate about building and nurturing brand identities that resonate with target audiences and drive customer loyalty."
      ],
      fr: [
        "Professionnel du marketing axé sur les résultats, expert dans le développement et l'exécution de stratégies marketing complètes à travers les canaux numériques et traditionnels.",
        "Spécialiste créatif des médias sociaux avec un historique prouvé de croissance de la présence de marque et de l'engagement grâce à des stratégies de contenu innovantes et à la gestion de communauté.",
        "Responsable de marque stratégique passionné par la construction et le développement d'identités de marque qui résonnent avec les publics cibles et favorisent la fidélité des clients."
      ],
      es: [
        "Profesional de marketing orientado a resultados con experiencia en el desarrollo y ejecución de estrategias de marketing integrales en canales digitales y tradicionales.",
        "Especialista creativo en redes sociales con un historial probado de crecimiento de presencia de marca y compromiso a través de estrategias de contenido innovadoras y gestión de comunidades.",
        "Gerente de marca estratégico apasionado por construir y nutrir identidades de marca que resuenen con audiencias objetivo y fomenten la lealtad del cliente."
      ]
    },
    experience: {
      en: [
        "Developed and implemented comprehensive digital marketing strategies that increased website traffic by 75% and lead generation by 60%.",
        "Created and managed social media campaigns that grew follower base by 120% and engagement rate by 45% over a 12-month period.",
        "Led rebranding initiative that increased brand recognition by 35% and customer loyalty by 28% based on market research.",
        "Managed content marketing team that produced award-winning campaigns resulting in 50% increase in conversion rates."
      ],
      fr: [
        "Développé et mis en œuvre des stratégies de marketing numérique complètes qui ont augmenté le trafic du site web de 75% et la génération de leads de 60%.",
        "Créé et géré des campagnes de médias sociaux qui ont augmenté la base de followers de 120% et le taux d'engagement de 45% sur une période de 12 mois.",
        "Dirigé une initiative de rebranding qui a augmenté la reconnaissance de la marque de 35% et la fidélité des clients de 28% selon des études de marché.",
        "Géré une équipe de marketing de contenu qui a produit des campagnes primées résultant en une augmentation de 50% des taux de conversion."
      ],
      es: [
        "Desarrollé e implementé estrategias integrales de marketing digital que aumentaron el tráfico del sitio web en un 75% y la generación de leads en un 60%.",
        "Creé y gestioné campañas de redes sociales que aumentaron la base de seguidores en un 120% y la tasa de engagement en un 45% durante un período de 12 meses.",
        "Lideré una iniciativa de renovación de marca que aumentó el reconocimiento de marca en un 35% y la lealtad del cliente en un 28% según estudios de mercado.",
        "Dirigí un equipo de marketing de contenidos que produjo campañas premiadas que resultaron en un aumento del 50% en las tasas de conversión."
      ]
    },
    education: {
      en: [
        "Bachelor's Degree in Marketing with specialization in digital strategies. Senior project focused on emerging social media platforms.",
        "Master's in Business Administration with emphasis on brand management. Research thesis on consumer psychology in digital environments.",
        "Digital Marketing certification with focus on analytics, SEO, and paid advertising strategies across multiple platforms."
      ],
      fr: [
        "Licence en Marketing avec spécialisation en stratégies numériques. Projet de fin d'études axé sur les plateformes émergentes de médias sociaux.",
        "Master en Administration des Affaires avec accent sur la gestion de marque. Thèse de recherche sur la psychologie du consommateur dans les environnements numériques.",
        "Certification en Marketing Digital avec focus sur l'analytique, le SEO, et les stratégies de publicité payante sur plusieurs plateformes."
      ],
      es: [
        "Licenciatura en Marketing con especialización en estrategias digitales. Proyecto final centrado en plataformas emergentes de redes sociales.",
        "Maestría en Administración de Empresas con énfasis en gestión de marca. Tesis de investigación sobre psicología del consumidor en entornos digitales.",
        "Certificación en Marketing Digital con enfoque en analítica, SEO y estrategias de publicidad pagada en múltiples plataformas."
      ]
    }
  },
  'Finance': {
    jobTitles: {
      en: ['Financial Analyst', 'Accountant', 'Investment Banker', 'Financial Manager', 'Risk Analyst'],
      fr: ['Analyste Financier', 'Comptable', 'Banquier d\'Investissement', 'Directeur Financier', 'Analyste de Risques'],
      es: ['Analista Financiero', 'Contador', 'Banquero de Inversión', 'Gerente Financiero', 'Analista de Riesgos']
    },
    skills: {
      en: ['UI/UX', 'Visual Design', 'Leadership', 'Coaching', 'Financial Analysis', 'Risk Management', 'Excel', 'Forecasting'],
      fr: ['UI/UX', 'Design Visuel', 'Leadership', 'Coaching', 'Analyse Financière', 'Gestion des Risques', 'Excel', 'Prévisions'],
      es: ['UI/UX', 'Diseño Visual', 'Liderazgo', 'Coaching', 'Análisis Financiero', 'Gestión de Riesgos', 'Excel', 'Previsión']
    },
    aboutMe: {
      en: [
        "Detail-oriented financial analyst with expertise in developing comprehensive financial models and providing strategic insights to drive business growth and profitability.",
        "Experienced accountant with strong knowledge of financial regulations and reporting standards. Committed to maintaining the highest level of accuracy and integrity in financial operations.",
        "Investment banking professional skilled in evaluating market trends and identifying lucrative investment opportunities. Proven track record of successful deal execution and client relationship management."
      ],
      fr: [
        "Analyste financier méticuleux avec expertise dans le développement de modèles financiers complets et la fourniture d'aperçus stratégiques pour stimuler la croissance et la rentabilité de l'entreprise.",
        "Comptable expérimenté avec une solide connaissance des réglementations financières et des normes de reporting. Engagé à maintenir le plus haut niveau de précision et d'intégrité dans les opérations financières.",
        "Professionnel de la banque d'investissement compétent dans l'évaluation des tendances du marché et l'identification d'opportunités d'investissement lucratives. Historique prouvé d'exécution réussie de transactions et de gestion des relations clients."
      ],
      es: [
        "Analista financiero orientado al detalle con experiencia en el desarrollo de modelos financieros integrales y proporcionando insights estratégicos para impulsar el crecimiento y la rentabilidad del negocio.",
        "Contador experimentado con sólido conocimiento de regulaciones financieras y estándares de informes. Comprometido con mantener el más alto nivel de precisión e integridad en las operaciones financieras.",
        "Profesional de banca de inversión hábil en evaluar tendencias de mercado e identificar oportunidades de inversión lucrativas. Historial probado de ejecución exitosa de acuerdos y gestión de relaciones con clientes."
      ]
    },
    experience: {
      en: [
        "Developed financial models that improved forecasting accuracy by 35% and helped secure $10M in additional funding.",
        "Implemented cost-saving measures that reduced operational expenses by 20% while maintaining service quality.",
        "Led financial due diligence for 5 major acquisitions valued at over $50M, ensuring compliance and optimizing deal structures.",
        "Created advanced dashboard reporting systems that increased transparency and reduced month-end close time by 40%."
      ],
      fr: [
        "Développé des modèles financiers qui ont amélioré la précision des prévisions de 35% et aidé à obtenir 10 millions de dollars de financement supplémentaire.",
        "Mis en œuvre des mesures d'économie qui ont réduit les dépenses opérationnelles de 20% tout en maintenant la qualité du service.",
        "Dirigé la due diligence financière pour 5 acquisitions majeures évaluées à plus de 50 millions de dollars, assurant la conformité et optimisant les structures de transactions.",
        "Créé des systèmes avancés de reporting par tableau de bord qui ont augmenté la transparence et réduit le temps de clôture de fin de mois de 40%."
      ],
      es: [
        "Desarrollé modelos financieros que mejoraron la precisión de las previsiones en un 35% y ayudaron a asegurar $10M en financiamiento adicional.",
        "Implementé medidas de ahorro de costos que redujeron los gastos operativos en un 20% mientras mantenían la calidad del servicio.",
        "Dirigí la debida diligencia financiera para 5 adquisiciones importantes valoradas en más de $50M, asegurando el cumplimiento y optimizando las estructuras de acuerdos.",
        "Creé sistemas avanzados de informes de panel que aumentaron la transparencia y redujeron el tiempo de cierre de fin de mes en un 40%."
      ]
    },
    education: {
      en: [
        "Bachelor's degree in Finance with focus on investment analysis. Completed thesis on emerging market investment strategies.",
        "Master's in Financial Management with specialization in corporate finance. Research focused on optimization of capital structures.",
        "Certified Financial Analyst (CFA) with additional certification in Financial Risk Management (FRM). Specialized training in quantitative analysis methods."
      ],
      fr: [
        "Licence en Finance avec focus sur l'analyse d'investissement. Thèse complétée sur les stratégies d'investissement dans les marchés émergents.",
        "Master en Gestion Financière avec spécialisation en finance d'entreprise. Recherche axée sur l'optimisation des structures de capital.",
        "Analyste Financier Certifié (CFA) avec certification supplémentaire en Gestion des Risques Financiers (FRM). Formation spécialisée en méthodes d'analyse quantitative."
      ],
      es: [
        "Licenciatura en Finanzas con enfoque en análisis de inversiones. Tesis completada sobre estrategias de inversión en mercados emergentes.",
        "Maestría en Gestión Financiera con especialización en finanzas corporativas. Investigación centrada en la optimización de estructuras de capital.",
        "Analista Financiero Certificado (CFA) con certificación adicional en Gestión de Riesgos Financieros (FRM). Formación especializada en métodos de análisis cuantitativo."
      ]
    }
  }
};

// Section titles in different languages
const sectionTitles = {
  en: {
    aboutMe: 'About Me',
    experience: 'Experience',
    education: 'Education',
    language: 'Language',
    expertise: 'Expertise',
    reference: 'Reference',
    phone: 'Phone',
    jobPosition: 'Job Position'
  },
  fr: {
    aboutMe: 'À Propos de Moi',
    experience: 'Expérience',
    education: 'Formation',
    language: 'Langues',
    expertise: 'Expertise',
    reference: 'Référence',
    phone: 'Téléphone',
    jobPosition: 'Poste'
  },
  es: {
    aboutMe: 'Sobre Mí',
    experience: 'Experiencia',
    education: 'Educación',
    language: 'Idiomas',
    expertise: 'Habilidades',
    reference: 'Referencia',
    phone: 'Teléfono',
    jobPosition: 'Cargo'
  }
};

// Languages available for candidates
const languageOptions = {
  en: ['Spanish', 'English', 'Japanese', 'Korean'],
  fr: ['Espagnol', 'Anglais', 'Japonais', 'Coréen'],
  es: ['Español', 'Inglés', 'Japonés', 'Coreano']
};

// Generate a random CV with real content
function generateCV(sector, language) {
  const sectorData = sectors[sector];
  
  // Get random name based on language
  const nameIndex = Math.floor(Math.random() * names[language].length);
  const firstName = names[language][nameIndex][0];
  const lastName = names[language][nameIndex][1];
  
  // Pick random job title based on sector and language
  const jobTitleIndex = Math.floor(Math.random() * sectorData.jobTitles[language].length);
  const jobTitle = sectorData.jobTitles[language][jobTitleIndex];
  
  // Pick random about me text
  const aboutMeIndex = Math.floor(Math.random() * sectorData.aboutMe[language].length);
  const aboutMe = sectorData.aboutMe[language][aboutMeIndex];
  
  // Generate work experience (2 companies)
  const experience = [];
  const currentYear = new Date().getFullYear();
  let endYear = currentYear;
  
  for (let i = 0; i < 2; i++) {
    const duration = 1 + Math.floor(Math.random() * 4); // 1-4 years
    const startYear = endYear - duration;
    
    // Pick random description
    const descIndex = Math.floor(Math.random() * sectorData.experience[language].length);
    
    experience.push({
      company: `Company Name`,
      position: sectionTitles[language].jobPosition,
      startYear: startYear,
      endYear: i === 0 ? currentYear : endYear,
      description: sectorData.experience[language][descIndex]
    });
    
    endYear = startYear - 1;
  }
  
  // Generate education (3 entries)
  const education = [];
  
  for (let i = 0; i < 3; i++) {
    // Get random education text
    const eduIndex = Math.min(i, sectorData.education[language].length - 1);
    
    education.push({
      university: 'University Name',
      degree: 'Your Degree',
      year: 2015 - i * 2,
      description: sectorData.education[language][eduIndex]
    });
  }
  
  // Generate skills (exactly 4 like in the template)
  const skills = sectorData.skills[language].slice(0, 4);
  
  // Generate language proficiencies (exactly 4 like in the template)
  const languageProfs = languageOptions[language].map(lang => ({
    language: lang,
    // Random level between 0.3 and 0.9
    level: 0.3 + (Math.random() * 0.6)
  }));
  
  // Generate a reference
  const reference = {
    name: 'Lorna Alvarado',
    company: 'Company Name',
    position: sectionTitles[language].jobPosition,
    phone: '+123-456-7890'
  };
  
  // Email domain based on name
  const emailDomain = 'reallygreatsite.com';
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${emailDomain}`;
  
  // Compile the CV
  return {
    personalInfo: {
      firstName: firstName,
      lastName: lastName,
      fullName: `${firstName} ${lastName}`,
      jobTitle: jobTitle,
      phone: '+123-456-7890',
      email: email,
      address: '123 Anywhere St., Any City'
    },
    aboutMe: aboutMe,
    experience: experience,
    education: education,
    skills: skills,
    languages: languageProfs,
    reference: reference,
    language: language,
    sector: sector,
    titles: sectionTitles[language]
  };
}

// Function to generate a batch of CVs
function generateCVBatch(count = 10) {
  const results = [];
  const sectorNames = Object.keys(sectors);
  const languages = ['en', 'fr', 'es'];
  
  for (let i = 0; i < count; i++) {
    // Rotate through sectors and languages
    const sector = sectorNames[i % sectorNames.length];
    const language = languages[Math.floor(i / sectorNames.length) % languages.length];
    
    results.push(generateCV(sector, language));
  }
  
  return results;
}

// Function to convert CV object to HTML based on the exact template
function generateHTML(cv) {
  const { personalInfo, aboutMe, experience, education, skills, languages, reference, titles } = cv;
  
  return `
<!DOCTYPE html>
<html lang="${cv.language}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${personalInfo.fullName} - CV</title>
  <style>
    /* Reset */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: Arial, sans-serif;
      line-height: 1.5;
      color: #333;
      max-width: 800px;
      margin: 0 auto;
    }
    
    /* General layout */
    .container {
      display: flex;
      flex-direction: column;
    }
    
    /* Header */
    .header {
      display: flex;
      justify-content: space-between;
    }
    
    .header-left {
      background-color: #333;
      color: white;
      padding: 40px;
      width: 40%;
    }
    
    .header-right {
      padding: 20px;
      width: 60%;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    
    .contact-item {
      display: flex;
      align-items: center;
      margin-bottom: 10px;
    }
    
    /* Sections */
    .section {
      padding: 20px;
      border-bottom: 1px solid #ddd;
    }
    
    .section-title {
      font-size: 24px;
      font-weight: bold;
      margin-bottom: 20px;
    }
    
    .section-content {
      margin-bottom: 20px;
    }
    
    /* Experience and Education */
    .timeline-item {
      display: flex;
      margin-bottom: 20px;
    }
    
    .timeline-left {
      width: 30%;
    }
    
    .timeline-right {
      width: 70%;
    }
    
    /* Skills and Languages */
    .bottom-section {
      display: flex;
      border-bottom: 1px solid #ddd;
    }
    
    .bottom-column {
      flex: 1;
      padding: 20px;
    }
    
    .language-item {
      margin-bottom: 15px;
    }
    
    .language-bar {
      height: 10px;
      background-color: #ddd;
      margin-top: 5px;
    }
    
    .language-level {
      height: 100%;
      background-color: #333;
    }
    
    .expertise-list {
      list-style-type: none;
    }
    
    .expertise-list li {
      margin-bottom: 10px;
      position: relative;
      padding-left: 20px;
    }
    
    .expertise-list li:before {
      content: "•";
      position: absolute;
      left: 0;
      color: #333;
    }
    
    /* Name and title */
    .name {
      text-transform: uppercase;
      font-size: 28px;
      font-weight: bold;
      letter-spacing: 1px;
    }
    
    .job-title {
      text-transform: uppercase;
      font-size: 16px;
      letter-spacing: 1px;
      margin-top: 5px;
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Header -->
    <div class="header">
      <div class="header-left">
        <div class="name">${personalInfo.fullName}</div>
        <div class="job-title">${personalInfo.jobTitle}</div>
      </div>
      <div class="header-right">
        <div class="contact-item">
          <div>${personalInfo.phone}</div>
        </div>
        <div class="contact-item">
          <div>${personalInfo.email}</div>
        </div>
        <div class="contact-item">
          <div>${personalInfo.address}</div>
        </div>
      </div>
    </div>
    
    <!-- About Me -->
    <div class="section">
      <div class="section-title">${titles.aboutMe}</div>
      <p>${aboutMe}</p>
    </div>
    
    <!-- Experience -->
    <div class="section">
      <div class="section-title">${titles.experience}</div>
      ${experience.map(exp => `
        <div class="timeline-item">
          <div class="timeline-left">
            <div>${exp.company} ${exp.startYear} - ${exp.endYear}</div>
            <div>${exp.position}</div>
          </div>
          <div class="timeline-right">
            <p>${exp.description}</p>
          </div>
        </div>
      `).join('')}
    </div>
    
    <!-- Education -->
    <div class="section">
      <div class="section-title">${titles.education}</div>
      ${education.map(edu => `
        <div class="timeline-item">
          <div class="timeline-left">
            <div>${edu.year}</div>
            <div>${edu.university}</div>
            <div>${edu.degree}</div>
          </div>
          <div class="timeline-right">
            <p>${edu.description}</p>
          </div>
        </div>
      `).join('')}
    </div>
    
    <!-- Bottom Section: Languages, Expertise, Reference -->
    <div class="bottom-section">
      <!-- Languages -->
      <div class="bottom-column">
        <div class="section-title">${titles.language}</div>
        ${languages.map(lang => `
          <div class="language-item">
            <div>${lang.language}</div>
            <div class="language-bar">
              <div class="language-level" style="width: ${lang.level * 100}%;"></div>
            </div>
          </div>
        `).join('')}
      </div>
      
      <!-- Expertise -->
      <div class="bottom-column">
        <div class="section-title">${titles.expertise}</div>
        <ul class="expertise-list">
          ${skills.map(skill => `<li>${skill}</li>`).join('')}
        </ul>
      </div>
      
      <!-- Reference -->
      <div class="bottom-column">
        <div class="section-title">${titles.reference}</div>
        <div>${reference.name}</div>
        <div>${reference.company}/${reference.position}</div>
        <div>${titles.phone}</div>
        <div>${reference.phone}</div>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

// Function to convert HTML to PDF using Puppeteer
async function generatePDF(cv, outputDir) {
  const html = generateHTML(cv);
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  // Create filename based on CV details
  const filename = `${cv.personalInfo.firstName.toLowerCase()}_${cv.personalInfo.lastName.toLowerCase()}_${cv.sector.toLowerCase()}_${cv.language}.pdf`;
  const outputPath = path.join(outputDir, filename);
  
  // Set content and generate PDF
  await page.setContent(html);
  await page.pdf({
    path: outputPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '0.4in',
      right: '0.4in',
      bottom: '0.4in',
      left: '0.4in'
    }
  });
  
  await browser.close();
  return filename;
}

// Generate and save a batch of CVs as PDFs
async function generateCVsAsPDFs(count = 10, outputDir = './generated_cvs') {
  // Create output directory if it doesn't exist
  await fs.ensureDir(outputDir);
  
  // Generate CV objects
  const cvs = generateCVBatch(count);
  const results = [];
  
  console.log(`Generating ${count} CVs as PDFs...`);
  
  // Process each CV in sequence to prevent memory issues
  for (let i = 0; i < cvs.length; i++) {
    const cv = cvs[i];
    console.log(`Processing CV ${i+1}/${cvs.length}: ${cv.personalInfo.fullName} (${cv.sector}, ${cv.language})`);
    
    try {
      const filename = await generatePDF(cv, outputDir);
      results.push({
        name: cv.personalInfo.fullName,
        sector: cv.sector,
        language: cv.language,
        filename: filename
      });
      console.log(`Created: ${filename}`);
    } catch (error) {
      console.error(`Error generating PDF for ${cv.personalInfo.fullName}:`, error);
    }
  }
  
  console.log(`\nSuccessfully generated ${results.length} PDFs in ${outputDir}`);
  return results;
}

// Export functions for use
module.exports = {
  generateCV,
  generateCVBatch,
  generateHTML,
  generatePDF,
  generateCVsAsPDFs,
  sectors
};