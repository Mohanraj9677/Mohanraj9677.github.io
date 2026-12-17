window.PORTFOLIO_DATA = {
  skillCategories: [
    {
      id: "languages",
      label: "Languages",
      items: ["TypeScript", "JavaScript", "Python", "PHP", "SQL", "HTML5", "CSS3"]
    },
    {
      id: "backend",
      label: "Backend & APIs",
      items: [
        "Node.js",
        "NestJS",
        "Django",
        "Laravel",
        "REST APIs",
        "TypeORM",
        "GraphQL",
        "Magento",
        "OpenCart",
        "Core PHP"
      ]
    },
    {
      id: "frontend",
      label: "Frontend & Mobile",
      items: [
        "React (v18)",
        "Redux",
        "Vite",
        "Vue.js (v3.2)",
        "Tailwind CSS",
        "React Native / Expo",
        "jQuery (v3.5)"
      ]
    },
    {
      id: "databases",
      label: "Databases",
      items: ["PostgreSQL (v14)", "MySQL (v8)", "SQL Server", "MongoDB"]
    },
    {
      id: "cloud",
      label: "Cloud & Delivery",
      items: [
        "AWS EC2",
        "AWS RDS",
        "AWS S3",
        "AWS Lambda",
        "Docker",
        "Ubuntu",
        "Nginx",
        "PM2",
        "Git / Git Bash",
        "CI/CD",
        "SonarQube"
      ]
    },
    {
      id: "engineering",
      label: "Engineering Practices",
      items: [
        "Multi-tenancy",
        "RBAC",
        "OTP Authentication",
        "Microsoft Entra ID",
        "API Integration",
        "Database Migrations",
        "Debugging",
        "UAT & Release Support",
        "VAPT Readiness"
      ]
    }
  ],

  experience: [
    {
      role: "Senior Software Developer",
      company: "Cloudvalley Technologies LLP",
      period: "Aug 2022 – Present",
      current: true,
      summary:
        "Leading full stack engineering and enterprise delivery across automotive service operations, multi-tenant textile ERP, healthcare, and enterprise ticketing platforms.",
      highlights: [
        "Develop enterprise applications across automotive service operations, textile ERP, healthcare, and ticketing, translating domain requirements into APIs, data models, and application workflows.",
        "Design and implement backend modules, frontend features, role-based access control (RBAC), authentication flows, and third-party system integrations.",
        "Contribute to database schema design, migration planning, technical task breakdown, and development coordination across project teams.",
        "Support QA, UAT, and production readiness by investigating integration defects, environment configuration, deployment issues, and security requirements."
      ],
      tags: ["Node.js", "NestJS", "React", "TypeORM", "PostgreSQL", "AWS"]
    },
    {
      role: "Web Application Developer",
      company: "Tamilzorous Info Tech",
      period: "Dec 2020 – Jul 2022",
      current: false,
      summary:
        "Built and maintained full stack web applications and RESTful services across business management, streaming, and industry workflows.",
      highlights: [
        "Developed full stack web applications using Python/Django, React.js, PHP/Laravel, PostgreSQL, and MySQL.",
        "Implemented RESTful APIs, role-based workflows, and database-backed operational dashboards."
      ],
      tags: ["Django", "React.js", "Laravel", "PostgreSQL", "MySQL"]
    },
    {
      role: "Magento Developer",
      company: "Success Resources India",
      period: "Oct 2019 – Nov 2020",
      current: false,
      summary:
        "Developed and customized e-commerce storefronts, modules, and backend integrations on Magento and PHP.",
      highlights: [
        "Built and maintained e-commerce features, product catalogs, and customer/order workflows on Magento.",
        "Optimized PHP backend modules and MySQL queries for reliable store performance."
      ],
      tags: ["Magento", "PHP", "MySQL", "HTML5", "CSS3"]
    },
    {
      role: "PHP Web Developer",
      company: "Rasi Info Tech",
      period: "Nov 2017 – Sep 2019",
      current: false,
      summary:
        "Designed and developed responsive web applications, e-commerce portals, and business management tools.",
      highlights: [
        "Built custom web applications and management portals using Core PHP, Laravel, OpenCart, jQuery, and MySQL.",
        "Handled frontend UI implementation, backend business logic, and relational database design."
      ],
      tags: ["Core PHP", "Laravel", "OpenCart", "jQuery", "MySQL"]
    }
  ],

  projects: [
    {
      id: "paddock-one",
      title: "Paddock One / Job Tracker",
      subtitle: "Automotive Workshop Operations",
      category: "enterprise",
      categoryLabel: "Enterprise",
      featured: true,
      role: "Senior Software Developer",
      stack: ["Enterprise Web & Tablet", "REST APIs", "Authentication", "BFF Integration", "RBAC"],
      shortDescription:
        "Enterprise web and tablet platform powering automotive workshop job-cards, dealership integrations, and role-based workflows.",
      highlights: [
        "Contributed to job-card and dealership integrations, workshop workflow requirements, role-based access, and environment-specific configuration.",
        "Coordinated Dev/UAT validation, investigated API and authentication issues, and supported VAPT and production readiness activities."
      ]
    },
    {
      id: "smart-ticketing",
      title: "Smart Ticketing",
      subtitle: "Enterprise Support Management",
      category: "enterprise",
      categoryLabel: "Enterprise",
      featured: true,
      role: "Senior Software Developer",
      stack: ["Workflow Ticketing", "SLA & Escalation", "API Integration", "Knowledge Base", "QA & Release"],
      shortDescription:
        "Workflow-driven enterprise support platform featuring SLA tracking, escalation pipelines, knowledge base, and administrative reporting.",
      highlights: [
        "Contributed to ticketing workflows, SLA and escalation features, knowledge base, reporting, and administrative capabilities.",
        "Supported defect triage, environment validation, and release coordination for enterprise deployments."
      ]
    },
    {
      id: "nool360",
      title: "Nool360 / Textile SaaS ERP",
      subtitle: "Textile Manufacturing Multi-Tenant ERP",
      category: "enterprise",
      categoryLabel: "Enterprise",
      featured: true,
      role: "Senior Software Developer",
      stack: ["NestJS", "React", "TypeORM", "PostgreSQL", "Multi-Tenant SaaS"],
      shortDescription:
        "Multi-tenant SaaS ERP managing end-to-end textile manufacturing operations from yarn/warp inward and weaving jobs to settlement.",
      highlights: [
        "Implemented textile process workflows covering yarn and warp delivery/inward, weaving jobs, stock movements, payments, and settlement.",
        "Worked on schema-based tenancy, role-specific APIs, process tracking, inventory validation, and operational dashboards."
      ]
    },
    {
      id: "telthcare",
      title: "TelthCare",
      subtitle: "Healthcare Platform",
      category: "enterprise",
      categoryLabel: "Enterprise",
      featured: true,
      role: "Senior Software Developer",
      stack: ["Healthcare Platform", "Scheduling", "Provider Workflows", "RBAC", "Payments & Reporting"],
      shortDescription:
        "Healthcare web platform supporting appointment scheduling, provider workflows, role-based access, payments, and clinical reporting.",
      highlights: [
        "Contributed to Phase 2 requirements and technical planning for appointments, provider schedules, role-based workflows, payment, and reporting modules."
      ]
    },
    {
      id: "textile-management",
      title: "Textile Management",
      subtitle: "Production & Supply Chain System",
      category: "fullstack",
      categoryLabel: "Full Stack",
      featured: false,
      role: "Front & Back End Developer",
      stack: ["Django (Python)", "React.js", "PostgreSQL"],
      shortDescription:
        "End-to-end textile production platform covering material procurement, inventory control, scheduling, quality control, and vendor workflows.",
      highlights: [
        "Managed textile production workflows covering material procurement, inventory control, and production scheduling.",
        "Implemented quality control tracking, supplier/vendor coordination, and data analysis to improve workflows and reduce costs."
      ]
    },
    {
      id: "msme",
      title: "MSME Management Platform",
      subtitle: "Small & Medium Enterprise Operations",
      category: "fullstack",
      categoryLabel: "Full Stack",
      featured: false,
      role: "Front & Back End Developer",
      stack: ["Django (Python)", "React.js", "PostgreSQL"],
      shortDescription:
        "Business operations application supporting strategic planning, operational efficiency, financial workflows, and compliance tracking for MSMEs.",
      highlights: [
        "Built full stack modules for operational tracking, financial management, and regulatory compliance workflows.",
        "Delivered responsive React interfaces backed by Django REST services and PostgreSQL."
      ]
    },
    {
      id: "broadcasting",
      title: "Broadcasting Platform",
      subtitle: "Live & On-Demand Streaming",
      category: "fullstack",
      categoryLabel: "Full Stack",
      featured: false,
      role: "Front & Back End Developer",
      stack: ["Django (Python)", "React.js", "PostgreSQL", "Real-Time Streaming"],
      shortDescription:
        "Live and on-demand broadcasting platform with real-time playback, wallet management, and multi-tier admin portals.",
      highlights: [
        "Developed and optimized live and on-demand content delivery with real-time data streaming across devices.",
        "Implemented customer management, wallet management, admin management, and super admin management features."
      ]
    },
    {
      id: "homezy",
      title: "Homezy",
      subtitle: "Digital Family Household App",
      category: "backend",
      categoryLabel: "Backend & IoT",
      featured: false,
      role: "Back End Developer",
      stack: ["Django (Python)", "PostgreSQL", "REST APIs"],
      shortDescription:
        "Backend services for a digital family application managing household documents, inventory, expenses, schedules, and shared to-dos.",
      highlights: [
        "Architected secure backend storage and APIs for vital family documents, receipts, inventory, and expense tracking.",
        "Built scheduling, activity tracking, and customizable household list endpoints."
      ]
    },
    {
      id: "home-automation",
      title: "Home Automation",
      subtitle: "IoT Device Control & Monitoring",
      category: "backend",
      categoryLabel: "Backend & IoT",
      featured: false,
      role: "Full Stack Developer",
      stack: ["Laravel (PHP)", "Arduino", "RESTful APIs", "MySQL", "HTML / CSS"],
      shortDescription:
        "IoT home automation system connecting Arduino hardware with RESTful APIs for remote lighting, appliance, and security control.",
      highlights: [
        "Designed communication protocols between Arduino devices and Laravel RESTful APIs for remote control and automated responses.",
        "Integrated real-time sensor monitoring, secure access controls, and a web management interface."
      ]
    },
    {
      id: "digital-factory",
      title: "Digital Factory",
      subtitle: "Industrial Workforce & Hierarchy ERP",
      category: "backend",
      categoryLabel: "Backend & IoT",
      featured: false,
      role: "Back End Developer",
      stack: ["Laravel (PHP)", "Django (Python)", "PostgreSQL"],
      shortDescription:
        "Manufacturing workflow platform with multi-role and module-wise access spanning top-to-bottom industrial hierarchy.",
      highlights: [
        "Built backend modules for production and manufacturing units of varying scales to streamline operations and reduce manual effort.",
        "Implemented granular multi-role access and module-level permissions across organizational hierarchies."
      ]
    },
    {
      id: "jewellery-management",
      title: "Jewellery Management",
      subtitle: "Retail Billing & Inventory Suite",
      category: "fullstack",
      categoryLabel: "Full Stack",
      featured: false,
      role: "Full Stack Developer",
      stack: ["Laravel (PHP)", "HTML", "CSS", "MySQL"],
      shortDescription:
        "Comprehensive retail suite with image-enabled customer and employee records, billing plans, inventory, accounts, and reporting.",
      highlights: [
        "Developed image-enabled customer and employee record management alongside flexible billing plans.",
        "Integrated inventory tracking, accounts, and operational reporting modules."
      ]
    },
    {
      id: "speed24-agency",
      title: "Speed24 Agency",
      subtitle: "E-Commerce Storefront & Admin",
      category: "fullstack",
      categoryLabel: "Full Stack",
      featured: false,
      role: "Front & Back End Developer",
      stack: ["PHP (OpenCart)", "HTML", "CSS", "jQuery", "MySQL"],
      shortDescription:
        "E-commerce web platform providing streamlined product catalog, customer, and sales management.",
      highlights: [
        "Built and customized product management, customer management, and sales workflows using OpenCart, PHP, jQuery, and MySQL."
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Engineering (B.E.) — Computer Science & Engineering",
      institution: "Jayalakshmi Institute of Technology",
      period: "2012 – 2016",
      score: "73%",
      primary: true
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Sengunthar Mahajana Higher Secondary School",
      period: "2010 – 2012",
      score: "70%",
      primary: false
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Sengunthar Mahajana Higher Secondary School",
      period: "2009 – 2010",
      score: "81%",
      primary: false
    }
  ]
};
