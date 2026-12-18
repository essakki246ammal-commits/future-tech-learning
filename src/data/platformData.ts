import {
  CareerListing,
  DemoCertificate,
  LearningRoadmap,
  SkillCourse,
  StudentProfile,
  StudentProject,
} from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_skillsphere_campus_1797506467321.jpg';
export const AI_TRACK_IMAGE = '/src/assets/images/track_ai_ml_visual_1797506468346.jpg';
export const WEB_CLOUD_IMAGE = '/src/assets/images/track_web_cloud_visual_1797506465643.jpg';
export const AVATAR_PRIYA = '/src/assets/images/student_avatar_priya_1797506467951.jpg';
export const AVATAR_ARJUN = '/src/assets/images/student_avatar_arjun_1797506468540.jpg';
export const ABOUT_STUDIO_IMAGE = '/src/assets/images/about_mission_studio_1797506467302.jpg';

export const SKILLS_CATALOG: SkillCourse[] = [
  {
    id: 'web-development',
    slug: 'web-development',
    title: 'Web Development',
    cluster: 'Software Engineering',
    tagline: 'Architect fast, accessible full-stack web applications with TypeScript and modern React.',
    description:
      'Go beyond static templates by mastering semantic HTML5, responsive CSS architecture, TypeScript, React state systems, REST APIs, and production deployment pipelines built for real-world engineering teams.',
    duration: '10 Weeks',
    totalHours: 64,
    difficulty: 'Beginner',
    enrolledCount: 4820,
    projectCount: 4,
    rating: '4.9',
    tools: ['TypeScript', 'React 19', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Vite'],
    outcomes: [
      'Build accessible multi-view single-page applications with clean component architecture',
      'Design RESTful API endpoints with schema validation and persistent storage',
      'Optimize Core Web Vitals, bundle splitting, and responsive layouts across devices',
    ],
    visualAsset: WEB_CLOUD_IMAGE,
    accentTone: 'cyan',
    modules: [
      {
        id: 'web-m1',
        title: 'Semantic Foundations & Modern Layout Systems',
        hours: 14,
        lessons: ['Accessible DOM Landmarks', 'CSS Grid & Flexbox Precision', 'Responsive Typography Scales'],
      },
      {
        id: 'web-m2',
        title: 'TypeScript & Interactive React Patterns',
        hours: 18,
        lessons: ['Strict Type Modeling', 'Custom Hooks & Context', 'Form Validation & Error Boundaries'],
      },
      {
        id: 'web-m3',
        title: 'Backend APIs, Auth & State Persistence',
        hours: 18,
        lessons: ['Express Route Architecture', 'Session & Token Workflows', 'Relational Schema Design'],
      },
      {
        id: 'web-m4',
        title: 'Performance Auditing & Production Release',
        hours: 14,
        lessons: ['Lighthouse Profiling', 'Automated Component Tests', 'CI/CD Cloud Deployment'],
      },
    ],
  },
  {
    id: 'python-programming',
    slug: 'python-programming',
    title: 'Python Programming',
    cluster: 'Software Engineering',
    tagline: 'Write clean, idiomatic Python for automation, backend services, and algorithmic problem solving.',
    description:
      'Develop rock-solid programming fluency with Python 3.12—covering memory models, object-oriented design, asynchronous I/O, data structures, automated testing, and FastAPI microservices.',
    duration: '8 Weeks',
    totalHours: 48,
    difficulty: 'Beginner',
    enrolledCount: 5310,
    projectCount: 3,
    rating: '4.9',
    tools: ['Python 3.12', 'FastAPI', 'Pytest', 'Pydantic', 'SQLite', 'Poetry'],
    outcomes: [
      'Solve coding interview problems using optimal data structures and time complexity analysis',
      'Build typed REST microservices using FastAPI and Pydantic validation',
      'Write comprehensive unit and integration test suites with Pytest',
    ],
    accentTone: 'indigo',
    modules: [
      {
        id: 'py-m1',
        title: 'Core Syntax, Control Flow & Memory Model',
        hours: 10,
        lessons: ['Iterators & Generators', 'Comprehensions & Functional Idioms', 'Exception Hierarchies'],
      },
      {
        id: 'py-m2',
        title: 'Data Structures & Algorithmic Thinking',
        hours: 14,
        lessons: ['Trees, Graphs & Hash Maps', 'Recursion & Dynamic Programming', 'Complexity Benchmarking'],
      },
      {
        id: 'py-m3',
        title: 'Object-Oriented Architecture & Testing',
        hours: 12,
        lessons: ['Dataclasses & Protocols', 'Fixtures & Mocking in Pytest', 'CLI Tooling'],
      },
      {
        id: 'py-m4',
        title: 'APIs & Async Automation Workflows',
        hours: 12,
        lessons: ['Asyncio Event Loops', 'FastAPI Service Routing', 'Structured Logging'],
      },
    ],
  },
  {
    id: 'java-programming',
    slug: 'java-programming',
    title: 'Java Programming',
    cluster: 'Software Engineering',
    tagline: 'Master enterprise object-oriented engineering, JVM concurrency, and Spring Boot microservices.',
    description:
      'Built for computer science students targeting backend and enterprise engineering internships. Learn Java 21 features, collections, multithreading, JDBC, and production Spring Boot APIs.',
    duration: '10 Weeks',
    totalHours: 60,
    difficulty: 'Intermediate',
    enrolledCount: 3490,
    projectCount: 3,
    rating: '4.8',
    tools: ['Java 21', 'Spring Boot', 'Maven', 'JUnit 5', 'PostgreSQL', 'Docker'],
    outcomes: [
      'Design SOLID object-oriented systems with clean interfaces and generics',
      'Handle concurrent tasks safely using ExecutorService and CompletableFuture',
      'Ship containerized Spring Boot REST APIs backed by JPA and PostgreSQL',
    ],
    accentTone: 'violet',
    modules: [
      {
        id: 'java-m1',
        title: 'JVM Internals & Modern Java 21 Syntax',
        hours: 14,
        lessons: ['Records & Sealed Classes', 'Generics & Collections Framework', 'Streams & Optional Pipelines'],
      },
      {
        id: 'java-m2',
        title: 'Design Patterns & Clean Architecture',
        hours: 16,
        lessons: ['SOLID Principles in Practice', 'Dependency Injection', 'JUnit 5 & Mockito Testing'],
      },
      {
        id: 'java-m3',
        title: 'Concurrency & High-Throughput Systems',
        hours: 14,
        lessons: ['Thread Pools & Locks', 'Virtual Threads', 'Memory Profiling'],
      },
      {
        id: 'java-m4',
        title: 'Spring Boot Microservices',
        hours: 16,
        lessons: ['Controllers & DTO Validation', 'Spring Data JPA', 'Containerized Deployment'],
      },
    ],
  },
  {
    id: 'artificial-intelligence',
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    cluster: 'AI & Data',
    tagline: 'Build intelligent reasoning agents, retrieval pipelines, and multimodal AI applications.',
    description:
      'Explore applied AI systems from search heuristics and probabilistic reasoning to transformer architectures, embeddings, RAG pipelines, structured tool calling, and evaluation benchmarks.',
    duration: '12 Weeks',
    totalHours: 72,
    difficulty: 'Intermediate',
    enrolledCount: 4180,
    projectCount: 4,
    rating: '4.9',
    tools: ['Python', 'PyTorch', 'Vector DBs', 'LLM APIs', 'Eval Harnesses', 'FastAPI'],
    outcomes: [
      'Design retrieval-augmented generation (RAG) systems with hybrid semantic search',
      'Implement structured function calling and multi-step reasoning workflows',
      'Evaluate model outputs quantitatively for hallucination rate, latency, and accuracy',
    ],
    visualAsset: AI_TRACK_IMAGE,
    accentTone: 'cyan',
    modules: [
      {
        id: 'ai-m1',
        title: 'Classical Search, Logic & Probabilistic Reasoning',
        hours: 16,
        lessons: ['Heuristic Search Algorithms', 'Bayesian Inference', 'Markov Decision Processes'],
      },
      {
        id: 'ai-m2',
        title: 'Neural Networks & Transformer Foundations',
        hours: 20,
        lessons: ['Attention Mechanisms', 'Tokenization & Embeddings', 'Fine-Tuning Strategies'],
      },
      {
        id: 'ai-m3',
        title: 'Retrieval Pipelines & Agent Tooling',
        hours: 20,
        lessons: ['Chunking & Vector Indexing', 'Structured JSON Outputs', 'Tool-Use Orchestration'],
      },
      {
        id: 'ai-m4',
        title: 'Safety, Guardrails & Automated Evaluation',
        hours: 16,
        lessons: ['Prompt Injection Defense', 'Rubric-Based Eval Suites', 'Cost & Latency Optimization'],
      },
    ],
  },
  {
    id: 'machine-learning',
    slug: 'machine-learning',
    title: 'Machine Learning',
    cluster: 'AI & Data',
    tagline: 'Train, validate, and deploy predictive models from mathematical intuition to production MLOps.',
    description:
      'Master supervised and unsupervised learning, feature engineering, gradient boosting, deep neural networks, and reproducible ML pipelines using scikit-learn and PyTorch.',
    duration: '12 Weeks',
    totalHours: 76,
    difficulty: 'Intermediate',
    enrolledCount: 3920,
    projectCount: 4,
    rating: '4.9',
    tools: ['scikit-learn', 'PyTorch', 'XGBoost', 'NumPy', 'MLflow', 'Weights & Biases'],
    outcomes: [
      'Formulate business and research problems as clean regression, classification, or clustering tasks',
      'Diagnose bias-variance tradeoffs, data leakage, and calibration errors rigorously',
      'Package and serve trained models behind low-latency inference endpoints',
    ],
    visualAsset: AI_TRACK_IMAGE,
    accentTone: 'violet',
    modules: [
      {
        id: 'ml-m1',
        title: 'Linear Algebra, Calculus & Optimization',
        hours: 16,
        lessons: ['Gradient Descent Variants', 'Loss Landscapes', 'Regularization Math'],
      },
      {
        id: 'ml-m2',
        title: 'Classical Modeling & Feature Engineering',
        hours: 20,
        lessons: ['Cross-Validation Protocols', 'Tree Ensembles & XGBoost', 'Hyperparameter Tuning'],
      },
      {
        id: 'ml-m3',
        title: 'Deep Learning with PyTorch',
        hours: 22,
        lessons: ['Autograd & Training Loops', 'CNNs for Vision', 'Sequence Models'],
      },
      {
        id: 'ml-m4',
        title: 'Experiment Tracking & Model Serving',
        hours: 18,
        lessons: ['MLflow Artifact Registry', 'Drift Monitoring', 'ONNX Inference Optimization'],
      },
    ],
  },
  {
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    cluster: 'Design & Growth',
    tagline: 'Craft human-centered digital products, design systems, and validated interactive prototypes.',
    description:
      'Learn end-to-end product design from user research and information architecture to typography hierarchy, accessible component tokens, interactive prototyping in Figma, and usability testing.',
    duration: '8 Weeks',
    totalHours: 52,
    difficulty: 'Beginner',
    enrolledCount: 3250,
    projectCount: 3,
    rating: '4.8',
    tools: ['Figma', 'Design Tokens', 'WCAG Audits', 'Maze', 'FigJam', 'CSS Grid'],
    outcomes: [
      'Conduct structured user interviews and synthesize actionable journey maps',
      'Build scalable multi-state component libraries with strict WCAG AA contrast compliance',
      'Present polished interactive case studies tailored for product design internships',
    ],
    accentTone: 'cyan',
    modules: [
      {
        id: 'ux-m1',
        title: 'User Research & Information Architecture',
        hours: 12,
        lessons: ['Interview Scripts & Synthesis', 'Task Flows & Sitemaps', 'Wireframe Iteration'],
      },
      {
        id: 'ux-m2',
        title: 'Visual Hierarchy, Typography & Color Systems',
        hours: 14,
        lessons: ['Modular Type Scales', '60-30-10 Surface Discipline', 'Accessible Contrast Ratios'],
      },
      {
        id: 'ux-m3',
        title: 'Component Systems & Auto-Layout',
        hours: 14,
        lessons: ['Tokenized Spacing & Radii', 'Interactive Variants', 'Responsive Breakpoints'],
      },
      {
        id: 'ux-m4',
        title: 'Prototyping & Usability Validation',
        hours: 12,
        lessons: ['Micro-Interaction Timing', 'Moderated Usability Tests', 'Developer Handoff'],
      },
    ],
  },
  {
    id: 'cybersecurity',
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    cluster: 'Cloud & Security',
    tagline: 'Defend web applications, networks, and cloud workloads through ethical security engineering.',
    description:
      'Gain hands-on defensive and offensive security skills covering network protocols, Linux hardening, OWASP Top 10 vulnerabilities, cryptography essentials, and incident response playbooks.',
    duration: '10 Weeks',
    totalHours: 62,
    difficulty: 'Intermediate',
    enrolledCount: 2890,
    projectCount: 3,
    rating: '4.8',
    tools: ['Linux', 'Wireshark', 'OWASP ZAP', 'Burp Suite', 'Nmap', 'OpenSSL'],
    outcomes: [
      'Identify and remediate injection, broken access control, and CSRF vulnerabilities',
      'Analyze packet captures and system logs to trace intrusion vectors',
      'Implement least-privilege IAM policies, TLS configurations, and secret management',
    ],
    accentTone: 'indigo',
    modules: [
      {
        id: 'sec-m1',
        title: 'Networking, Linux Internals & Cryptography',
        hours: 16,
        lessons: ['TCP/IP Packet Inspection', 'TLS Handshakes & PKI', 'Linux Permissions & Auditing'],
      },
      {
        id: 'sec-m2',
        title: 'Web Application Security (OWASP Top 10)',
        hours: 18,
        lessons: ['XSS & Injection Prevention', 'Auth & Session Hardening', 'SSRF & Access Controls'],
      },
      {
        id: 'sec-m3',
        title: 'Threat Modeling & Vulnerability Assessment',
        hours: 14,
        lessons: ['STRIDE Threat Models', 'Automated Dependency Scanning', 'Secure Code Review'],
      },
      {
        id: 'sec-m4',
        title: 'Blue Team Detection & Incident Response',
        hours: 14,
        lessons: ['SIEM Log Correlation', 'Containment Playbooks', 'Post-Incident Reporting'],
      },
    ],
  },
  {
    id: 'cloud-computing',
    slug: 'cloud-computing',
    title: 'Cloud Computing',
    cluster: 'Cloud & Security',
    tagline: 'Deploy resilient, observable distributed infrastructure using containers, Kubernetes, and IaC.',
    description:
      'Learn how modern engineering teams run production workloads in the cloud. Cover compute networking, Docker, Kubernetes orchestration, Terraform infrastructure as code, and observability.',
    duration: '10 Weeks',
    totalHours: 58,
    difficulty: 'Advanced',
    enrolledCount: 2740,
    projectCount: 3,
    rating: '4.9',
    tools: ['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Prometheus', 'Linux'],
    outcomes: [
      'Containerize multi-service applications with minimal, secure Docker images',
      'Provision reproducible VPCs, databases, and clusters with Terraform',
      'Instrument latency, error budgets, and autoscaling policies in production',
    ],
    visualAsset: WEB_CLOUD_IMAGE,
    accentTone: 'cyan',
    modules: [
      {
        id: 'cld-m1',
        title: 'Cloud Networking, IAM & Virtualization',
        hours: 14,
        lessons: ['Subnets, Gateways & DNS', 'Role-Based Access Control', 'Object & Block Storage'],
      },
      {
        id: 'cld-m2',
        title: 'Containers & Kubernetes Orchestration',
        hours: 16,
        lessons: ['Multi-Stage Dockerfiles', 'Pods, Services & Ingress', 'Rolling Deployments'],
      },
      {
        id: 'cld-m3',
        title: 'Infrastructure as Code & CI/CD',
        hours: 14,
        lessons: ['Terraform State & Modules', 'Automated Build Pipelines', 'Blue-Green Releases'],
      },
      {
        id: 'cld-m4',
        title: 'Site Reliability & Observability',
        hours: 14,
        lessons: ['Metrics & Tracing', 'SLOs & Alerting Rules', 'Cost Governance'],
      },
    ],
  },
  {
    id: 'data-science',
    slug: 'data-science',
    title: 'Data Science',
    cluster: 'AI & Data',
    tagline: 'Transform messy datasets into rigorous statistical insights, experiments, and executive visuals.',
    description:
      'Combine SQL mastery, Python data engineering, inferential statistics, A/B experimentation, and storytelling dashboards to answer high-stakes product and research questions.',
    duration: '9 Weeks',
    totalHours: 54,
    difficulty: 'Beginner',
    enrolledCount: 3640,
    projectCount: 4,
    rating: '4.8',
    tools: ['SQL', 'Pandas', 'Polars', 'SciPy', 'Plotly', 'Jupyter'],
    outcomes: [
      'Write complex analytical SQL queries using window functions and CTEs',
      'Design statistically powered A/B tests and interpret confidence intervals accurately',
      'Communicate clear, decision-ready findings through clean visual narratives',
    ],
    accentTone: 'violet',
    modules: [
      {
        id: 'ds-m1',
        title: 'Analytical SQL & Relational Modeling',
        hours: 14,
        lessons: ['Window Functions & Rollups', 'Query Plan Optimization', 'Data Cleaning Pipelines'],
      },
      {
        id: 'ds-m2',
        title: 'Exploratory Analysis with Pandas & Polars',
        hours: 14,
        lessons: ['Handling Missingness & Outliers', 'Time-Series Resampling', 'Feature Aggregations'],
      },
      {
        id: 'ds-m3',
        title: 'Probability, Inference & Experimentation',
        hours: 14,
        lessons: ['Hypothesis Testing', 'Sample Size & Power Analysis', 'Regression Diagnostics'],
      },
      {
        id: 'ds-m4',
        title: 'Decision Dashboards & Storytelling',
        hours: 12,
        lessons: ['Chart Selection Principles', 'Cohort Retention Analysis', 'Executive Memos'],
      },
    ],
  },
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    cluster: 'Design & Growth',
    tagline: 'Drive measurable user acquisition through technical SEO, lifecycle funnels, and analytics.',
    description:
      'A modern, analytical approach to growth marketing for tech startups. Master search intent architecture, conversion copywriting, paid acquisition economics, attribution modeling, and retention loops.',
    duration: '6 Weeks',
    totalHours: 36,
    difficulty: 'Beginner',
    enrolledCount: 2510,
    projectCount: 3,
    rating: '4.7',
    tools: ['GA4', 'Search Console', 'HubSpot', 'UTM Attribution', 'Ahrefs', 'Copy Frameworks'],
    outcomes: [
      'Audit websites for technical SEO, structured metadata, and organic search intent',
      'Calculate CAC, LTV, and funnel conversion lift across acquisition channels',
      'Launch multi-channel campus or startup go-to-market campaigns with measurable KPIs',
    ],
    accentTone: 'indigo',
    modules: [
      {
        id: 'dm-m1',
        title: 'Positioning, Messaging & Funnel Strategy',
        hours: 8,
        lessons: ['ICP & Value Proposition Mapping', 'Landing Page Conversion Copy', 'Activation Loops'],
      },
      {
        id: 'dm-m2',
        title: 'Technical SEO & Content Distribution',
        hours: 10,
        lessons: ['Search Intent Clustering', 'Schema Markup & Crawlability', 'Editorial Flywheels'],
      },
      {
        id: 'dm-m3',
        title: 'Performance Campaigns & Unit Economics',
        hours: 10,
        lessons: ['Creative Testing Matrices', 'CAC vs LTV Modeling', 'Retargeting Guardrails'],
      },
      {
        id: 'dm-m4',
        title: 'Analytics, Attribution & Growth Experiments',
        hours: 8,
        lessons: ['GA4 Event Taxonomies', 'Cohort Funnel Reporting', 'Weekly Growth Sprints'],
      },
    ],
  },
];

export const LEARNING_ROADMAPS: LearningRoadmap[] = [
  {
    id: 'roadmap-fullstack',
    title: 'Full-Stack Software Engineer',
    targetRole: 'Software Engineer Intern / New Grad',
    duration: '20 Weeks',
    difficulty: 'Beginner to Advanced',
    description:
      'Progress from semantic web fundamentals and TypeScript engineering to production backend APIs, cloud deployment, and technical interview readiness.',
    stages: [
      {
        stageNumber: 1,
        tier: 'Stage 1 · Foundations',
        title: 'Core Web & Programming Fluency',
        milestones: [
          {
            id: 'rm-fs-1',
            title: 'Master Accessible HTML, CSS Grid & Responsive Systems',
            summary: 'Build multi-viewport layouts with crisp typographic hierarchy and WCAG AA contrast.',
            relatedSkillId: 'web-development',
            estimatedWeeks: 3,
            deliverables: ['Responsive personal portfolio layout', 'WCAG contrast audit report'],
          },
          {
            id: 'rm-fs-2',
            title: 'TypeScript & Core Data Structures',
            summary: 'Solve algorithmic challenges and enforce strict type safety across application state.',
            relatedSkillId: 'python-programming',
            estimatedWeeks: 4,
            deliverables: ['25 solved graph/tree problems', 'Typed state machine utility'],
          },
        ],
      },
      {
        stageNumber: 2,
        tier: 'Stage 2 · Core Engineering',
        title: 'Interactive Frontend & API Architecture',
        milestones: [
          {
            id: 'rm-fs-3',
            title: 'Component Architecture in React',
            summary: 'Compose reusable hooks, client-side routing, and resilient loading/error states.',
            relatedSkillId: 'web-development',
            estimatedWeeks: 4,
            deliverables: ['Multi-view analytics dashboard', 'Unit test suite with 85% coverage'],
          },
          {
            id: 'rm-fs-4',
            title: 'Backend Services & Relational Databases',
            summary: 'Design normalized schemas, authentication flows, and validated REST endpoints.',
            relatedSkillId: 'java-programming',
            estimatedWeeks: 4,
            deliverables: ['Authenticated REST API with pagination', 'Database migration scripts'],
          },
        ],
      },
      {
        stageNumber: 3,
        tier: 'Stage 3 · Production Systems',
        title: 'Cloud Infrastructure & Security Hardening',
        milestones: [
          {
            id: 'rm-fs-5',
            title: 'Containers, CI/CD & Cloud Observability',
            summary: 'Automate build checks, containerize services, and instrument latency metrics.',
            relatedSkillId: 'cloud-computing',
            estimatedWeeks: 3,
            deliverables: ['Dockerized full-stack pipeline', 'Automated GitHub Actions workflow'],
          },
        ],
      },
      {
        stageNumber: 4,
        tier: 'Stage 4 · Capstone',
        title: 'Production Portfolio & Interview Readiness',
        milestones: [
          {
            id: 'rm-fs-6',
            title: 'Ship End-to-End Capstone & System Design Walkthrough',
            summary: 'Launch a deployed application with architecture documentation and live demo.',
            relatedSkillId: 'web-development',
            estimatedWeeks: 2,
            deliverables: ['Live deployed capstone project', 'Architecture decision record'],
          },
        ],
      },
    ],
  },
  {
    id: 'roadmap-aiml',
    title: 'AI & Machine Learning Engineer',
    targetRole: 'ML Engineer / Applied AI Intern',
    duration: '22 Weeks',
    difficulty: 'Beginner to Advanced',
    description:
      'Combine Python engineering, statistical analysis, predictive modeling, and modern LLM retrieval architectures into deployable intelligent systems.',
    stages: [
      {
        stageNumber: 1,
        tier: 'Stage 1 · Foundations',
        title: 'Python & Analytical Mathematics',
        milestones: [
          {
            id: 'rm-ai-1',
            title: 'Idiomatic Python & Vectorized Computation',
            summary: 'Write fast numerical routines in NumPy and structured data pipelines.',
            relatedSkillId: 'python-programming',
            estimatedWeeks: 4,
            deliverables: ['Clean ETL script with Pytest checks', 'Matrix operations benchmark'],
          },
          {
            id: 'rm-ai-2',
            title: 'Exploratory Data Science & Inferential Statistics',
            summary: 'Master SQL aggregations, hypothesis testing, and feature diagnostics.',
            relatedSkillId: 'data-science',
            estimatedWeeks: 4,
            deliverables: ['Cohort retention study notebook', 'A/B test power calculator'],
          },
        ],
      },
      {
        stageNumber: 2,
        tier: 'Stage 2 · Core Modeling',
        title: 'Classical ML & Deep Learning',
        milestones: [
          {
            id: 'rm-ai-3',
            title: 'Supervised Ensembles & Validation Discipline',
            summary: 'Build leak-free cross-validation pipelines using scikit-learn and XGBoost.',
            relatedSkillId: 'machine-learning',
            estimatedWeeks: 5,
            deliverables: ['Churn prediction benchmark report', 'Feature importance analysis'],
          },
          {
            id: 'rm-ai-4',
            title: 'PyTorch Neural Architectures',
            summary: 'Implement custom training loops, regularization, and vision/text classifiers.',
            relatedSkillId: 'machine-learning',
            estimatedWeeks: 4,
            deliverables: ['Trained PyTorch model checkpoint', 'Loss convergence diagnostics'],
          },
        ],
      },
      {
        stageNumber: 3,
        tier: 'Stage 3 · Applied AI',
        title: 'Retrieval Pipelines & Evaluation',
        milestones: [
          {
            id: 'rm-ai-5',
            title: 'RAG Systems, Tool Calling & Safety Evals',
            summary: 'Build grounded semantic search assistants with automated evaluation rubrics.',
            relatedSkillId: 'artificial-intelligence',
            estimatedWeeks: 3,
            deliverables: ['Hybrid vector search service', '50-case evaluation suite'],
          },
        ],
      },
      {
        stageNumber: 4,
        tier: 'Stage 4 · Deployment',
        title: 'MLOps & Inference Serving',
        milestones: [
          {
            id: 'rm-ai-6',
            title: 'Serve & Monitor Production AI Endpoints',
            summary: 'Deploy containerized inference APIs with drift and latency tracking.',
            relatedSkillId: 'cloud-computing',
            estimatedWeeks: 2,
            deliverables: ['FastAPI inference microservice', 'Latency & accuracy dashboard'],
          },
        ],
      },
    ],
  },
  {
    id: 'roadmap-product-design',
    title: 'Product Designer (UI/UX & Growth)',
    targetRole: 'Product Design Intern / UX Engineer',
    duration: '14 Weeks',
    difficulty: 'Beginner to Advanced',
    description:
      'Bridge human-centered research, scalable Figma design systems, interactive frontend implementation, and product growth analytics.',
    stages: [
      {
        stageNumber: 1,
        tier: 'Stage 1 · Discovery',
        title: 'User Research & Flow Architecture',
        milestones: [
          {
            id: 'rm-ux-1',
            title: 'Conduct Student & User Interviews',
            summary: 'Synthesize qualitative pain points into clear problem statements and user flows.',
            relatedSkillId: 'ui-ux-design',
            estimatedWeeks: 3,
            deliverables: ['Research synthesis deck', 'End-to-end task flow map'],
          },
        ],
      },
      {
        stageNumber: 2,
        tier: 'Stage 2 · Craft & Systems',
        title: 'Visual Hierarchy & Design Tokens',
        milestones: [
          {
            id: 'rm-ux-2',
            title: 'Build Accessible Component Libraries',
            summary: 'Author responsive Figma components with strict contrast and spacing math.',
            relatedSkillId: 'ui-ux-design',
            estimatedWeeks: 4,
            deliverables: ['40-component Figma token library', 'Interactive prototype'],
          },
        ],
      },
      {
        stageNumber: 3,
        tier: 'Stage 3 · Code & Growth',
        title: 'Frontend Implementation & Conversion Metrics',
        milestones: [
          {
            id: 'rm-ux-3',
            title: 'Translate Prototypes to React & Tailwind',
            summary: 'Ship pixel-accurate, keyboard-navigable interfaces directly in code.',
            relatedSkillId: 'web-development',
            estimatedWeeks: 4,
            deliverables: ['Live coded design system showcase'],
          },
          {
            id: 'rm-ux-4',
            title: 'Funnel Analytics & Usability Iteration',
            summary: 'Measure onboarding completion and run structured usability tests.',
            relatedSkillId: 'digital-marketing',
            estimatedWeeks: 3,
            deliverables: ['Usability findings report', 'Conversion lift experiment plan'],
          },
        ],
      },
    ],
  },
  {
    id: 'roadmap-cloud-sec',
    title: 'Cloud & Cybersecurity Architect',
    targetRole: 'Security Engineer / Cloud Ops Intern',
    duration: '18 Weeks',
    difficulty: 'Intermediate to Advanced',
    description:
      'Build resilient cloud topologies and harden modern applications against real-world threats with automated infrastructure and detection tooling.',
    stages: [
      {
        stageNumber: 1,
        tier: 'Stage 1 · Systems',
        title: 'Linux, Networking & Python Automation',
        milestones: [
          {
            id: 'rm-cs-1',
            title: 'Network Protocols & Linux Hardening',
            summary: 'Inspect packet flows, configure firewalls, and script administrative audits.',
            relatedSkillId: 'cybersecurity',
            estimatedWeeks: 4,
            deliverables: ['Linux baseline hardening script', 'Wireshark traffic analysis'],
          },
        ],
      },
      {
        stageNumber: 2,
        tier: 'Stage 2 · AppSec',
        title: 'Application Security & Threat Modeling',
        milestones: [
          {
            id: 'rm-cs-2',
            title: 'OWASP Audits & Secure Auth Design',
            summary: 'Discover and patch injection, SSRF, and access-control vulnerabilities.',
            relatedSkillId: 'cybersecurity',
            estimatedWeeks: 5,
            deliverables: ['Vulnerability assessment report', 'Hardened API middleware'],
          },
        ],
      },
      {
        stageNumber: 3,
        tier: 'Stage 3 · Cloud IaC',
        title: 'Kubernetes, Terraform & Observability',
        milestones: [
          {
            id: 'rm-cs-3',
            title: 'Reproducible Multi-Zone Cloud Clusters',
            summary: 'Provision isolated VPCs, secrets vaults, and Kubernetes network policies.',
            relatedSkillId: 'cloud-computing',
            estimatedWeeks: 5,
            deliverables: ['Terraform VPC + cluster module', 'Zero-trust network policy set'],
          },
        ],
      },
      {
        stageNumber: 4,
        tier: 'Stage 4 · Resilience',
        title: 'Incident Response & Reliability',
        milestones: [
          {
            id: 'rm-cs-4',
            title: 'Automated Detection & Game-Day Drills',
            summary: 'Configure alert pipelines and execute simulated incident recovery drills.',
            relatedSkillId: 'cloud-computing',
            estimatedWeeks: 4,
            deliverables: ['Incident response runbook', 'Prometheus alert ruleset'],
          },
        ],
      },
    ],
  },
];

export const STUDENT_PROJECTS: StudentProject[] = [
  {
    id: 'proj-campus-sync',
    title: 'CampusSync Academic Planner & Study Graph',
    domain: 'Web Development',
    difficulty: 'Beginner',
    estimatedHours: 18,
    summary:
      'A keyboard-first semester planner that maps course prerequisites, assignment deadlines, and weekly focus blocks into one clean schedule.',
    problemStatement:
      'Students juggle scattered syllabi PDFs and calendar reminders without seeing how prerequisite bottlenecks affect weekly workload.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage Sync'],
    deliverables: [
      'Interactive weekly schedule grid with conflict detection',
      'Prerequisite dependency tree view',
      'Accessible keyboard shortcuts and exportable ICS summary',
    ],
    rubricFocus: ['WCAG AA contrast', 'Zero layout shift', 'Clean state architecture'],
    relatedSkillId: 'web-development',
  },
  {
    id: 'proj-rag-research-copilot',
    title: 'Citation-Grounded Research Paper Assistant',
    domain: 'Artificial Intelligence',
    difficulty: 'Advanced',
    estimatedHours: 32,
    summary:
      'An academic PDF retrieval pipeline that indexes research papers into vector chunks and answers questions with inline page citations.',
    problemStatement:
      'Reading 40-page technical papers across literature reviews is slow, and generic chatbots fabricate citations without source verification.',
    technologies: ['Python', 'FastAPI', 'Vector Embeddings', 'React', 'Evaluation Suite'],
    deliverables: [
      'Document chunking and semantic indexing pipeline',
      'Citation-verified response API with confidence indicators',
      '25-query benchmark evaluating precision and faithfulness',
    ],
    rubricFocus: ['Zero hallucinated citations', 'Sub-2s retrieval latency', 'Clear eval metrics'],
    relatedSkillId: 'artificial-intelligence',
  },
  {
    id: 'proj-credit-risk-ml',
    title: 'Explainable Student Micro-Loan Risk Scorer',
    domain: 'Machine Learning',
    difficulty: 'Intermediate',
    estimatedHours: 24,
    summary:
      'A calibrated gradient-boosted classification model paired with SHAP feature explanations to eliminate black-box lending bias.',
    problemStatement:
      'Automated scoring systems often reject thin-file applicants without transparent, auditable factor explanations.',
    technologies: ['Python', 'scikit-learn', 'XGBoost', 'SHAP', 'FastAPI'],
    deliverables: [
      'Leak-free preprocessing and stratified cross-validation pipeline',
      'Calibration curve and fairness subgroup audit',
      'Interactive feature-contribution API endpoint',
    ],
    rubricFocus: ['ROC-AUC & Brier score rigor', 'Fairness parity check', 'Reproducible seed'],
    relatedSkillId: 'machine-learning',
  },
  {
    id: 'proj-sec-scanner',
    title: 'Automated OWASP Header & Dependency Auditor',
    domain: 'Cybersecurity',
    difficulty: 'Intermediate',
    estimatedHours: 20,
    summary:
      'A CLI and web audit tool that inspects target staging endpoints for missing security headers, TLS misconfigurations, and CVE risks.',
    problemStatement:
      'Early-stage student startups deploy web apps rapidly without checking CSP headers, cookie flags, or vulnerable npm/pip trees.',
    technologies: ['Python', 'OpenSSL', 'TLS Inspector', 'JSON Reporting'],
    deliverables: [
      'Asynchronous header and certificate inspection engine',
      'Severity-ranked remediation checklist mapped to OWASP ASVS',
      'CI exit-code integration for automated pull-request gates',
    ],
    rubricFocus: ['Accurate CVSS mapping', 'Safe read-only probing', 'Actionable remediation'],
    relatedSkillId: 'cybersecurity',
  },
  {
    id: 'proj-k8s-autoscale',
    title: 'Zero-Downtime Microservice Mesh on Kubernetes',
    domain: 'Cloud Computing',
    difficulty: 'Advanced',
    estimatedHours: 28,
    summary:
      'A Terraform-provisioned container platform running health-checked APIs with horizontal pod autoscaling and Prometheus dashboards.',
    problemStatement:
      'Manual server deployments cause downtime during traffic spikes and lack visibility into memory leaks or p99 latency regressions.',
    technologies: ['Terraform', 'Docker', 'Kubernetes', 'Prometheus', 'GitHub Actions'],
    deliverables: [
      'Multi-stage hardened Docker builds under 60MB',
      'Rolling update and readiness probe manifests',
      'Load-test report demonstrating zero dropped requests',
    ],
    rubricFocus: ['Infrastructure reproducibility', 'Resource limit hygiene', 'Observable SLIs'],
    relatedSkillId: 'cloud-computing',
  },
  {
    id: 'proj-fintech-design-system',
    title: 'Accessible Campus Banking Design System',
    domain: 'UI/UX Design',
    difficulty: 'Beginner',
    estimatedHours: 16,
    summary:
      'A multi-brand Figma token system and interactive mobile-web prototype designed for first-year college students managing budgets.',
    problemStatement:
      'Legacy banking apps overwhelm students with dense jargon and fail basic contrast and screen-reader navigation checks.',
    technologies: ['Figma', 'Design Tokens', 'WCAG Audits', 'Usability Testing'],
    deliverables: [
      '36 responsive components with documented spacing and radius math',
      'Clickable onboarding and spending-limit prototype',
      '5-participant usability test synthesis with iteration notes',
    ],
    rubricFocus: ['44px mobile touch targets', 'Clear error states', 'Token consistency'],
    relatedSkillId: 'ui-ux-design',
  },
  {
    id: 'proj-java-ledger',
    title: 'Concurrent Event-Driven Campus Wallet API',
    domain: 'Java Programming',
    difficulty: 'Intermediate',
    estimatedHours: 26,
    summary:
      'A thread-safe Java 21 & Spring Boot microservice handling atomic peer-to-peer transfers, idempotency keys, and audit logs.',
    problemStatement:
      'Naive balance updates under concurrent requests create race conditions and double-spending anomalies.',
    technologies: ['Java 21', 'Spring Boot', 'PostgreSQL', 'JUnit 5', 'Docker'],
    deliverables: [
      'Optimistic locking ledger schema and transactional service layer',
      'Idempotent REST API with structured error responses',
      'Concurrent stress test suite verifying zero balance drift',
    ],
    rubricFocus: ['ACID transaction integrity', 'Idempotency guarantees', 'Clean layered code'],
    relatedSkillId: 'java-programming',
  },
  {
    id: 'proj-saas-funnel-analytics',
    title: 'EdTech Cohort Retention & Growth Attribution Study',
    domain: 'Data Science',
    difficulty: 'Beginner',
    estimatedHours: 15,
    summary:
      'An end-to-end SQL and Python analytics notebook quantifying onboarding drop-offs, channel ROI, and 8-week learner retention.',
    problemStatement:
      'Product teams track vanity signups without isolating which onboarding milestones actually predict long-term retention.',
    technologies: ['SQL', 'Pandas', 'SciPy', 'Plotly', 'GA4 Taxonomy'],
    deliverables: [
      'Window-function SQL cohort table across 12,000 simulated learner events',
      'Statistical significance test comparing two onboarding flows',
      'Executive recommendation brief with 3 prioritized experiments',
    ],
    rubricFocus: ['Exact cohort math', 'Clear executive visuals', 'Actionable GTM insights'],
    relatedSkillId: 'data-science',
  },
];

export const CAREER_LISTINGS: CareerListing[] = [
  {
    id: 'job-frontend-intern',
    title: 'Software Engineering Intern — Frontend Systems',
    company: 'Veridian Cloud Labs',
    roleType: 'Internship',
    workMode: 'Hybrid',
    location: 'Bengaluru / San Francisco',
    stipendOrSalary: '$32/hr (Demo Stipend)',
    deadline: 'May 30, 2027',
    eligibility: 'Pre-final or final year B.Tech / B.S. Computer Science or equivalent portfolio',
    requiredSkills: ['TypeScript', 'React', 'Accessible UI', 'REST APIs'],
    description:
      'Collaborate with staff product engineers to build real-time telemetry dashboards, reusable design system primitives, and client-side performance optimizations.',
    careerGuidance:
      'Highlight 1 deployed React + TypeScript project with clean state management and accessibility audits in your application.',
    isDemo: true,
  },
  {
    id: 'job-ai-intern',
    title: 'Applied AI & ML Engineering Intern',
    company: 'Northstar Intelligence',
    roleType: 'Internship',
    workMode: 'Remote',
    location: 'Remote (Global)',
    stipendOrSalary: '$38/hr (Demo Stipend)',
    deadline: 'June 15, 2027',
    eligibility: 'Undergraduate or Master’s students with strong Python and ML fundamentals',
    requiredSkills: ['Python', 'PyTorch', 'Vector Search', 'Evaluation Benchmarks'],
    description:
      'Prototype retrieval-augmented workflows, build automated LLM evaluation harnesses, and reduce inference latency on production document pipelines.',
    careerGuidance:
      'Include evaluation metrics (precision, recall, latency) on your GitHub README rather than only model demo screenshots.',
    isDemo: true,
  },
  {
    id: 'job-ux-fellow',
    title: 'Product Design Summer Fellow',
    company: 'Kinetix Studio',
    roleType: 'Fellowship',
    workMode: 'Hybrid',
    location: 'New York / London',
    stipendOrSalary: '$2,800/mo (Demo Fellowship)',
    deadline: 'May 18, 2027',
    eligibility: 'Open to design, HCI, and CS students with 2+ end-to-end UX case studies',
    requiredSkills: ['Figma', 'Design Systems', 'User Research', 'WCAG Accessibility'],
    description:
      'Pair directly with principal designers on enterprise workflow redesigns, usability testing sessions, and multi-platform component libraries.',
    careerGuidance:
      'Structure your case study around problem -> trade-offs -> measurable outcome rather than only polished final mockups.',
    isDemo: true,
  },
  {
    id: 'job-cloud-sec-grad',
    title: 'Associate Cloud Security Engineer',
    company: 'Aegis Mesh Systems',
    roleType: 'Full-Time',
    workMode: 'On-Site',
    location: 'Austin, TX',
    stipendOrSalary: '$108,000/yr (Demo Range)',
    deadline: 'Rolling Cohort',
    eligibility: '2026/2027 graduates with hands-on Linux, cloud IAM, and AppSec lab experience',
    requiredSkills: ['Linux', 'Terraform', 'OWASP Top 10', 'Kubernetes'],
    description:
      'Perform architecture threat modeling, harden containerized services, and automate security scanning checks inside developer CI/CD pipelines.',
    careerGuidance:
      'Demonstrate practical security engineering—such as an automated header/CVE scanner or Terraform least-privilege module.',
    isDemo: true,
  },
  {
    id: 'job-java-backend-intern',
    title: 'Backend Platform Intern (Java & Distributed Systems)',
    company: 'FinPulse Payments',
    roleType: 'Internship',
    workMode: 'Hybrid',
    location: 'Hyderabad / Seattle',
    stipendOrSalary: '$35/hr (Demo Stipend)',
    deadline: 'June 05, 2027',
    eligibility: 'Junior/Senior CS students fluent in Java, SQL, and concurrent programming',
    requiredSkills: ['Java 21', 'Spring Boot', 'PostgreSQL', 'JUnit 5'],
    description:
      'Work on high-throughput transaction services, schema migrations, idempotency middleware, and automated integration testing.',
    careerGuidance:
      'Be ready to explain database indexing, transaction isolation levels, and race-condition prevention in technical interviews.',
    isDemo: true,
  },
  {
    id: 'job-data-analyst-grad',
    title: 'Junior Product Data Scientist',
    company: 'Lumina EdTech',
    roleType: 'Full-Time',
    workMode: 'Remote',
    location: 'Remote (US / India)',
    stipendOrSalary: '$92,000/yr (Demo Range)',
    deadline: 'July 01, 2027',
    eligibility: 'Graduating seniors from STEM, Economics, or Data Science tracks',
    requiredSkills: ['SQL', 'Python', 'A/B Experimentation', 'Cohort Analytics'],
    description:
      'Partner with product managers to design onboarding experiments, model learner retention cohorts, and build executive metric reviews.',
    careerGuidance:
      'Show clear statistical reasoning and concise business recommendations in your portfolio notebooks.',
    isDemo: true,
  },
  {
    id: 'job-growth-intern',
    title: 'Growth & Digital Marketing Intern',
    company: 'LaunchPad Collective',
    roleType: 'Internship',
    workMode: 'Remote',
    location: 'Remote',
    stipendOrSalary: '$24/hr (Demo Stipend)',
    deadline: 'May 25, 2027',
    eligibility: 'Students from any major with analytical curiosity and campaign execution samples',
    requiredSkills: ['Technical SEO', 'GA4', 'Conversion Copy', 'Funnel Analysis'],
    description:
      'Own campus ambassador campaigns, SEO content experiments, and weekly attribution reporting across acquisition channels.',
    careerGuidance:
      'Document a small real experiment—even a campus club launch—showing traffic, conversion rate, and lessons learned.',
    isDemo: true,
  },
];

export const INITIAL_DEMO_CERTIFICATES: DemoCertificate[] = [
  {
    id: 'cert-web-dev',
    credentialCode: 'SS-2026-WEB-8419',
    courseId: 'web-development',
    title: 'Full-Stack Web Development Specialization',
    issuer: 'SkillSphere Academic & Industry Board',
    issuedDate: 'November 14, 2026',
    hoursCompleted: 64,
    grade: 'Distinction (96%)',
    skillsValidated: ['TypeScript', 'React 19', 'REST Architecture', 'WCAG AA Accessibility'],
    isDemo: true,
  },
  {
    id: 'cert-python-core',
    credentialCode: 'SS-2026-PYT-5104',
    courseId: 'python-programming',
    title: 'Applied Python & Algorithmic Systems',
    issuer: 'SkillSphere Academic & Industry Board',
    issuedDate: 'October 02, 2026',
    hoursCompleted: 48,
    grade: 'Honors (93%)',
    skillsValidated: ['Python 3.12', 'Data Structures', 'FastAPI', 'Pytest Suites'],
    isDemo: true,
  },
  {
    id: 'cert-uiux-design',
    credentialCode: 'SS-2026-UXD-3392',
    courseId: 'ui-ux-design',
    title: 'Product UI/UX & Accessible Design Systems',
    issuer: 'SkillSphere Design Guild',
    issuedDate: 'September 19, 2026',
    hoursCompleted: 52,
    grade: 'Distinction (95%)',
    skillsValidated: ['User Research', 'Design Tokens', 'Figma Systems', 'Usability Testing'],
    isDemo: true,
  },
];

export const DEFAULT_PROFILE: StudentProfile = {
  fullName: 'Ananya Sharma',
  email: 'ananya.sharma@university.edu',
  university: 'National Institute of Technology',
  major: 'B.Tech Computer Science & Engineering',
  graduationYear: '2027',
  targetRole: 'Full-Stack & AI Software Engineer',
  bio: 'Junior CS student building accessible web platforms, retrieval-augmented AI tools, and clean open-source utilities.',
  githubHandle: 'github.com/ananya-builds',
};

export const INITIAL_ENROLLED_COURSES = [
  'web-development',
  'artificial-intelligence',
  'python-programming',
];

export const INITIAL_COMPLETED_MODULES: Record<string, string[]> = {
  'web-development': ['web-m1', 'web-m2', 'web-m3', 'web-m4'],
  'artificial-intelligence': ['ai-m1', 'ai-m2'],
  'python-programming': ['py-m1', 'py-m2', 'py-m3'],
};

export const INITIAL_COMPLETED_MILESTONES = ['rm-fs-1', 'rm-fs-2', 'rm-fs-3', 'rm-ai-1'];

export const INITIAL_COMPLETED_PROJECTS = ['proj-campus-sync', 'proj-fintech-design-system'];

export const INITIAL_GOALS = [
  {
    id: 'goal-1',
    title: 'Complete RAG Research Assistant project deliverables',
    targetDate: 'Dec 28, 2026',
    completed: false,
  },
  {
    id: 'goal-2',
    title: 'Finish Artificial Intelligence Module 3 & 4',
    targetDate: 'Jan 10, 2027',
    completed: false,
  },
  {
    id: 'goal-3',
    title: 'Ship accessible CampusSync planner to portfolio',
    targetDate: 'Nov 20, 2026',
    completed: true,
  },
];

export const TESTIMONIALS = [
  {
    name: 'Priya Nair',
    role: 'Software Engineer Intern, Veridian Cloud',
    university: 'B.Tech CS ’26 · Vellore Institute',
    avatar: AVATAR_PRIYA,
    quote:
      'Before SkillSphere, my GitHub only had classroom assignments. Following the Full-Stack Roadmap helped me ship three production-grade projects and convert my summer internship offer within four months.',
  },
  {
    name: 'Arjun Deshmukh',
    role: 'Applied ML Fellow, Northstar Intelligence',
    university: 'M.S. Data Science ’26 · Georgia Tech',
    avatar: AVATAR_ARJUN,
    quote:
      'Instead of passive video playlists, SkillSphere forced me to build real evaluation suites and document trade-offs. Hiring managers asked directly about my RAG citation benchmark during final rounds.',
  },
];

export const PLATFORM_METRICS = [
  { value: '42,800+', label: 'Active college learners across 180+ campuses' },
  { value: '10', label: 'Industry-aligned skill tracks with hands-on labs' },
  { value: '86%', label: 'Portfolio completion lift within first 8 weeks' },
  { value: '340+', label: 'Partner engineering mentors & hiring advisors' },
];
