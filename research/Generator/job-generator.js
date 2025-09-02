/** 
 * Job Description Generator
 * This script generates structured job descriptions for different roles across various domains
 * and saves them to text files.
 */
const fs = require('fs');
const path = require('path');

// Template structure based on the provided example
function generateJobDescription(options) {
  const {
    title,
    domain,
    location,
    postedTime,
    contractLength,
    workType,
    hoursPerDay,
    overlapRequired,
    timezone,
    totalYearsExp,
    mandatorySkills,
    roleDescription,
    responsibilities,
    requirements,
    niceToHave,
    skills
  } = options;

  return `${title} - ${domain}
${location} · ${postedTime} ago

About the job
**${title} - **${domain} **Location: **${location} Permanent Remote **Contract length** - ${contractLength} **Opportunit**y- ${workType}, ${hoursPerDay} hours, Overlap Required: ${overlapRequired} hours **${timezone} Total Years Of exp**: ${totalYearsExp}+ years experience **Mandatory Skills**: ${mandatorySkills} **About The Role **${roleDescription} **Responsibilities**
${formatBulletPoints(responsibilities)}
**Requirements**
${formatBulletPoints(requirements)}
${roleDescription.split('.')[0]}. If you're passionate about ${domain.toLowerCase()} and eager to push the boundaries of ${domain.toLowerCase()}-driven software development, we'd love to hear from you! **Nice To Have**
${formatBulletPoints(niceToHave)}
Skills: ${skills.join(',')}`;
}

// Helper function to format bullet points
function formatBulletPoints(points) {
  return points.map(point => `* ${point}`).join('\n');
}

// Sample job descriptions for different domains
const jobTemplates = {
  // LLM/AI Domain
  llmAI: {
    title: "Sr Rust Developer",
    domain: "LLM",
    location: "Anywhere in the World",
    postedTime: "3 weeks",
    contractLength: "5 - 20 Months",
    workType: "Full Time",
    hoursPerDay: 8,
    overlapRequired: 5,
    timezone: "PST",
    totalYearsExp: 5,
    mandatorySkills: "Rust - 3 yrs, Rust Frameworks(Tokio, Actix, Rocket) - 3 yrs, Libraries(Serde and Rayon) - 3 years",
    roleDescription: "We are looking for an experienced Rust Developer to contribute to a cutting-edge project focused on evaluating AI-assisted Rust development. This role involves working on real-world Rust codebases, implementing features, debugging, refactoring, and writing comprehensive tests to ensure memory safety and correctness.",
    responsibilities: [
      "Navigate and modify complex Rust codebases using CLI tools like grep and ripgrep.",
      "Implement new features with a focus on memory safety, ownership rules, and type correctness.",
      "Write and execute tests using cargo tests, including property-based testing (protest or quick check).",
      "Refactor existing Rust code while maintaining functionality and performance.",
      "Debug and fix memory safety, ownership, and concurrency-related issues.",
      "Set up and manage Rust development environments using cargo, including handling dependencies and feature flags.",
      "Ensure best practices in Rust development, including proper error handling, concurrency safety, and efficient memory usage."
    ],
    requirements: [
      "Strong experience with Rust programming language concepts, including ownership, borrowing, and lifetimes.",
      "Familiarity with Rust frameworks likeTokio, Actix, Rocket and libraries such as Serde and Rayon.",
      "Experience with Rust's testing ecosystem, including unit, integration, and property-based testing.",
      "Knowledge of multi-threading and asynchronous programming in Rust.",
      "Ability to work with complex architectural patterns and refactor code without introducing regressions.",
      "Strong debugging skills, including fixing memory and concurrency issues.",
      "Experience with performance profiling and benchmarking in Rust (cargo bench).",
      "4+ years of work experience"
    ],
    niceToHave: [
      "Experience contributing to open-source Rust projects.",
      "Familiarity with writing Rust documentation and designing APIs with doc-tests."
    ],
    skills: ["ci", "rust frameworks (tokio, actix, rocket)", "rayon", "concurrency", "rust development", "serde", "blockchain", "testing (cargo tests, property-based testing)", "cli tools (grep, ripgrep)", "tokio", "refactoring", "cargo testing", "ripgrep", "ownership rules", "ownership", "performance profiling", "testing", "testing ecosystem (unit, integration, property-based)", "memory profiling", "cargo tests", "cargo", "testing ecosystem (unit, integration, property-based testing)", "property-based testing", "grep", "cd", "rust", "ai/ml", "git", "type correctness", "asynchronous programming", "debugging", "performance profiling and benchmarking", "benchmarking", "memory safety", "multi-threading", "concurrency programming", "ci/cd pipelines", "ai/ml outputs", "ci/cd", "actix", "error handling", "rocket", "testing (unit, integration, property-based)", "libraries (serde, rayon)"]
  },
  
  // Web Development Domain
  webDev: {
    title: "Full Stack Developer",
    domain: "Web Development",
    location: "Remote, Europe",
    postedTime: "2 weeks",
    contractLength: "12 - 24 Months",
    workType: "Full Time",
    hoursPerDay: 8,
    overlapRequired: 4,
    timezone: "CET",
    totalYearsExp: 4,
    mandatorySkills: "React - 3 yrs, Node.js - 3 yrs, TypeScript - 2 yrs, GraphQL - 1 yr",
    roleDescription: "We are seeking a skilled Full Stack Developer to join our agile team building modern web applications. You will be responsible for developing both frontend and backend components, implementing responsive designs, and ensuring application performance and scalability across our product suite.",
    responsibilities: [
      "Design and develop feature-rich frontend components using React, Redux, and TypeScript.",
      "Build RESTful APIs and GraphQL endpoints using Node.js and Express.",
      "Work with database technologies including MongoDB, PostgreSQL, and Redis.",
      "Implement responsive web designs and ensure cross-browser compatibility.",
      "Write clean, maintainable, and well-documented code.",
      "Participate in code reviews and contribute to architectural decisions.",
      "Optimize applications for maximum speed and scalability.",
      "Collaborate with product managers, designers, and other stakeholders."
    ],
    requirements: [
      "Strong proficiency in React, Node.js, and TypeScript.",
      "Experience with modern frontend tools and workflows (Webpack, ESLint, Jest).",
      "Knowledge of GraphQL and RESTful API design principles.",
      "Solid understanding of database design and optimization.",
      "Experience with version control systems, particularly Git.",
      "Familiarity with CI/CD pipelines and deployment strategies.",
      "Good understanding of web security principles and best practices.",
      "Bachelor's degree in Computer Science or equivalent practical experience."
    ],
    niceToHave: [
      "Experience with Next.js or other React frameworks.",
      "Knowledge of containerization using Docker and Kubernetes.",
      "Experience with AWS or other cloud service providers.",
      "Contributions to open-source projects.",
      "Understanding of microservice architecture principles."
    ],
    skills: ["react", "node.js", "typescript", "javascript", "graphql", "restful apis", "mongodb", "postgresql", "redis", "webpack", "eslint", "jest", "git", "ci/cd", "redux", "express.js", "responsive design", "cross-browser compatibility", "database design", "web security", "html5", "css3", "sass", "less", "material-ui", "tailwind css", "ui/ux", "agile methodologies", "scrum", "api development", "oauth", "jwt", "websockets", "next.js", "docker", "aws", "cloud services", "microservices"]
  },
  
  // Data Science Domain
  dataScience: {
    title: "Senior Data Scientist",
    domain: "FinTech",
    location: "New York or Remote",
    postedTime: "1 week",
    contractLength: "Permanent",
    workType: "Full Time",
    hoursPerDay: 8,
    overlapRequired: 6,
    timezone: "EST",
    totalYearsExp: 6,
    mandatorySkills: "Python - 5 yrs, Machine Learning - 4 yrs, SQL - 3 yrs, Financial data analysis - 3 yrs",
    roleDescription: "We are looking for an experienced Data Scientist to join our FinTech company. You will work on developing predictive models for financial fraud detection, risk assessment, and algorithmic trading strategies. This role requires a strong background in machine learning, statistical analysis, and financial domain knowledge.",
    responsibilities: [
      "Develop and implement machine learning models for financial applications.",
      "Process and analyze large financial datasets to identify patterns and insights.",
      "Create automated risk assessment and fraud detection systems.",
      "Build and optimize algorithmic trading strategies.",
      "Collaborate with engineering teams to implement models in production.",
      "Communicate complex findings to stakeholders in clear, actionable terms.",
      "Stay current with the latest research in machine learning and financial technology.",
      "Mentor junior data scientists and contribute to best practices."
    ],
    requirements: [
      "Advanced degree in Computer Science, Statistics, Mathematics, or related field.",
      "Strong programming skills in Python and proficiency with data science libraries (pandas, numpy, scikit-learn, TensorFlow/PyTorch).",
      "Experience with SQL and NoSQL databases.",
      "Proven track record of building and deploying machine learning models in production.",
      "Knowledge of financial markets, products, and regulations.",
      "Experience with time series analysis and forecasting methods.",
      "Strong understanding of statistical methods and experimental design.",
      "Excellent communication skills and ability to explain complex concepts to non-technical audiences."
    ],
    niceToHave: [
      "Experience with cloud-based machine learning platforms (AWS SageMaker, Google AI Platform, Azure ML).",
      "Knowledge of NLP techniques for financial text analysis.",
      "Experience with Spark or other big data technologies.",
      "CFA, FRM, or other financial certifications.",
      "Published research in machine learning or financial modeling."
    ],
    skills: ["python", "machine learning", "sql", "financial data analysis", "pandas", "numpy", "scikit-learn", "tensorflow", "pytorch", "time series analysis", "forecasting", "risk modeling", "fraud detection", "algorithmic trading", "statistical analysis", "data visualization", "financial markets", "quantitative analysis", "feature engineering", "model deployment", "a/b testing", "cloud computing", "aws", "google cloud", "azure", "big data", "spark", "kafka", "mongodb", "deep learning", "reinforcement learning", "nlp", "financial regulations", "data ethics", "jupyter notebooks", "git", "docker", "financial modeling", "predictive analytics"]
  },
  
  // DevOps Domain
  devOps: {
    title: "DevOps Engineer",
    domain: "Cloud Infrastructure",
    location: "Remote, US",
    postedTime: "5 days",
    contractLength: "Permanent",
    workType: "Full Time",
    hoursPerDay: 8,
    overlapRequired: 5,
    timezone: "PST/EST",
    totalYearsExp: 5,
    mandatorySkills: "AWS - 3 yrs, Kubernetes - 3 yrs, Terraform - 2 yrs, CI/CD pipelines - 3 yrs",
    roleDescription: "We are seeking an experienced DevOps Engineer to help build and maintain our cloud infrastructure and deployment processes. You will be responsible for designing, implementing, and managing our AWS-based infrastructure using Infrastructure as Code principles, containerization, and automated CI/CD pipelines.",
    responsibilities: [
      "Design, implement, and manage AWS cloud infrastructure using Terraform.",
      "Build and maintain Kubernetes clusters for application deployment.",
      "Develop and optimize CI/CD pipelines using GitHub Actions, Jenkins, or CircleCI.",
      "Implement monitoring, alerting, and logging solutions using Prometheus, Grafana, and ELK stack.",
      "Automate infrastructure deployment, scaling, and disaster recovery processes.",
      "Collaborate with development teams to improve deployment workflows and application performance.",
      "Ensure system security, reliability, and compliance.",
      "Provide on-call support and troubleshoot production issues."
    ],
    requirements: [
      "Strong experience with AWS services (EC2, S3, RDS, EKS, Lambda, etc.).",
      "Proficiency with Infrastructure as Code tools, particularly Terraform.",
      "Experience with containerization using Docker and orchestration with Kubernetes.",
      "Solid understanding of CI/CD principles and experience with CI/CD tools.",
      "Knowledge of monitoring, logging, and observability best practices.",
      "Experience with Linux system administration.",
      "Strong scripting skills (Bash, Python).",
      "Understanding of network security concepts and best practices."
    ],
    niceToHave: [
      "Experience with multiple cloud providers (AWS, GCP, Azure).",
      "Knowledge of security automation and compliance as code.",
      "Experience with service mesh technologies like Istio.",
      "Familiarity with GitOps workflows.",
      "Experience with database administration and optimization."
    ],
    skills: ["aws", "kubernetes", "terraform", "ci/cd pipelines", "docker", "infrastructure as code", "linux", "bash", "python", "github actions", "jenkins", "circleci", "prometheus", "grafana", "elk stack", "monitoring", "logging", "observability", "cloud architecture", "microservices", "disaster recovery", "high availability", "security", "networking", "load balancing", "auto-scaling", "serverless", "lambda", "ec2", "s3", "rds", "eks", "cloudformation", "ansible", "configuration management", "git", "devops", "sre", "istio", "service mesh", "gitops", "argocd", "helm", "cloud security", "compliance"]
  },
  
  // Mobile Development Domain
  mobileDev: {
    title: "Senior iOS Developer",
    domain: "Mobile Applications",
    location: "Remote, Global",
    postedTime: "4 days",
    contractLength: "6 - 12 Months",
    workType: "Full Time",
    hoursPerDay: 8,
    overlapRequired: 3,
    timezone: "GMT",
    totalYearsExp: 5,
    mandatorySkills: "Swift - 4 yrs, iOS SDK - 4 yrs, UIKit/SwiftUI - 3 yrs, Xcode - 4 yrs",
    roleDescription: "We are looking for a Senior iOS Developer to join our mobile development team. You will be responsible for designing and building advanced applications for the iOS platform, collaborating with cross-functional teams, and mentoring junior developers. The ideal candidate has a passion for mobile technologies and delivering exceptional user experiences.",
    responsibilities: [
      "Design and build applications for the iOS platform using Swift and Apple's latest frameworks.",
      "Collaborate with cross-functional teams to define, design, and ship new features.",
      "Ensure the performance, quality, and responsiveness of applications.",
      "Identify and correct bottlenecks and fix bugs.",
      "Help maintain code quality, organization, and automatization.",
      "Implement automated testing and continuous integration practices.",
      "Stay up-to-date with the latest iOS frameworks, practices, and patterns.",
      "Mentor junior iOS developers and contribute to technical decisions."
    ],
    requirements: [
      "Strong proficiency in Swift and the iOS SDK.",
      "Experience with UIKit, SwiftUI, and other Apple frameworks.",
      "Knowledge of iOS design principles, patterns, and best practices.",
      "Understanding of Apple's design guidelines and App Store submission process.",
      "Experience with RESTful APIs and JSON parsing.",
      "Familiarity with Git and GitHub workflow.",
      "Experience with Core Data, SQLite, or other local storage solutions.",
      "Strong problem-solving skills and attention to detail."
    ],
    niceToHave: [
      "Experience with reactive programming (RxSwift, Combine).",
      "Knowledge of architectural patterns (MVVM, Clean Architecture).",
      "Experience with CI/CD for mobile applications (Fastlane, GitHub Actions).",
      "Understanding of accessibility and internationalization best practices.",
      "Experience with SwiftUI and Combine frameworks."
    ],
    skills: ["swift", "ios sdk", "uikit", "swiftui", "xcode", "cocoa touch", "core data", "sqlite", "rest apis", "json", "git", "github", "mobile development", "app architecture", "mvvm", "clean architecture", "ui/ux", "app performance", "memory management", "autolayout", "storyboards", "dependency injection", "unit testing", "xctest", "ui testing", "swift package manager", "cocoapods", "debugging", "code review", "fastlane", "ci/cd", "apple human interface guidelines", "app store connect", "push notifications", "authentication", "rxswift", "combine", "concurrency", "grand central dispatch", "core animation", "arkit", "mapkit", "healthkit", "coreml", "vision", "simd", "metal"]
  },
  
  // New Domain: Cybersecurity
  cybersecurity: {
    title: "Cybersecurity Engineer",
    domain: "Cybersecurity",
    location: "Remote, Global",
    postedTime: "3 days",
    contractLength: "Permanent",
    workType: "Full Time",
    hoursPerDay: 8,
    overlapRequired: 3,
    timezone: "UTC",
    totalYearsExp: 4,
    mandatorySkills: "Network Security - 3 yrs, Penetration Testing - 2 yrs, Incident Response - 2 yrs",
    roleDescription: "We are looking for a Cybersecurity Engineer to protect digital assets and secure systems. You will monitor networks, detect vulnerabilities, and mitigate threats.",
    responsibilities: [
      "Monitor network traffic for suspicious activity",
      "Perform vulnerability assessments and penetration tests",
      "Develop and update incident response plans",
      "Collaborate with IT to implement security measures"
    ],
    requirements: [
      "Experience with cybersecurity tools and techniques",
      "Knowledge of network protocols and security standards",
      "Ability to respond to security incidents promptly",
      "Analytical skills with attention to detail",
      "Certifications like CISSP or CEH are a plus"
    ],
    niceToHave: [
      "Experience with cloud security",
      "Familiarity with regulatory compliance standards"
    ],
    skills: ["cybersecurity", "penetration testing", "network security", "incident response", "vulnerability assessment", "SIEM", "CISSP", "CEH", "firewall configuration"]
  },
  
  // New Domain: Game Development
  gameDev: {
    title: "Game Developer",
    domain: "Game Development",
    location: "Remote, Global",
    postedTime: "2 weeks",
    contractLength: "6 - 12 Months",
    workType: "Contract",
    hoursPerDay: 8,
    overlapRequired: 2,
    timezone: "PST",
    totalYearsExp: 3,
    mandatorySkills: "C# - 3 yrs, Unity - 3 yrs, Game Physics - 2 yrs",
    roleDescription: "We are seeking a Game Developer to create engaging game experiences. You will design, develop, and test game features and mechanics.",
    responsibilities: [
      "Develop game mechanics and features using Unity",
      "Collaborate with designers and artists",
      "Optimize game performance and debug issues",
      "Implement game physics and interactivity"
    ],
    requirements: [
      "Experience with Unity game engine",
      "Strong coding skills in C#",
      "Knowledge of game design principles",
      "Portfolio demonstrating game projects"
    ],
    niceToHave: [
      "Experience with VR/AR development",
      "Knowledge of multiplayer networking"
    ],
    skills: ["c#", "unity", "game development", "game physics", "debugging", "performance optimization", "vr/ar", "multiplayer", "game design"]
  },
  
  // New Domain: Product Management
  productMgmt: {
    title: "Product Manager",
    domain: "Product Management",
    location: "New York or Remote",
    postedTime: "1 week",
    contractLength: "Permanent",
    workType: "Full Time",
    hoursPerDay: 8,
    overlapRequired: 2,
    timezone: "EST",
    totalYearsExp: 5,
    mandatorySkills: "Product Strategy - 3 yrs, Agile Methodologies - 3 yrs, Market Analysis - 2 yrs",
    roleDescription: "We are seeking a Product Manager to drive product vision and roadmap. You will work with cross-functional teams to define and launch features.",
    responsibilities: [
      "Define product vision and strategy",
      "Collaborate with engineering and design teams",
      "Conduct market research and analyze trends",
      "Prioritize product features and track performance"
    ],
    requirements: [
      "Proven experience in product management",
      "Strong communication and analytical skills",
      "Ability to manage cross-functional teams",
      "Experience with agile methodologies"
    ],
    niceToHave: [
      "MBA or equivalent experience",
      "Experience with SaaS products"
    ],
    skills: ["product management", "market analysis", "agile", "roadmapping", "user research", "communication", "stakeholder management"]
  }
};

// Function to generate a job description based on a template
function generateFromTemplate(templateName) {
  const template = jobTemplates[templateName];
  if (!template) {
    return "Template not found. Available templates: " + Object.keys(jobTemplates).join(", ");
  }
  return generateJobDescription(template);
}

// Function to create a custom job description
function createCustomJobDescription(options) {
  const defaults = {
    location: "Remote",
    postedTime: "2 weeks",
    contractLength: "6 - 12 Months",
    workType: "Full Time",
    hoursPerDay: 8,
    overlapRequired: 4,
    timezone: "GMT",
    totalYearsExp: 3,
    responsibilities: ["Responsibility 1", "Responsibility 2", "Responsibility 3"],
    requirements: ["Requirement 1", "Requirement 2", "Requirement 3"],
    niceToHave: ["Nice to have 1", "Nice to have 2"],
    skills: ["skill1", "skill2", "skill3"]
  };
  
  const mergedOptions = { ...defaults, ...options };
  return generateJobDescription(mergedOptions);
}

// Function to save job description to file
function saveJobDescriptionToFile(description, filename) {
  try {
    fs.writeFileSync(filename, description);
    console.log(`Job description saved to ${filename}`);
  } catch (err) {
    console.error(`Error saving file ${filename}:`, err);
  }
}

// Generate and save all template job descriptions (original functionality)
const templates = Object.keys(jobTemplates);
templates.forEach(template => {
  const jobDescription = generateFromTemplate(template);
  const templateInfo = jobTemplates[template];
  const filename = `${templateInfo.title.replace(/\s+/g, '-').toLowerCase()}-${templateInfo.domain.replace(/\s+/g, '-').toLowerCase()}.txt`;
  saveJobDescriptionToFile(jobDescription, filename);
});

// Example of creating and saving a custom job description (original functionality)
const customJob = createCustomJobDescription({
  title: "Machine Learning Engineer",
  domain: "Computer Vision",
  mandatorySkills: "Python - 3 yrs, TensorFlow - 2 yrs, OpenCV - 2 yrs",
  roleDescription: "We are looking for a Machine Learning Engineer specialized in computer vision to develop cutting-edge solutions for our retail analytics platform.",
  responsibilities: [
    "Develop and deploy computer vision models for object detection and tracking",
    "Optimize models for edge deployment on various hardware",
    "Collaborate with product and data teams to define features"
  ],
  requirements: [
    "Strong experience with computer vision algorithms and techniques",
    "Experience deploying ML models to production",
    "Knowledge of ML optimization techniques for embedded systems"
  ],
  skills: ["python", "tensorflow", "opencv", "computer vision", "machine learning", "edge computing"]
});
saveJobDescriptionToFile(customJob, "machine-learning-engineer-computer-vision.txt");

console.log("Job description generation complete.");

// --- New Block: Generate 150 job description files in a folder ---
const folderPath = path.join(__dirname, 'jobDescriptions');
if (!fs.existsSync(folderPath)) {
  fs.mkdirSync(folderPath);
}

const templateKeys = Object.keys(jobTemplates);
for (let i = 1; i <= 150; i++) {
  // Rotate through available templates
  const key = templateKeys[i % templateKeys.length];
  const jobDescription = generateFromTemplate(key);
  const templateInfo = jobTemplates[key];
  const filename = path.join(
    folderPath,
    `${templateInfo.title.replace(/\s+/g, '-').toLowerCase()}-${templateInfo.domain.replace(/\s+/g, '-').toLowerCase()}-${i}.txt`
  );
  saveJobDescriptionToFile(jobDescription, filename);
}

console.log("150 job description files generated in the folder 'jobDescriptions'.");
   