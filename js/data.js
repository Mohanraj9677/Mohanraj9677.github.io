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
        "Drupal",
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
        "jQuery (v3.5)",
        "AJAX"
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
      role: "Development Team Lead",
      company: "Tamilzorous Private Limited",
      period: "Oct 2024 – Present",
      current: true,
      summary:
        "Leading technical planning, architecture, and hands-on full stack delivery for enterprise applications and multi-tenant SaaS platforms.",
      highlights: [
        "Lead technical planning, task breakdown, and development coordination for enterprise applications and multi-tenant SaaS platforms.",
        "Design APIs, data models, authentication, and integrations; contribute hands-on to full stack implementation and defect resolution.",
        "Coordinate QA/UAT, release readiness, environment configuration, and security remediation with cross-functional teams."
      ],
      tags: ["Node.js", "NestJS", "React", "TypeORM", "PostgreSQL", "AWS", "Multi-Tenancy"]
    },
    {
      role: "Senior Software Developer",
      company: "Cloudvalley Technologies LLP",
      period: "Aug 2022 – Aug 2024",
      current: false,
      summary:
        "Delivered full stack web applications, backend APIs, database designs, and core business workflows across enterprise engagements.",
      highlights: [
        "Contributed to full stack web applications, backend APIs, database design, and business workflow implementation.",
        "Supported application debugging, feature delivery, and cross-functional development."
      ],
      tags: ["Node.js", "NestJS", "React", "Django", "PostgreSQL", "REST APIs"]
    },
    {
      role: "Magento / Web Developer",
      company: "Success Resources India",
      period: "Oct 2019 – Aug 2022",
      current: false,
      summary:
        "Engineered Magento websites, custom modules, multi-site storefronts, and scalable PHP applications.",
      highlights: [
        "Built Magento websites, custom modules, and multi-site storefronts; optimized checkout and user experience.",
        "Developed scalable PHP applications and collaborated with backend engineers to improve information architecture."
      ],
      tags: ["Magento", "PHP", "MySQL", "Multi-Site", "Checkout Optimization"]
    },
    {
      role: "Web Developer",
      company: "Rasi Infotech",
      period: "Feb 2018 – Sep 2019",
      current: false,
      summary:
        "Built custom web applications, Laravel/Drupal modules, and responsive frontend interfaces backed by relational and NoSQL databases.",
      highlights: [
        "Built web applications and custom Laravel/Drupal modules using PHP, MySQL, MongoDB, JavaScript, AJAX, and jQuery.",
        "Designed relational database tables and implemented responsive interfaces using HTML, CSS, and Git-based workflows."
      ],
      tags: ["Laravel", "Drupal", "PHP", "MySQL", "MongoDB", "JavaScript", "AJAX", "jQuery"]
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
  ],

  services: [
    {
      icon: "</>",
      title: "Team Leadership & Planning",
      description:
        "Technical planning, task breakdown, sprint coordination, and hands-on guidance across cross-functional engineering teams."
    },
    {
      icon: "API",
      title: "Backend & Multi-Tenant SaaS",
      description:
        "Designing scalable REST & GraphQL APIs, schema-isolated multi-tenancy, and domain workflows in NestJS, Django, and Laravel."
    },
    {
      icon: "UI",
      title: "Frontend Engineering",
      description:
        "Building responsive, intuitive interfaces with React, Redux, Vite, Vue.js, Tailwind CSS, and React Native / Expo."
    },
    {
      icon: "DB",
      title: "Database Architecture",
      description:
        "Relational schema modeling, migration planning, and query tuning across PostgreSQL, MySQL, SQL Server, and MongoDB."
    },
    {
      icon: "AWS",
      title: "Cloud & DevOps Delivery",
      description:
        "Production deployments and environment setup using AWS (EC2, RDS, S3, Lambda), Docker, Nginx, PM2, and CI/CD."
    },
    {
      icon: "SEC",
      title: "QA, Auth & VAPT Readiness",
      description:
        "Implementing RBAC, OTP flows, and Microsoft Entra ID alongside UAT validation, defect triage, and security remediation."
    }
  ],

  processSteps: [
    {
      step: "01",
      title: "Domain Discovery",
      detail: "Translate operational requirements into clear workflows & milestones."
    },
    {
      step: "02",
      title: "Schema & API Design",
      detail: "Model relational tables, multi-tenant boundaries & API contracts."
    },
    {
      step: "03",
      title: "Full Stack Build",
      detail: "Deliver modular backend services, auth & responsive UIs."
    },
    {
      step: "04",
      title: "QA, UAT & VAPT",
      detail: "Resolve integration defects, harden security & validate edge cases."
    },
    {
      step: "05",
      title: "Cloud Release",
      detail: "Deploy reliably to AWS & Linux with CI/CD & ongoing support."
    }
  ],

  proficiencies: [
    { name: "Node.js / NestJS", tag: "Core Backend", level: 95, badge: "NJ", color: "#10b981" },
    { name: "React & TypeScript", tag: "Core Frontend", level: 94, badge: "TS", color: "#38bdf8" },
    { name: "Python / Django", tag: "Enterprise APIs", level: 90, badge: "PY", color: "#f59e0b" },
    { name: "PHP / Laravel & Magento", tag: "Web & E-Commerce", level: 92, badge: "PHP", color: "#818cf8" },
    { name: "PostgreSQL & MySQL", tag: "Data Modeling", level: 93, badge: "SQL", color: "#3b82f6" },
    { name: "AWS, Docker & CI/CD", tag: "Cloud & Delivery", level: 88, badge: "AWS", color: "#f97316" }
  ],

  milestones: [
    {
      year: "2016",
      title: "B.E. Computer Science",
      subtitle: "Jayalakshmi Institute of Technology (73%)"
    },
    {
      year: "2018",
      title: "Web Developer",
      subtitle: "Rasi Infotech — PHP, Laravel, Drupal & MySQL"
    },
    {
      year: "2019",
      title: "Magento / Web Developer",
      subtitle: "Success Resources India — Multi-site E-Commerce"
    },
    {
      year: "2022",
      title: "Senior Software Developer",
      subtitle: "Cloudvalley Technologies LLP — Enterprise Systems"
    },
    {
      year: "2024 – Now",
      title: "Development Team Lead",
      subtitle: "Tamilzorous Pvt Ltd — Multi-Tenant SaaS & ERPs"
    }
  ],

  faqs: [
    {
      question: "What technologies and stacks do you specialize in?",
      answer:
        "I work across the full stack with TypeScript, JavaScript, Python, and PHP—specifically Node.js/NestJS, React (v18), Vite, Vue.js, Django, and Laravel, backed by PostgreSQL, MySQL, SQL Server, MongoDB, and AWS (EC2, RDS, S3, Lambda)."
    },
    {
      question: "What does your Development Team Lead role cover?",
      answer:
        "At Tamilzorous Private Limited (Oct 2024 – Present), I lead technical planning, task breakdown, API and schema design, hands-on full stack implementation, cross-functional QA/UAT coordination, and security remediation."
    },
    {
      question: "Have you built multi-tenant SaaS and enterprise ERP platforms?",
      answer:
        "Yes. My work includes schema-based multi-tenant textile SaaS ERPs (Nool360), automotive workshop operations (Paddock One / Job Tracker), enterprise SLA ticketing (Smart Ticketing), and healthcare scheduling platforms (TelthCare)."
    },
    {
      question: "How do you support production readiness and security?",
      answer:
        "I oversee database migration planning, role-based access control (RBAC), OTP and Microsoft Entra ID authentication, SonarQube checks, environment configuration (Docker, Nginx, PM2), and VAPT remediation ahead of production launches."
    }
  ]
};
