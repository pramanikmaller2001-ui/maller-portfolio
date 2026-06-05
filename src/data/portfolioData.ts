import type {
    PersonalInfo,
    Metric,
    SkillCategory,
    Project,
    Experience,
  } from "../types";
  
  export const personalInfo: PersonalInfo = {
    name: "Maller Pramanik",
  
    title: "Software Engineer | React • TypeScript • Java • WebRTC",
  
    subtitle:
      "Specializing in Real-Time Systems & Enterprise Applications",
  
    email: "pramanikmaller2001@gmail.com",
  
    phone: "+91 9088582608",
  
    location: "Howrah, West Bengal, India",
  
    github:
      "https://github.com/pramanikmaller2001-ui",
  
    linkedin:
      "https://www.linkedin.com/in/mallar-pramanik-0306a7221",
  
    heroDescription:
    "Building real-time systems, enterprise applications and modern web experiences using React, TypeScript, Java, Spring Boot and WebRTC."
  };
  export const metrics: Metric[] = [
    {
      value: "2+",
      label: "Years Experience",
    },
  
    {
      value: "500+",
      label: "Enterprise Users",
    },
  
    {
      value: "100K+",
      label: "Records Managed",
    },
  
    {
      value: "10K+",
      label: "Events Processed",
    },
  ];
  export const skillCategories: SkillCategory[] = [
    {
      title: "Frontend",
      skills: [
        "React",
        "TypeScript",
        "JavaScript",
        "Redux Toolkit",
        "D3.js",
        "HTML5",
        "CSS3",
      ],
    },
  
    {
      title: "Backend",
      skills: [
        "Java",
        "Spring Boot",
        "REST APIs",
        "Microservices",
      ],
    },
  
    {
      title: "Real-Time Systems",
      skills: [
        "WebRTC",
        "Video Streaming",
        "Data Channels",
        "Analytics",
      ],
    },
  
    {
      title: "Database",
      skills: [
        "MongoDB",
        "MySQL",
        "Redis",
      ],
    },
  
    {
      title: "DevOps",
      skills: [
        "Docker",
        "Jenkins",
        "Git",
        "CI/CD",
      ],
    },
  
    {
      title: "Security",
      skills: [
        "LDAP",
        "SSO",
        "JWT",
        "RBAC",
      ],
    },
    {
        title: "AI & Modern Development",
      
        skills: [
          "AI-Assisted Development",
          "Prompt Engineering",
          "Rapid Prototyping",
          "Human-AI Collaboration"
        ]
      },
  ];
  export const projects: Project[] = [
    {
      title:
        "Real-Time Video Analytics Platform",
  
      category: "Professional",
  
      description:
        "Enterprise surveillance platform featuring live and archive video monitoring, detection overlays, and intelligent timeline navigation.",
  
      technologies: [
        "React",
        "TypeScript",
        "WebRTC",
        "D3.js",
      ],
  
      impact:
        "Reduced incident review time through advanced timeline analytics and event markers.",
  
      featured: true,
    },
  
    {
      title:
        "Traffic Monitoring Dashboard",
  
      category: "Professional",
  
      description:
        "Real-time traffic event monitoring system with vehicle tracking, alerts and city-wide surveillance visibility.",
  
      technologies: [
        "React",
        "Redux Toolkit",
        "Google Maps",
      ],
  
      impact:
        "Handled 10,000+ events per session without performance degradation.",
  
      featured: true,
    },
  
    {
      title:
        "Enterprise Authentication Platform",
  
      category: "Professional",
  
      description:
        "LDAP and SSO integration platform for enterprise-wide authentication and security management.",
  
      technologies: [
        "Java",
        "Spring Boot",
        "LDAP",
        "SSO",
      ],
  
      impact:
        "Improved access experience for 500+ organizational users.",
  
      featured: true,
    },
  
    {
      title:
        "Data Quality Management Platform",
  
      category: "Professional",
  
      description:
        "Large-scale operational data validation and correction platform with reusable enterprise UI components.",
  
      technologies: [
        "React",
        "MongoDB",
        "MySQL",
      ],
  
      impact:
        "Supported datasets exceeding 100,000 records.",
  
      featured: true,
    },
  
    {
      title:
        "AI-Assisted Portfolio Website",
  
      category: "Personal",
  
      description:
        "Personal portfolio platform built with React, TypeScript and Tailwind CSS while leveraging AI-assisted development workflows to accelerate design, implementation and iteration.",
  
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "AI-Assisted Development",
      ],
  
      impact:
        "Demonstrates adoption of modern AI-enhanced engineering workflows.",
  
      featured: false,
    },
  ];

  export const experiences: Experience[] = [
    {
      title: "Software Engineer",
      company: "Videonetics Technology Pvt. Ltd.",
      period: "Jul 2023 - May 2026",
  
      highlights: [
        "Built real-time video analytics platforms using React, TypeScript and WebRTC.",
        "Developed enterprise-grade Spring Boot microservices and REST APIs.",
        "Implemented LDAP and SSO authentication systems for enterprise customers.",
        "Designed operational dashboards for surveillance and traffic monitoring.",
        "Worked on large-scale data management systems handling 100K+ records.",
        "Contributed to vehicle tracking and city-wide traffic analytics solutions."
      ]
    }
  ];