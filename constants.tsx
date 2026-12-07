import {
  WorkExperience, Education, ResearchProject, SkillCategory, Achievement,
  PersonalInfo, Publication, HeroMetric, Stage, Category
} from './types';

// All content on the site comes from this file. Keep it consistent with the CVs:
// never add a metric, title, date or tool that is not on the CV.

export const SITE_URL = "https://hemanthgalam.github.io/personal-portfolio/";

export const PERSONAL_INFO: PersonalInfo = {
  name: "Hemanth Kumar Galam",
  role: "Software Engineer: Backend, Robotics & ML",
  tagline: "Software engineer across backend systems, robotics and machine learning",
  headline: "From synthetic data to edge deployment to production backends.",
  summary: "5+ years of production software engineering (Node.js/TypeScript and Python, distributed and event-driven systems) plus two years of applied ML and robotics research at Fraunhofer IPA (ROS 2, synthetic data, sim-to-real, edge AI on NVIDIA Jetson). I take systems from design to delivery.",
  // TODO(Hemanth): confirm this availability line; it was taken from the redesign brief's example.
  status: "OPEN TO R&D / PHD",
  location: "Stuttgart, Germany",
  email: "hemanthkumargalam@gmail.com",
  github: "https://github.com/hemanthgalam",
  githubLabel: "github.com/hemanthgalam",
  linkedin: "https://www.linkedin.com/in/hemanthgalam",
  linkedinLabel: "linkedin.com/in/hemanthgalam",
  // TODO(Hemanth): add a CV PDF without phone number or date of birth (e.g. public/Hemanth_Kumar_Galam_CV.pdf)
  // and set cvUrl to its relative path; the [ CV.PDF ] button appears once this is set.
  cvUrl: undefined,
  // TODO(Hemanth): add your Google Scholar profile URL; the [ SCHOLAR ] button appears once this is set.
  scholarUrl: undefined,
  languages: ["English C1 (degrees taught in English)", "German A2"]
};

// 2x2 benchmark telemetry grid in the hero
export const HERO_METRICS: HeroMetric[] = [
  { value: "52", unit: "FPS", label: "Real-time inference", source: "TensorRT on NVIDIA Jetson Orin Nano" },
  { value: "19.2", unit: "ms", label: "Inference latency", source: "ROS 2 perception pipeline, Fraunhofer IPA" },
  { value: "74.0", unit: "%", label: "Sim-to-real accuracy", source: "Trained only on synthetic data; 250 real test samples" },
  { value: "300+", unit: "TB", label: "Data migrated", source: "NFS to AWS with Argo Workflows" }
];

export const CATEGORY_LABELS: Record<Category, string> = {
  research: "APPLIED RESEARCH",
  industrial: "INDUSTRIAL SYSTEMS",
  edge: "EDGE & EMBEDDED"
};

export const PIPELINE_STAGES: { id: Stage; index: string; title: string; summary: string; tools: string }[] = [
  {
    id: "sim",
    index: "01",
    title: "SIM & DATA",
    summary: "Synthetic data generation in simulation, custom datasets and large-scale data migration.",
    tools: "Isaac Sim / Omniverse, USD, Gazebo, MuJoCo, Argo Workflows"
  },
  {
    id: "train",
    index: "02",
    title: "TRAIN & OPT.",
    summary: "Model training, benchmarking on accuracy and runtime, and inference optimisation.",
    tools: "PyTorch, TensorFlow, TensorRT, YOLO-Pose, GCNs, CNNs, LSTMs"
  },
  {
    id: "prod",
    index: "03",
    title: "EDGE & PROD",
    summary: "Deployment on NVIDIA Jetson and ROS 2 robots, and production backend services.",
    tools: "ROS 2, Nav2, Docker, Node.js/TypeScript, RabbitMQ, MongoDB, AWS"
  }
];

const PREPRINT_DOI = "10.5281/zenodo.22662894";
const PREPRINT_URL = `https://doi.org/${PREPRINT_DOI}`;

export const PUBLICATIONS: Publication[] = [
  {
    key: "galam_sim2real_hrc",
    authors: "H. K. Galam, S. Nataraj",
    title: "Sim-to-Real Domain-Specific Action Recognition for Human–Robot Collaboration with Edge Deployment",
    venue: "Preprint",
    doi: PREPRINT_DOI,
    url: PREPRINT_URL,
    // TODO(Hemanth): add `year = {....},` once you confirm the preprint's publication year.
    bibtex: `@misc{galam_sim2real_hrc,
  author       = {Galam, Hemanth Kumar and Nataraj, S.},
  title        = {Sim-to-Real Domain-Specific Action Recognition for Human--Robot Collaboration with Edge Deployment},
  howpublished = {Preprint},
  publisher    = {Zenodo},
  doi          = {${PREPRINT_DOI}},
  url          = {${PREPRINT_URL}}
}`
  }
];

// R&D index. Cards marked with an employer come from that role on the CV.
// TODO(Hemanth): add a YEAR row to the spec sheets of the personal projects (not on the CV yet).
// TODO(Hemanth): add ablation results (e.g. with and without TensorRT, per-model accuracy) to PRJ-01 if you
// want them shown; only the CV numbers are used below.
export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: "PRJ-01",
    title: "Sim-to-Real Action Recognition for Human-Robot Collaboration",
    domain: "HRC PERCEPTION",
    context: "Fraunhofer IPA · MSc thesis",
    categories: ["research", "edge"],
    stages: ["sim", "train", "prod"],
    abstract: "Action recognition trained purely on synthetic data from NVIDIA Isaac Sim, then deployed as a real-time ROS 2 perception pipeline on NVIDIA Jetson Orin Nano for industrial human-robot collaboration.",
    kpis: [
      { value: "52 FPS", label: "throughput" },
      { value: "19.2 ms", label: "latency" },
      { value: "74.0%", label: "real-world accuracy" },
      { value: "0.74", label: "macro-F1" }
    ],
    stack: "Jetson Orin Nano · TensorRT · ROS 2 · Isaac Sim · YOLO-Pose · MS-AGCN",
    links: { preprint: { label: "PREPRINT", url: PREPRINT_URL } },
    bibtexKey: "galam_sim2real_hrc",
    caseStudy: {
      problem: [
        "Industrial human-robot collaboration needs real-time human perception: skeleton tracking and action recognition running next to the robot, with interfaces between sensing, inference and downstream robot components.",
        "Real labelled data for domain-specific industrial actions is scarce, so the model is trained purely on synthetic data and evaluated on real samples.",
        "Master's thesis (grade 1.3) at Fraunhofer IPA: \"Domain-Specific Action Recognition for Industrial Human-Robot Collaboration Using Synthetic Data\"."
      ],
      architecture: [
        { title: "Synthetic data", detail: "OmniHRC-Sim: 4,500 samples in NVIDIA Isaac Sim with varied lighting, textures, camera poses and human motion" },
        { title: "Pose", detail: "YOLO-Pose skeleton keypoints" },
        { title: "Action recognition", detail: "MS-AGCN classifier" },
        { title: "Edge inference", detail: "TensorRT on NVIDIA Jetson Orin Nano" },
        { title: "Robot integration", detail: "ROS 2 interfaces to downstream robot components" }
      ],
      benchmarks: [
        {
          caption: "Real-world evaluation (model trained on synthetic data only)",
          columns: ["Test set", "Samples", "Accuracy", "Macro-F1"],
          rows: [["Real recordings, 5 classes", "250 (50 per class)", "74.0%", "0.74"]]
        },
        {
          caption: "Edge deployment",
          columns: ["Target", "Runtime", "Throughput", "Latency"],
          rows: [["NVIDIA Jetson Orin Nano", "TensorRT", "52 FPS", "19.2 ms"]]
        }
      ],
      spec: [
        { key: "ROLE", value: "Research Assistant, ML & Robotics Engineering (part-time)" },
        { key: "YEAR", value: "Jan 2024 – Mar 2026" },
        { key: "TARGET HARDWARE", value: "NVIDIA Jetson Orin Nano" },
        { key: "FRAMEWORK", value: "ROS 2, TensorRT, YOLO-Pose, MS-AGCN" },
        { key: "SIMULATION", value: "NVIDIA Isaac Sim / Omniverse" },
        { key: "LATENCY", value: "19.2 ms" },
        { key: "THROUGHPUT", value: "52 FPS" },
        { key: "ACCURACY", value: "74.0% (real test set)" },
        { key: "DATASET", value: "4,500 synthetic samples" }
      ]
    }
  },
  {
    id: "PRJ-02",
    title: "ProxiHuman: Procedural Human Motion & Synthetic Data",
    domain: "SYNTHETIC DATA",
    context: "Personal project",
    categories: ["research"],
    stages: ["sim"],
    abstract: "Procedural human motion and synthetic data tool. A C++ core with a 27-joint skeleton and bounded inverse kinematics exports temporally sampled USD/JSON joint sequences for Isaac Sim / Omniverse.",
    kpis: [
      { value: "27", label: "joints" },
      { value: "41", label: "actions" },
      { value: "USD / JSON", label: "export" }
    ],
    stack: "C++ · WebAssembly · USD",
    links: { live: { label: "LIVE", url: "https://app.proxihuman-ai.com/synthD/" } },
    caseStudy: {
      problem: [
        "Synthetic data for human-robot collaboration and warehouse scenes needs varied human motion that simulation tools can consume directly."
      ],
      architecture: [
        { title: "Inputs", detail: "Configurable body parameters; 41 HRC and warehouse actions" },
        { title: "Motion core (C++)", detail: "27-joint skeleton with bounded inverse kinematics" },
        { title: "Targets", detail: "Compiled to native and WebAssembly" },
        { title: "Export", detail: "Temporally sampled USD/JSON joint sequences" },
        { title: "Consumers", detail: "NVIDIA Isaac Sim / Omniverse" }
      ],
      benchmarks: [],
      spec: [
        { key: "FRAMEWORK", value: "C++, WebAssembly, USD" },
        { key: "SKELETON", value: "27 joints, bounded IK" },
        { key: "ACTIONS", value: "41 (HRC and warehouse)" },
        { key: "OUTPUT", value: "USD / JSON joint sequences" }
      ]
    }
  },
  {
    id: "PRJ-03",
    title: "Battery Sensor Time Series & Thermal Hotspot Detection",
    domain: "BATTERY ML",
    context: "University of Stuttgart · Institute for Photovoltaics",
    categories: ["research"],
    stages: ["train"],
    abstract: "Research project (grade 1.0): Random Forest and 1D-CNN + LSTM models on battery sensor time series, plus a YOLOv11 pipeline for thermal hotspot detection.",
    kpis: [
      { value: "R² 0.985", label: "regression" },
      { value: "98.13%", label: "classification" }
    ],
    stack: "Random Forest · 1D-CNN + LSTM · YOLOv11",
    links: {},
    caseStudy: {
      problem: [
        "Research project at the Institute for Photovoltaics, University of Stuttgart (grade 1.0; German scale, 1.0 is best).",
        "Model battery sensor time series and detect thermal hotspots in thermal images."
      ],
      architecture: [
        { title: "Battery sensor time series", detail: "Input signals" },
        { title: "Models", detail: "Random Forest and 1D-CNN + LSTM" },
        { title: "Thermal images", detail: "YOLOv11 hotspot detection pipeline" }
      ],
      benchmarks: [
        {
          caption: "Results on battery sensor time series",
          columns: ["Task", "Metric", "Result"],
          rows: [["Regression", "R²", "0.985"], ["Classification", "Accuracy", "98.13%"]]
        }
      ],
      spec: [
        { key: "ROLE", value: "Research project (MSc)" },
        { key: "FRAMEWORK", value: "Random Forest, 1D-CNN + LSTM, YOLOv11" },
        { key: "ACCURACY", value: "98.13% (classification)" }
      ]
    }
  },
  {
    id: "PRJ-04",
    title: "ROS 2 Agentic Navigation for Autonomous Mobile Robots",
    domain: "LLM AGENTS",
    context: "Personal project",
    categories: ["research", "edge"],
    stages: ["prod"],
    abstract: "An LLM translates natural-language mission requests into navigation goals via tool calling, with geofence validation and human-in-the-loop approval before dispatch.",
    kpis: [
      { value: "TOOL CALLING", label: "LLM" },
      { value: "GEOFENCE", label: "validation" },
      { value: "HUMAN-IN-LOOP", label: "approval" }
    ],
    stack: "ROS 2 Humble · Nav2 · slam_toolbox · LLMs",
    links: { code: { label: "CODE", url: "https://github.com/hemanthgalam/ros2_agentic_nav" } },
    caseStudy: {
      problem: [
        "Let operators give mobile robots missions in natural language without letting a language model send unchecked goals to the robot."
      ],
      architecture: [
        { title: "Mission request", detail: "Natural language" },
        { title: "LLM", detail: "Tool calling produces navigation goals" },
        { title: "Geofence validation", detail: "Goals checked against allowed areas" },
        { title: "Human approval", detail: "Human-in-the-loop sign-off before dispatch" },
        { title: "Navigation", detail: "Nav2 with slam_toolbox on ROS 2 Humble" }
      ],
      benchmarks: [],
      spec: [
        { key: "FRAMEWORK", value: "ROS 2 Humble, Nav2, slam_toolbox" },
        { key: "AI", value: "LLM with tool calling" },
        { key: "SAFETY", value: "Geofence validation, human approval" }
      ]
    }
  },
  {
    id: "PRJ-05",
    title: "ROS 2 Multi-Robot Fleet Navigation",
    domain: "MULTI-ROBOT",
    context: "Personal project",
    categories: ["edge"],
    stages: ["prod"],
    abstract: "Namespaced multi-TurtleBot3 fleet with independent Nav2/SLAM stacks and isolated TF trees, plus a dispatcher for task allocation and reassignment of failed missions.",
    kpis: [
      { value: "N × NAV2", label: "independent stacks" },
      { value: "ISOLATED TF", label: "per robot" },
      { value: "REASSIGN", label: "failed missions" }
    ],
    stack: "ROS 2 · Nav2 · SLAM · TurtleBot3",
    links: { code: { label: "CODE", url: "https://github.com/hemanthgalam/ros2_fleet_nav" } },
    caseStudy: {
      problem: [
        "Run several robots side by side without their navigation stacks or transform trees interfering, and keep missions moving when one fails."
      ],
      architecture: [
        { title: "Dispatcher", detail: "Task allocation and reassignment of failed missions" },
        { title: "Per-robot namespace", detail: "Independent Nav2 and SLAM stacks" },
        { title: "Isolated TF trees", detail: "One transform tree per robot" },
        { title: "Fleet", detail: "Multiple TurtleBot3 robots" }
      ],
      benchmarks: [],
      spec: [
        { key: "FRAMEWORK", value: "ROS 2, Nav2, SLAM" },
        { key: "TARGET HARDWARE", value: "TurtleBot3" }
      ]
    }
  },
  {
    id: "PRJ-06",
    title: "Live ROS 2 Telemetry Web Platform",
    domain: "ROBOT TELEMETRY",
    context: "Fraunhofer IPA",
    categories: ["industrial"],
    stages: ["prod"],
    abstract: "Node.js/Angular web platform that streamed live ROS 2 data (skeleton tracking, model outputs) to browsers over WebSockets, with Three.js and D3.js visualisations.",
    kpis: [
      { value: "LIVE", label: "ROS 2 → browser" },
      { value: "WEBSOCKETS", label: "transport" }
    ],
    stack: "Node.js · Angular · WebSockets · Three.js · D3.js · Docker · GitLab CI/CD",
    links: {},
    caseStudy: {
      problem: [
        "Make live perception output from the robot cell visible in a browser: skeleton tracking and model outputs as they are produced."
      ],
      architecture: [
        { title: "ROS 2", detail: "Skeleton tracking and model outputs" },
        { title: "Node.js backend", detail: "Bridges ROS 2 data to clients" },
        { title: "WebSockets", detail: "Live streaming to browsers" },
        { title: "Angular UI", detail: "Three.js and D3.js visualisations" }
      ],
      benchmarks: [],
      spec: [
        { key: "ROLE", value: "Designed and delivered" },
        { key: "YEAR", value: "Jan 2024 – Mar 2026" },
        { key: "FRAMEWORK", value: "Node.js, Angular, Three.js, D3.js" },
        { key: "DELIVERY", value: "Docker, GitLab CI/CD" }
      ]
    }
  },
  {
    id: "PRJ-07",
    title: "Vector-Tile Compression for Faster Map Loading",
    domain: "GEOSPATIAL",
    context: "Rohde & Schwarz GmbH",
    categories: ["industrial", "research"],
    stages: ["sim", "train", "prod"],
    abstract: "JavaScript run-length-encoding package for vector tiles served from MinIO in a MapLibre UI, plus autoencoder compression models trained on a custom vector-tile dataset.",
    kpis: [
      { value: "−40%", label: "map-loading latency" },
      { value: "−60%", label: "tile size (up to)" }
    ],
    stack: "JavaScript · MinIO · MapLibre · Autoencoders",
    links: {},
    caseStudy: {
      problem: [
        "Vector tiles for a map application with custom layers loaded slowly. The Bayerwald Hackathon 2023 prototype (3rd Prize) was the groundwork for this work."
      ],
      architecture: [
        { title: "Tile storage", detail: "Vector tiles served from MinIO" },
        { title: "RLE package", detail: "JavaScript run-length encoding" },
        { title: "Map UI", detail: "MapLibre with custom map layers" },
        { title: "Learned compression", detail: "Autoencoders trained on a custom vector-tile dataset" }
      ],
      benchmarks: [
        {
          caption: "Results",
          columns: ["Approach", "Metric", "Change"],
          rows: [["Run-length encoding", "Map-loading latency", "−40%"], ["Autoencoder compression", "Tile size", "up to −60%"]]
        }
      ],
      spec: [
        { key: "ROLE", value: "Software Engineer Intern" },
        { key: "YEAR", value: "Apr 2023 – Sep 2023" },
        { key: "FRAMEWORK", value: "JavaScript, MapLibre, MinIO" },
        { key: "LATENCY", value: "−40% map loading" }
      ]
    }
  },
  {
    id: "PRJ-08",
    title: "Migrator: Async ETL Platform",
    domain: "DATA PLATFORM",
    context: "Personal project",
    categories: ["industrial"],
    stages: ["sim", "prod"],
    abstract: "Restart-safe job queue and worker pool with adjustable concurrency, back-off retries, cancellation and scheduling, moving data between databases, files and REST APIs.",
    kpis: [
      { value: "121K rows/s", label: "PG → PG" },
      { value: "3.2M rows", label: "32 pipelines" },
      { value: "2.3×", label: "1 → 4 workers" }
    ],
    stack: "Node.js · Express · React · Tailwind · Playwright",
    links: {
      live: { label: "LIVE", url: "https://hemanthgalam.github.io/migrator/" },
      code: { label: "CODE", url: "https://github.com/hemanthgalam/migrator" }
    },
    caseStudy: {
      problem: [
        "Move data between PostgreSQL, MySQL, SQL Server, MongoDB, CSV/JSONL and REST APIs with jobs that survive restarts, and block SQL injection through table names."
      ],
      architecture: [
        { title: "Source connectors", detail: "PostgreSQL, MySQL, SQL Server, MongoDB, CSV/JSONL, REST APIs" },
        { title: "Job queue", detail: "Restart-safe, with scheduling and cancellation" },
        { title: "Worker pool", detail: "Adjustable concurrency, back-off retries" },
        { title: "Transform engine", detail: "Filter, cast, rename, PII masking, dedupe; live preview" },
        { title: "Target connectors", detail: "SQL table names validated against the database" }
      ],
      benchmarks: [
        {
          caption: "Throughput benchmarks",
          columns: ["Scenario", "Volume", "Result"],
          rows: [
            ["32 concurrent pipelines, PostgreSQL → PostgreSQL", "3.2M rows", "up to 121K rows/s"],
            ["Scaling from 1 to 4 workers", "—", "2.3× speed-up"],
            ["CPU-bound file pipelines", "—", "above 210K rows/s"]
          ],
          optimalRow: 2
        }
      ],
      spec: [
        { key: "FRAMEWORK", value: "Node.js, Express, React, Tailwind" },
        { key: "TESTING", value: "Playwright" },
        { key: "THROUGHPUT", value: "up to 121K rows/s (PG → PG); above 210K rows/s (files)" }
      ]
    }
  },
  {
    id: "PRJ-09",
    title: "Event-Driven Alerting for an M&A Virtual Data Room",
    domain: "EVENT-DRIVEN",
    context: "SS&C Intralinks (via Ensar Solutions)",
    categories: ["industrial"],
    stages: ["prod"],
    abstract: "RabbitMQ event-driven alerting with idempotent consumers and retry queues for VIA V2, an M&A virtual data room used by global banks and insurers, plus an Oracle to MongoDB metadata migration.",
    kpis: [
      { value: "~80,000", label: "alerts / day" },
      { value: "250,000+", label: "users migrated" }
    ],
    stack: "Node.js · TypeScript · RabbitMQ · MongoDB · AWS CloudWatch · Splunk · Dynatrace",
    links: {},
    caseStudy: {
      problem: [
        "Deliver nearly 80,000 alerts a day reliably on an ISO 27701- and SOC 2-certified platform, and keep document and permission updates consistent."
      ],
      architecture: [
        { title: "Microservices", detail: "Node.js/TypeScript services for VIA V2" },
        { title: "RabbitMQ", detail: "Event-driven alerting" },
        { title: "Consumers", detail: "Idempotent, with retry queues" },
        { title: "MongoDB", detail: "Transactional REST API middleware; aggregation pipelines and compound indexes" },
        { title: "Monitoring", detail: "AWS CloudWatch, Splunk, Dynatrace" }
      ],
      benchmarks: [
        {
          caption: "Scale",
          columns: ["Workload", "Volume"],
          rows: [["Alerts processed", "nearly 80,000 a day"], ["Metadata migration, Oracle → MongoDB", "over 250,000 users"]]
        }
      ],
      spec: [
        { key: "ROLE", value: "Backend Engineer (part-time)" },
        { key: "YEAR", value: "Nov 2023 – Present" },
        { key: "FRAMEWORK", value: "Node.js, TypeScript, RabbitMQ, MongoDB" },
        { key: "SECURITY", value: "JWT-based MFA, RBAC" },
        { key: "THROUGHPUT", value: "nearly 80,000 alerts a day" }
      ]
    }
  },
  {
    id: "PRJ-10",
    title: "Access Management & 300+ TB Cloud Migration",
    domain: "DATA MIGRATION",
    context: "Ensar Solutions Pvt. Ltd.",
    categories: ["industrial"],
    stages: ["sim", "prod"],
    abstract: "Access-management backend for 200,000+ daily active users across 40+ REST APIs, and an asynchronous Argo Workflows pipeline migrating 300+ TB from NFS to AWS across multiple data centres.",
    kpis: [
      { value: "300+ TB", label: "NFS → AWS" },
      { value: "200,000+", label: "daily active users" },
      { value: "40+", label: "REST APIs" },
      { value: "95%", label: "test coverage" }
    ],
    stack: "REST · Argo Workflows · AWS · RabbitMQ · Jest",
    links: {},
    caseStudy: {
      problem: [
        "Serve access management for 200,000+ daily active users and move 300+ TB of files from NFS to AWS across multiple data centres, keeping database updates and message processing consistent."
      ],
      architecture: [
        { title: "NFS", detail: "Source file storage across data centres" },
        { title: "Argo Workflows", detail: "Asynchronous migration pipeline" },
        { title: "AWS", detail: "Target storage" },
        { title: "RabbitMQ", detail: "Inbox and Outbox patterns for consistent updates" }
      ],
      benchmarks: [
        {
          caption: "Scale",
          columns: ["Workload", "Volume"],
          rows: [["File migration, NFS → AWS", "300+ TB"], ["Access-management users", "200,000+ daily active"], ["REST APIs", "40+"], ["Test coverage (Jest)", "95%"]]
        }
      ],
      spec: [
        { key: "ROLE", value: "Software Engineer" },
        { key: "YEAR", value: "Dec 2020 – Apr 2023" },
        { key: "FRAMEWORK", value: "Argo Workflows, RabbitMQ, Jest" },
        { key: "THROUGHPUT", value: "300+ TB migrated" }
      ]
    }
  },
  {
    id: "PRJ-11",
    title: "SprintOps: Developer Tooling",
    domain: "DEV TOOLING",
    context: "Personal project",
    categories: ["industrial"],
    stages: ["prod"],
    abstract: "Desktop developer tooling with multi-LLM routing, AST-based static analysis, Jira integration and automated architecture diagrams.",
    kpis: [
      { value: "MULTI-LLM", label: "routing" },
      { value: "AST", label: "static analysis" }
    ],
    stack: "Node.js · TypeScript · Electron",
    links: {
      live: { label: "LIVE", url: "https://hemanthgalam.github.io/sprintOps/" },
      code: { label: "CODE", url: "https://github.com/hemanthgalam/sprintOps" }
    },
    caseStudy: {
      problem: [
        "Bring LLM routing, static analysis, Jira and architecture diagrams into one desktop tool."
      ],
      architecture: [
        { title: "Multi-LLM routing", detail: "Routing across multiple LLMs" },
        { title: "Static analysis", detail: "AST-based" },
        { title: "Jira integration", detail: "Issue tracking" },
        { title: "Architecture diagrams", detail: "Generated automatically" }
      ],
      benchmarks: [],
      spec: [
        { key: "FRAMEWORK", value: "Node.js, TypeScript, Electron" }
      ]
    }
  }
];

export const WORK_HISTORY: WorkExperience[] = [
  {
    role: "Backend Engineer (part-time)",
    company: "SS&C Intralinks (via Ensar Solutions)",
    location: "Remote, Germany",
    period: "Nov 2023 – Present",
    description: [
      "Develop Node.js/TypeScript microservices for VIA V2, an M&A virtual data room used by global banks and insurers.",
      "Designed RabbitMQ event-driven alerting with idempotent consumers and retry queues for nearly 80,000 alerts a day.",
      "Implemented JWT-based MFA and RBAC for workspace access on an ISO 27701- and SOC 2-certified platform.",
      "Built transactional Node.js REST API middleware on MongoDB for consistent document and permission updates.",
      "Built a metadata migration service moving records from Oracle to MongoDB for over 250,000 users.",
      "Optimised MongoDB aggregation pipelines and compound indexes to reduce API latency.",
      "Led API design and documentation supporting integration and onboarding of global enterprise customers.",
      "Monitor production services with AWS CloudWatch, Splunk and Dynatrace.",
      "Use GitHub Copilot and Claude for test generation, scaffolding and pull-request reviews in a Scrum team, with every change reviewed and tested."
    ]
  },
  {
    role: "Research Assistant, ML & Robotics Engineering (part-time)",
    company: "Fraunhofer IPA",
    location: "Stuttgart, Germany",
    period: "Jan 2024 – Mar 2026",
    description: [
      "Designed and deployed a ROS 2 perception pipeline on NVIDIA Jetson Orin Nano for real-time human perception in industrial human-robot collaboration, including the interfaces between sensing, inference and downstream robot components.",
      "Optimised inference with TensorRT to 52 FPS (19.2 ms latency).",
      "Built OmniHRC-Sim: 4,500 synthetic samples in NVIDIA Isaac Sim with procedurally varied lighting, textures, camera poses and human motion.",
      "Trained a YOLO-Pose + MS-AGCN action-recognition model purely on synthetic data: 74.0% accuracy and 0.74 macro-F1 on 250 real test samples (50 per class).",
      "Benchmarked skeleton-tracking, gaze-estimation and action-recognition models on accuracy and runtime to select architectures for deployment.",
      "Evaluated the vision-language-action model OpenVLA on edge hardware.",
      "Calibrated Intel RealSense depth cameras and a lidar sensor for point-cloud mapping; worked on UR10e arm teleoperation.",
      "Designed and delivered a Node.js/Angular web platform that streamed live ROS 2 data (skeleton tracking, model outputs) to browsers over WebSockets, with Three.js and D3.js visualisations; containerised with Docker, shipped via GitLab CI/CD.",
      "Simulation tools used: Isaac Sim / Omniverse, Gazebo, MuJoCo."
    ]
  },
  {
    role: "Software Engineer Intern",
    company: "Rohde & Schwarz GmbH",
    location: "Munich, Germany",
    period: "Apr 2023 – Sep 2023",
    description: [
      "Developed a JavaScript run-length-encoding package for vector tiles served from MinIO, cutting map-loading latency by 40% in a MapLibre UI with custom map layers.",
      "Built a custom vector-tile dataset and trained autoencoder compression models, reducing tile size by up to 60%."
    ]
  },
  {
    role: "Software Engineer",
    company: "Ensar Solutions Pvt. Ltd.",
    location: "Hyderabad, India",
    period: "Dec 2020 – Apr 2023",
    description: [
      "Designed an access-management backend supporting 200,000+ daily active users across 40+ REST APIs.",
      "Built an asynchronous Argo Workflows pipeline migrating 300+ TB from NFS to AWS across multiple data centres.",
      "Implemented Inbox and Outbox patterns on RabbitMQ for consistent database updates and message processing.",
      "Maintained 95% test coverage with Jest in an Agile/Scrum team."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "MSc Electrical Engineering",
    institution: "University of Stuttgart",
    period: "Oct 2022 – Aug 2026",
    details: [
      "Specialisation: Machine Learning and Deep Learning.",
      "Master's thesis (grade 1.3), at Fraunhofer IPA: \"Domain-Specific Action Recognition for Industrial Human-Robot Collaboration Using Synthetic Data\".",
      "Research project (grade 1.0), Institute for Photovoltaics: Random Forest and 1D-CNN + LSTM models on battery sensor time series (R² = 0.985, 98.13% classification accuracy) and a YOLOv11 thermal hotspot detection pipeline."
    ],
    note: "German grading scale: 1.0 is best."
  },
  {
    degree: "B.Tech Electrical and Electronics Engineering",
    institution: "QIS College of Engineering and Technology (JNTU Kakinada)",
    period: "Jul 2017 – Jul 2021",
    details: [
      "CGPA 8.66/10, First Class with Distinction.",
      "Bachelor's project (grade O, 10/10): led a team of four building a Raspberry Pi system that monitors a three-phase supply and sends SMS alerts through a GSM module within one minute of a fault."
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "2nd Prize",
    event: "sustainATHON Stuttgart 2023",
    location: "Stuttgart, Germany",
    description: "AI repair-assistance chatbot for consumer electronics with a community platform for reusable spare parts."
  },
  {
    title: "3rd Prize",
    event: "Bayerwald Hackathon 2023",
    location: "Deggendorf, Germany",
    description: "Run-length-encoding prototype for faster vector-tile map loading, the groundwork for my Rohde & Schwarz work."
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  { category: "Languages", items: ["TypeScript", "JavaScript", "Python", "C++"] },
  { category: "Backend", items: ["Node.js", "Express", "FastAPI", "REST", "WebSockets", "OpenAPI"] },
  { category: "Data & messaging", items: ["PostgreSQL", "MongoDB", "Redis", "RabbitMQ", "MinIO", "AWS S3"] },
  { category: "Cloud & delivery", items: ["AWS (Lambda, S3, RDS)", "Docker", "Kubernetes", "Argo Workflows", "Jenkins", "GitLab CI/CD", "Linux", "Git"] },
  { category: "Observability", items: ["CloudWatch", "Splunk", "Dynatrace", "Prometheus", "Grafana"] },
  { category: "Security", items: ["OAuth2", "JWT", "MFA", "RBAC", "OWASP"] },
  { category: "Frontend", items: ["React", "Angular", "Tailwind", "Three.js", "D3.js"] },
  { category: "Robotics", items: ["ROS 2", "C++ ROS 2 API", "Nav2", "slam_toolbox", "TF", "SLAM", "UR10e"] },
  { category: "Perception & ML", items: ["PyTorch", "TensorFlow", "TensorRT", "YOLO / YOLO-Pose", "GCNs", "Transformers", "CNNs", "LSTMs"] },
  { category: "Simulation & synthetic data", items: ["NVIDIA Isaac Sim / Omniverse", "Gazebo", "MuJoCo", "USD", "Domain randomisation", "Sim-to-real"] },
  { category: "Hardware", items: ["NVIDIA Jetson Orin Nano", "Intel RealSense", "Lidar", "Raspberry Pi", "Soldering"] },
  { category: "AI tooling", items: ["LLM APIs and tool calling", "Multi-LLM routing", "GitHub Copilot", "Claude"] }
];
