// src/data/resumeData.js
export const personalInfo = {
  name: "Tirth K Patel",
  title: "Software Developer",
  email: "tirth1412patel@gmail.com",
  phone: "+1 902-412-9363",
  location: "Halifax, Nova Scotia, Canada",
  linkedin: "https://linkedin.com",
  github: "https://github.com",
  portfolio: "#",
  bio: "Passionate Full Stack Developer & Cloud Engineer with a Master's in Applied Computer Science from Dalhousie University. AWS Certified with hands-on experience building scalable, cloud-native applications across multiple tech stacks.",
};

export const skills = {
  "Programming Languages": ["PHP", "JavaScript", "Python", "Java", "C++", "C#", "Ruby", "HTML", "CSS", "ASP.NET"],
  "Frameworks": ["React.js", "Node.js", "Express.js", "Laravel", "Vue.js", "Django", "Spring", "Material UI", "Livewire"],
  "Databases": ["MySQL", "PostgreSQL", "MongoDB", "DynamoDB", "Oracle", "Neo4J", "AWS RDS", "AWS S3"],
  "Cloud & DevOps": ["AWS", "GCP", "Azure", "Docker", "Heroku", "CI/CD Pipeline", "Jenkins", "Netlify"],
  "Tools": ["Git", "GitHub", "JIRA", "Postman", "Tableau", "Power BI", "Jupyter Notebook", "VS Code"],
  "Concepts": ["Agile/SCRUM", "TDD", "DevOps", "SOLID Principles", "SDLC", "OOP", "Data Structures & Algorithms"],
};

export const experience = [
  {
    id: 1,
    title: "Software Developer Intern",
    company: "Tulip Inc",
    location: "Canada",
    period: "Sep 2022 – Dec 2022",
    type: "Internship",
    tech: ["PHP", "HTML", "CSS", "JavaScript"],
    achievements: [
      "Participated in frontend and backend development of e-commerce webapp (well.ca) using PHP, HTML, CSS, JavaScript.",
      "Participated in daily agile scrum as a key member of the team, fixed roadblocks in code.",
      "Updated design of webpages and email templates for Black Friday Offers, resulting in 15% increase in overall sales.",
      "Assisted Technical Leads in resolving and communicating internal and external customer-related issues.",
    ],
  },
  {
    id: 2,
    title: "Software Engineer Intern",
    company: "Softvan",
    location: "India",
    period: "Feb 2019 – Feb 2020",
    type: "Internship",
    tech: ["Python", "Unit Testing", "Integration Testing"],
    achievements: [
      "Developed and debugged back-end components of the application in an agile environment using Python.",
      "Assisted Senior developer accurately debugging code and fixing bugs before the deadline.",
      "Performed unit testing, integration testing to ensure integrated system functions properly.",
      "Performed sanity testing after bug fixes to validate production stability.",
    ],
  },
];

export const projects = [
  {
    id: 1,
    name: "Serverless Bed & Breakfast",
    emoji: "🏨",
    description: "Multi-cloud serverless application leveraging AWS and GCP for a fully automated hospitality platform with AI-powered feedback analysis.",
    tech: ["AWS", "GCP", "AWS Cognito", "GCP CloudFunction", "Firestore", "BigQuery", "Natural Language API"],
    highlights: [
      "3-Factor Authentication using AWS Cognito + GCP",
      "AI Feedback Analyzer with Natural Language API",
      "7 Data Visualization dashboards via BigQuery",
      "Deployed on Google Cloud Run",
    ],
    color: "#00f5d4",
    github: "#",
    live: "#",
  },
  {
    id: 2,
    name: "Movie Partner",
    emoji: "🎬",
    description: "Full-stack web app using React.JS, Flask, and AWS cloud services to intelligently match users with movie partners based on preferences.",
    tech: ["React.js", "Flask", "AWS VPC", "AWS SNS", "Lambda", "DynamoDB", "AWS Cognito", "IMDB API"],
    highlights: [
      "IMDB API integration with 10.1M+ movie metadata",
      "AWS Cognito authentication & access control",
      "SNS + Lambda notification system",
      "VPC-based secure cloud infrastructure",
    ],
    color: "#7c3aed",
    github: "#",
    live: "#",
  },
  {
    id: 3,
    name: "Take on Rent",
    emoji: "🛒",
    description: "High-performance rental platform with a React/Material UI frontend and Express.js REST API delivering 60% faster performance via JWT auth.",
    tech: ["React.js", "Material UI", "Express.js", "Node.js", "MongoDB", "Mongoose", "JWT"],
    highlights: [
      "60% faster REST API with JWT authentication",
      "Product Catalogue & Cart Management",
      "MongoDB Atlas cluster for secure data",
      "Smooth UX with Material UI components",
    ],
    color: "#f59e0b",
    github: "#",
    live: "#",
  },
  {
    id: 4,
    name: "Cent DB",
    emoji: "🗄️",
    description: "Console-based Centralized Database Management System with custom file format, SQL dump, and ER diagram generation built in Java.",
    tech: ["Java", "Spring", "Maven", "SQL", "ERD Generator"],
    highlights: [
      "Custom database structure & file format",
      "SQL dump feature for export & metadata",
      "ERD generator from metadata files",
      "Console-based with persistence storage",
    ],
    color: "#10b981",
    github: "#",
    live: "#",
  },
  {
    id: 5,
    name: "Service Genie",
    emoji: "⚙️",
    description: "Spring MVC service platform applying SOLID principles, TDD with 70% test coverage, and clean architecture best practices.",
    tech: ["Java", "Spring MVC", "JUnit", "Mockito", "HTML", "CSS", "JavaScript"],
    highlights: [
      "70% test coverage with JUnit & Mockito",
      "SOLID Principles & clean code architecture",
      "Test-Driven Development workflow",
      "Spring MVC full-stack architecture",
    ],
    color: "#ef4444",
    github: "#",
    live: "#",
  },
];

export const education = [
  {
    degree: "Master of Applied Computer Science",
    school: "Dalhousie University",
    location: "Canada",
    period: "Sep 2021 – Dec 2022",
    gpa: "3.84 / 4.30",
  },
  {
    degree: "Bachelor of Computer Engineering",
    school: "Gujarat Technological University",
    location: "India",
    period: "Aug 2016 – Aug 2020",
    gpa: "9.46 / 10",
  },
];

export const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "March 2023",
    badge: "☁️",
    color: "#f59e0b",
  },
];
