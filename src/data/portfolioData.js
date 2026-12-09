
export const portfolioData = {
  personal: {
    name: "Mithun",
    role: "Full-Stack & DevOps Developer",
    headline: "Building scalable web apps, containerized backends, and intelligent prototypes.",
    subheadline:
      "Computer Science developer focused on MERN stack, Java Spring Boot, Python ML, Dockerized workflows, and clean, high-performance user interfaces.",
    availability: "Available for Internships & Full-Stack Roles",
    location: "Tamil Nadu, India",
    email: "mithun.dev@example.com",
    github: "https://github.com/mithun007mk",
    dockerhub: "https://hub.docker.com/u/mithun2008",
    linkedin: "https://www.linkedin.com/in/mithunn007",
    resumeUrl: "#",
  },

  skills: [
    {
      category: "Frontend",
      items: ["React", "Vite", "JavaScript (ES6+)", "HTML5 / CSS3", "Responsive UI"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "Java", "Spring Boot", "REST APIs", "JDBC"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "MySQL", "Schema & ER Design"],
    },
    {
      category: "DevOps & Tools",
      items: ["Docker", "Docker Compose", "Nginx", "Git & GitHub", "GitHub Actions", "Linux / WSL"],
    },
    {
      category: "AI, Robotics & Core",
      items: ["Python", "Machine Learning", "C++ (OOP)", "ESP32-S3", "PlatformIO"],
    },
  ],

  projects: [
    {
      id: "pulseworks-ai",
      title: "PulseWorks AI",
      category: "Full-Stack",
      tagline: "Full-stack task & workspace platform with Gemini AI executive briefings.",
      description:
        "A modern full-stack JavaScript application featuring role-based access control (RBAC), secure file uploads, live activity logging, and automated AI executive brief generation.",
      problem:
        "Engineering teams spend too much time synthesizing scattered task updates and logs into concise status reports.",
      highlights: [
        "Integrated Gemini AI for one-click executive brief generation with graceful fallback",
        "Implemented Role-Based Access Control (RBAC), activity audit logs, and file uploads",
        "Built with a clean, high-contrast UI and responsive layouts",
      ],
      tech: ["JavaScript", "React", "Node.js", "Express", "Gemini API"],
      github: "https://github.com/mithun007mk/pulseworks-ai",
      demo: "#",
    },
    {
      id: "gymflex",
      title: "GymFlex",
      category: "Full-Stack",
      tagline: "Gym membership and attendance management system using Spring Boot, MySQL, and React.",
      description:
        "End-to-end fitness center management platform handling member registrations, subscription plans, and daily attendance tracking with a Spring Boot REST API and React frontend.",
      problem:
        "Small and mid-sized gyms rely on manual spreadsheets for tracking member renewals and daily check-ins.",
      highlights: [
        "Built RESTful backend services with Java and Spring Boot connected to MySQL",
        "Designed relational schemas for memberships, renewals, and attendance logs",
        "Created an interactive React dashboard for staff to manage members efficiently",
      ],
      tech: ["Java", "Spring Boot", "MySQL", "React"],
      github: "https://github.com/mithun007mk/GymFlex",
      demo: "#",
    },
    {
      id: "amr-fleet-simulator",
      title: "AMR Fleet Simulator",
      category: "AI / ML",
      tagline: "Python-based Autonomous Mobile Robot (AMR) fleet simulation and coordination tool.",
      description:
        "Simulation environment written in Python to model, test, and visualize multi-robot fleet movement, task allocation, and path coordination.",
      problem:
        "Testing multi-robot coordination algorithms directly on physical hardware is costly and slow.",
      highlights: [
        "Modeled autonomous mobile robot agents and fleet-level task dispatching in Python",
        "Simulated real-time movement states and conflict-free routing scenarios",
        "Structured modular simulation logic for rapid prototyping and testing",
      ],
      tech: ["Python", "Simulation", "Algorithms", "Robotics"],
      github: "https://github.com/mithun007mk/amr-fleet-simulator",
      demo: "#",
    },
    {
      id: "twitter-sentiment-analysis",
      title: "Twitter Sentiment Analysis",
      category: "AI / ML",
      tagline: "Machine learning web app classifying tweet sentiments with Python backend and HTML frontend.",
      description:
        "A full-pipeline NLP and machine learning project built with a Python backend and HTML frontend to analyze text polarity and classify tweets into sentiment categories.",
      problem:
        "Extracting actionable public opinion from high-volume social media feeds requires automated text classification.",
      highlights: [
        "Trained a machine learning classification pipeline in Python for text sentiment prediction",
        "Connected the Python ML backend to a clean HTML web interface for live predictions",
        "Handled text preprocessing, feature extraction, and real-time sentiment output",
      ],
      tech: ["Python", "Machine Learning", "NLP", "HTML"],
      github: "https://github.com/mithun007mk/TWITTER-SENTIMENT-ANALYSIS",
      demo: "#",
    },
    {
      id: "smart-crop",
      title: "Smart Crop",
      category: "Full-Stack",
      tagline: "Java-based smart agriculture application for crop management and recommendations.",
      description:
        "Java application designed to assist with data-driven crop planning, agricultural tracking, and structured farm management workflows.",
      problem:
        "Farmers and agricultural planners need accessible software tools to organize crop cycles and make informed planting decisions.",
      highlights: [
        "Developed core application logic and structured data handling in Java",
        "Organized modular classes for crop data, planning workflows, and reporting",
        "Focused on clean, maintainable object-oriented architecture",
      ],
      tech: ["Java", "OOP", "Backend"],
      github: "https://github.com/mithun007mk/-Smart-_Crop",
      demo: "#",
    },
    {
      id: "placement-training",
      title: "Placement Training Portal",
      category: "Full-Stack",
      tagline: "Web-based placement preparation and training resource interface built with HTML.",
      description:
        "Structured web portal designed to organize placement preparation materials, aptitude practice, and coding resources for students.",
      problem:
        "Students preparing for campus placements often juggle scattered study links and unorganized prep material.",
      highlights: [
        "Built a clean, navigable HTML web interface for placement preparation modules",
        "Organized content sections for quick access during technical interview prep",
        "Designed with lightweight static web standards for fast loading",
      ],
      tech: ["HTML5", "CSS3", "Web"],
      github: "https://github.com/mithun007mk/Placement_Training",
      demo: "#",
    },
    {
      id: "e-commerce-cpp",
      title: "E-Commerce System (C++ OOP)",
      category: "Core / OOP",
      tagline: "Object-oriented C++ mini project implementing core e-commerce store workflows.",
      description:
        "Console-based e-commerce application built in C++ demonstrating foundational Object-Oriented Programming principles including encapsulation, inheritance, and polymorphism.",
      problem:
        "Modeling real-world retail operations like product catalogs, shopping carts, and billing cleanly using core OOP concepts.",
      highlights: [
        "Applied core C++ OOP principles (classes, objects, inheritance, encapsulation)",
        "Implemented product listing, cart management, and checkout calculation flows",
        "Structured modular, menu-driven C++ code for clear execution",
      ],
      tech: ["C++", "OOP", "Data Structures"],
      github: "https://github.com/mithun007mk/E-COMMERCE",
      demo: "#",
    },
  ],

  timeline: [
    {
      period: "2026 â€” Present",
      title: "MERN Stack & DevOps Intern",
      org: "Full-Stack Internship",
      description:
        "Building full-stack MongoDB/Express/React/Node applications, containerizing services with multi-stage Dockerfiles, configuring Nginx servers on Ubuntu WSL, and automating builds with GitHub Actions.",
    },
    {
      period: "2026",
      title: "Project Leap â€“ Java & DBMS Program",
      org: "Spring Boot & Relational Systems",
      description:
        "Configured end-to-end Spring Boot, Apache Maven, MySQL 8.0, and GitHub workflows while building full-stack applications like GymFlex.",
    },
    {
      period: "Ongoing",
      title: "B.E. Computer Science & Engineering",
      org: "Anna University",
      description:
        "Core focus on Java Programming, Database Management Systems, Data Structures & Algorithms, Machine Learning, and Embedded IoT Prototyping.",
    },
  ],
};
