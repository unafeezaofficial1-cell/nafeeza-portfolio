/**
 * PORTFOLIO DATA CONFIGURATION — NAFEEZA U
 * 
 * Centralized, single-source-of-truth configuration for Nafeeza U.
 * All UI components dynamically read from this file.
 */

export const portfolioData = {
  // 1. Personal & Identity Configuration
  personal: {
    name: "NAFEEZA U",
    firstName: "Nafeeza",
    lastName: "U",
    role: "Data Analyst",
    title: "MCA Graduate // Data Analytics & Reporting",
    nationality: "Indian",
    location: "India",
    coordinates: "13.0827° N, 80.2707° E",
    visaStatus: "Currently in India",
    email: "alnafeeza7@gmail.com",
    phone: "+91 9940419978",
    availability: "Open to international opportunities",
    statusBadge: "OPEN TO INTERNATIONAL OPPORTUNITIES",
    tagline: "MCA graduate with experience in data analysis and enterprise reporting, open to international technical opportunities.",
    shortBio: "MCA graduate with transferable skills in SQL, Python, Tableau, AxiomSL ControllerView, data analysis, and enterprise reporting.",
    portrait: "/images/profile.jpg",
    github: "",
    linkedin: "",
  },

  // 2. Personal portfolio card
  idCard: {
    cardId: "DATA ANALYST",
    edition: "PORTFOLIO PROFILE",
    portrait: "/images/profile.jpg",
  },

  // 3. Navigation Links
  navigation: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "certificates", label: "Certificates" },
    { id: "interests", label: "Interests" },
    { id: "contact", label: "Contact" },
  ],

  // 4. About Section
  about: {
    eyebrow: "ABOUT",
    heading: "MCA Graduate | Aspiring Data & Business Intelligence Professional",
    introduction: "Data analysis, business intelligence, reporting, and technology-driven roles.",
    biography: "I am an MCA graduate with experience in data analysis, enterprise reporting, and banking regulatory processes. I use SQL, Python, Tableau, and AxiomSL ControllerView to turn data into clear insights and reliable reports. I am interested in international opportunities across analytics, business intelligence, reporting, and related technical roles.",
    coreSkills: ["SQL", "Python", "Tableau", "AxiomSL ControllerView"],
    highlights: [
      "MCA Graduate",
      "Data Analysis & Reporting",
      "SQL & Python",
      "Tableau & Data Visualization",
      "Enterprise Reporting Experience",
      "Open to International Opportunities"
    ]
  },

  // 5. Featured Projects (3D Rotating Horizontal Gallery)
  projects: [
    {
      id: "phishguard-ai",
      number: "01",
      title: "Spam Detection Using Machine Learning",
      subtitle: "Phishing Detection & Security Analytics",
      category: "Full-Stack Demo",
      detailCategory: "Full-Stack Security Analytics Demo",
      type: "Full-Stack Demo",
      year: "",
      role: "Full-Stack Security Analytics Demo",
      featured: true,
      cardBadge: "FULL-STACK DEMO",
      cardActionLabel: "View Project",
      imageFit: "contain",
      tagline: "A full-stack security analytics demo for checking suspicious messages and URLs, reviewing scan history, and understanding potential threats.",
      description: "A full-stack security analytics demo for checking suspicious messages and URLs, reviewing scan history, and understanding potential threats.",
      overview: "An interactive security analytics application for assessing suspicious messages and URLs, explaining potential risks, and reviewing scan history.",
      technologies: ["React", "JavaScript", "Vite", "Tailwind CSS", "Framer Motion", "Recharts", "Python", "FastAPI", "Pydantic", "SQLAlchemy", "SQLite", "pytest"],
      image: "/images/projects/phishguard/phishguard-analytics.png",
      evidenceImages: [
        "/images/projects/phishguard/phishguard-analytics.png",
        "/images/projects/phishguard/phishguard-home.png",
        "/images/projects/phishguard/phishguard-message-scan.png",
        "/images/projects/phishguard/phishguard-url-analysis.png",
        "/images/projects/phishguard/phishguard-scan-results.png",
        "/images/projects/phishguard/phishguard-scan-history.png"
      ],
      liveUrl: "",
      githubUrl: "",
      caseStudy: {
        challenge: "PhishGuard AI helps users assess potentially harmful messages and links. It explains each result with a risk score, detected indicators, and recommended actions.",
        solution: "Built a responsive dashboard backed by a FastAPI service and local SQLite database. The application uses explainable, rule-based heuristics to analyze messages and URL structure, then presents results and scan history.",
        safetyNote: "Submitted URL strings are analyzed without visiting them. The demo does not perform live threat-intelligence checks.",
        featureBlocks: [
          {
            title: "Message Analysis",
            description: "Identifies suspicious urgency, credential requests, impersonation, and financial lures."
          },
          {
            title: "URL Inspection",
            description: "Evaluates suspicious URL structures, domains, and credential-related patterns without visiting submitted URLs."
          },
          {
            title: "Risk Assessment",
            description: "Displays risk scores, confidence estimates, detected indicators, and recommended actions."
          },
          {
            title: "Scan History",
            description: "Stores previous scan results with search, filtering, and CSV export."
          },
          {
            title: "Security Analytics",
            description: "Provides dashboard summaries and visual insights into scan activity."
          }
        ]
      }
    },
    {
      id: "garmentiq",
      number: "02",
      title: "GarmentIQ",
      subtitle: "Garment Retail Analytics & Automation",
      category: "Full-Stack Demo",
      type: "Full-Stack Demo",
      year: "",
      role: "Full-Stack Portfolio Demo",
      featured: true,
      cardBadge: "FULL-STACK DEMO",
      cardActionLabel: "View Project",
      imageFit: "contain",
      tagline: "A full-stack portfolio demo for managing garment inventory, orders, sales analytics, and business reports in one place.",
      description: "A full-stack portfolio demo for managing garment inventory, orders, sales analytics, and business reports in one place.",
      technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Python", "FastAPI", "SQLAlchemy", "SQLite", "Pandas", "openpyxl"],
      image: "/images/projects/garmentiq/garmentiq-dashboard.png",
      evidenceImages: [
        "/images/projects/garmentiq/garmentiq-dashboard.png",
        "/images/projects/garmentiq/garmentiq-sales-analytics.png",
        "/images/projects/garmentiq/garmentiq-reports.png",
        "/images/projects/garmentiq/garmentiq-insights.png",
        "/images/projects/garmentiq/garmentiq-assistant.png",
        "/images/projects/garmentiq/garmentiq-settings.png"
      ],
      liveUrl: "",
      githubUrl: "",
      metrics: "Inventory tracking • Order management • Sales analytics • Excel and CSV reports",
      caseStudy: {
        challenge: "GarmentIQ demonstrates how garment-retail teams can bring product, stock, and order data together to support day-to-day operations and reporting.",
        solution: "Built a responsive dashboard backed by a FastAPI service and shared database, with validated inventory and order workflows, rule-based insights, and downloadable reports.",
        deliverables: [
          "Inventory tracking and stock adjustments",
          "Order management and sales analytics",
          "Dashboard KPIs and low-stock insights",
          "Excel and CSV reporting"
        ]
      }
    }
  ],

  // 7. Skills Section (Strictly from resume)
  skillsData: {
    eyebrow: "05 // CORE CAPABILITIES",
    heading: "Technical competencies across data analysis, reporting & modern tools.",
    categories: [
      {
        id: "business-analysis",
        name: "Business Analysis",
        description: "Core data cleaning, transformation, and structured modeling in enterprise workflows.",
        skills: [
          { name: "Advanced Excel", level: "Advanced", note: "Pivot Tables, complex formulas, and analytical modeling." },
          { name: "Pivot Tables", level: "Advanced", note: "Multi-dimensional summaries, aggregations, and grouped metrics." },
          { name: "VLOOKUP & Formulas", level: "Advanced", note: "Cross-sheet data lookups, index-match, and structured auditing." },
          { name: "Data Cleaning", level: "Advanced", note: "Handling nulls, anomaly detection, standardizing schema formats." },
          { name: "Data Transformation", level: "Advanced", note: "ETL restructuring, data normalization, and preparation." },
          { name: "Microsoft Office", level: "Proficient", note: "Documentation, presentation, and collaborative reporting." },
        ]
      },
      {
        id: "programming",
        name: "Programming",
        description: "Scripting, querying databases, and crafting responsive web interfaces.",
        skills: [
          { name: "SQL", level: "Core", note: "Data extraction, query optimization, view creation, and dataset management." },
          { name: "Python", level: "Core", note: "Data analysis, machine learning classification, and scripting." },
          { name: "HTML", level: "Proficient", note: "Clean semantic markup and structured document layouts." },
          { name: "CSS", level: "Proficient", note: "Modern layout styling, flexbox, grid, and responsive styling." },
          { name: "JavaScript", level: "Proficient", note: "Interactive client behaviors and dynamic DOM manipulations." },
        ]
      },
      {
        id: "data-bi",
        name: "Data & Business Intelligence",
        description: "Transforming datasets into intuitive, interactive visual dashboards.",
        skills: [
          { name: "Power BI", level: "Core", note: "Interactive dashboards, business reporting, and KPI visualizations." },
          { name: "Tableau", level: "Core", note: "Visual analytics, calculated fields, and executive dashboards." },
        ]
      },
      {
        id: "tools-platforms",
        name: "Tools & Platforms",
        description: "Enterprise regulatory suites, cloud infrastructure, and version control.",
        skills: [
          { name: "AxiomSL ControllerView", level: "Specialist", note: "USLRR application workflows and regulatory report pipelines." },
          { name: "Azure DevOps", level: "Proficient", note: "Source code management, work-item tracking, CI/CD pipelines." },
          { name: "Git", level: "Proficient", note: "Distributed version control, branching, commits, and GitHub." },
          { name: "AWS (EC2 & RDS)", level: "Certified", note: "Instance management on EC2 and relational database connectivity via RDS." },
          { name: "Shell Scripting", level: "Proficient", note: "Automation scripts, file handling, and terminal batch operations." },
        ]
      }
    ]
  },

  // 8. Professional Experience
  experience: [
    {
      id: "exp-tcs",
      period: "September 2024 – October 2026",
      role: "Data Analyst",
      company: "Tata Consultancy Services (TCS)",
      location: "Chennai, India",
      type: "Full-Time",
      description: "Developing end-to-end regulatory reports and workflows in the USLRR application within the banking domain.",
      highlights: [
        "Developed end-to-end regulatory reports and workflows in the USLRR application using AxiomSL ControllerView.",
        "Worked with Azure DevOps for source code management, work item tracking, CI/CD pipelines, and release management.",
        "Used SQL for data extraction, query optimization, view creation, and dataset management to support regulatory reporting.",
        "Utilized AWS EC2 for launching and managing instances and AWS RDS for database management and connectivity."
      ],
      technologies: ["AxiomSL ControllerView", "SQL", "Azure DevOps", "AWS EC2", "AWS RDS", "Python", "Tableau"]
    }
  ],

  // 9. Education
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Centre for Distance Education, Anna University - India",
      period: "2024 — 2026",
      score: "CGPA: 8.5",
      status: "Graduated"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Dwaraka Doss Goverdhan Doss Vaishnav College - India",
      period: "2021 — 2024",
      score: "CGPA: 9.5",
      status: "Graduated with Distinction"
    }
  ],

  // 10. Certifications
  certificates: [
    {
      title: "AWS Certificate",
      issuer: "",
      category: "Cloud Infrastructure",
      year: "",
      file: "/images/certifications/originals/aws-certificate.pdf",
      originalImage: "",
      preview: "/images/certifications/previews/aws-cloud.svg",
      artwork: "cloud"
    },
    {
      title: "Python Certificate",
      issuer: "",
      category: "Programming & Data Processing",
      year: "",
      file: "/images/certifications/originals/python-certificate.pdf",
      originalImage: "",
      preview: "/images/certifications/previews/python-code.svg",
      artwork: "python"
    },
    {
      title: "Full Stack Certificate",
      issuer: "",
      category: "Web Development",
      year: "",
      file: "/images/certifications/originals/full-stack-certificate.pdf",
      originalImage: "",
      preview: "/images/certifications/previews/fullstack-web.svg",
      artwork: "web"
    },
    {
      title: "GitHub Copilot Certification",
      issuer: "Microsoft",
      category: "AI-Assisted Development",
      year: "",
      file: "/images/certifications/originals/github-copilot-certificate.pdf",
      originalImage: "",
      preview: "/images/certifications/previews/github-copilot-ai.svg",
      artwork: "copilot"
    },
    {
      title: "Appreciation Certificate (TCS AI Idea Igniter)",
      issuer: "",
      category: "Professional Recognition",
      year: "",
      file: "/images/certifications/originals/appreciation-certificate.pdf",
      originalImage: "",
      preview: "/images/certifications/previews/appreciation-recognition.svg",
      artwork: "recognition"
    },
    {
      title: "Appreciation Certificate (TCS AI Spark)",
      issuer: "",
      category: "Professional Recognition",
      year: "",
      file: "/images/certifications/originals/appreciation-certificate-additional.pdf",
      originalImage: "",
      preview: "/images/certifications/previews/appreciation-recognition-2.svg",
      artwork: "recognition"
    },
    {
      title: "Special Initiative Award",
      issuer: "",
      category: "Initiative & Achievement",
      year: "",
      file: "/images/certifications/originals/special-initiative-award.pdf",
      originalImage: "",
      preview: "/images/certifications/previews/initiative-award.svg",
      artwork: "award"
    },
    {
      title: "Special Initiative Award (Inspiring Role Model)",
      issuer: "",
      category: "Initiative & Achievement",
      year: "",
      file: "/images/certifications/originals/special-initiative-award-additional.pdf",
      originalImage: "",
      preview: "/images/certifications/previews/initiative-award-2.svg",
      artwork: "award"
    }
  ],

  // 11. Awards and Appreciation
  awards: [
    {
      title: "Special Initiative Award ×2",
      organization: "Tata Consultancy Services",
      description: "Awarded by Tata Consultancy Services in recognition of outstanding contribution to the organization."
    },
    {
      title: "TCS AI Hackathon — AI Idea Igniter",
      organization: "Tata Consultancy Services",
      description: "Recognized among the top entries for innovative thinking and successful idea submission."
    },
    {
      title: "TCS AI Hackathon — AI Spark",
      organization: "Tata Consultancy Services",
      description: "Awarded for enthusiastic participation in the TCS AI Hackathon."
    }
  ],

  // 12. Core Interests (Exactly 3)
  interests: [
    {
      id: "interest-webdev",
      archetype: "webdev",
      title: "Web Development",
      shortLabel: "Web Dev",
      role: "EXPLORING",
      description: "Interested in building responsive interfaces, modern web experiences, and interactive applications.",
      quote: "Interested in building responsive interfaces, modern web experiences, and interactive applications.",
      funFact: "",
      interactionHint: "Click or hover to inspect web interface components",
      characterDetails: {
        activity: "Working with a browser window, responsive layout grids, and interactive DOM elements",
        clothingColor: "#1E3A8A",
        accentColor: "#38BDF8",
      }
    },
    {
      id: "interest-automation",
      archetype: "automation",
      title: "AI Automation",
      shortLabel: "AI & Workflows",
      role: "EXPLORING",
      description: "Interested in exploring AI-powered solutions, intelligent workflows, and practical automation.",
      quote: "Interested in exploring AI-powered solutions, intelligent workflows, and practical automation.",
      funFact: "",
      interactionHint: "Click or hover to trigger automated workflow nodes",
      characterDetails: {
        activity: "Connecting intelligent automation nodes, CI/CD pipelines, and AI copilot agents",
        clothingColor: "#0F172A",
        accentColor: "#10B981",
      }
    },
    {
      id: "interest-analytics",
      archetype: "analytics",
      title: "Data Visualization & Analytics",
      shortLabel: "Data Insights",
      role: "EXPLORING",
      description: "Interested in transforming data into meaningful insights through analytical techniques and interactive visualizations.",
      quote: "Interested in transforming data into meaningful insights through analytical techniques and interactive visualizations.",
      funFact: "",
      interactionHint: "Click or hover to view data telemetry",
      characterDetails: {
        activity: "Exploring multi-dimensional charts, Tableau dashboards, and SQL data queries",
        clothingColor: "#334155",
        accentColor: "#F59E0B",
      }
    }
  ],

  // 13. Languages
  languages: ["English", "Tamil", "Hindi", "Urdu"],

  // 14. Declaration
  declaration: "I hereby declare that the above information is true and correct to the best of my knowledge and belief.",

  // 15. Contact & Final Hanging Badge Details
  contact: {
    badgeLabelTopLeft: "CONTACT",
    badgeLabelTopRight: "SAY HELLO",
    name: "NAFEEZA U",
    role: "DATA ANALYST",
    email: "alnafeeza7@gmail.com",
    phone: "+91 9940419978",
    location: "India",
    availabilityNotice: "Open to international opportunities",
    portfolioUrl: "https://nafeeza-portfolio.vercel.app", // Clearly documented portfolio URL for the QR code
    resumeUrl: "/resume/Nafeeza_Kuwait_CV.pdf",
    closingHeadline: "Let's Build Something Beautiful.",
    closingDescription: "I'm always open to meaningful collaborations, ambitious ideas, and creative partnerships.",
    closingMicroLabel: "LET'S CREATE SOMETHING PEOPLE REMEMBER.",
    socials: [
      { name: "LinkedIn", url: "", handle: "Nafeeza U" },
      { name: "GitHub", url: "", handle: "Nafeeza U" },
    ]
  },

  // 16. Footer Information
  footer: {
    curatedBy: "Portfolio of Nafeeza U — Data Analyst.",
    colophon: "Crafted with React, Vite, Tailwind CSS & Framer Motion. Editorial typography in Instrument Serif & Plus Jakarta Sans.",
    copyrightYear: 2026,
    statusText: "MCA graduate • Open to international technical opportunities",
  }
};
