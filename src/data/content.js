import resumePdf from "../Mudassir_Farooqui.pdf";

/**
 * Single source of truth for all portfolio copy/links.
 * Every fact here is real content sourced from Master_Resume.pdf —
 * nothing invented. Add real values (e.g. `meta.location`) as they
 * become available; UI only renders fields that are present.
 */
export const DATA = {
  meta: {
    firstName: "Mudassir",
    lastName: "Farooqui",
    role: "Software & Data Engineer",
    eyebrow: "Software · Data · AI",
    tagline:
      "Enterprise data pipelines at DuPont. LLM and computer-vision systems at ASU. Production-grade software that ships.",
    location: "Tempe, AZ",
    availability: "Available December 2026",
  },

  contact: {
    email: "danishfarooqui57@gmail.com",
    linkedin: "https://linkedin.com/in/mudassirfarooqui",
    github: "https://github.com/MrDanIce",
    resume: resumePdf,
  },

  about: {
    stats: [
      { n: "2", l: "Years at DuPont" },
      { n: "100+", l: "Data Products Shipped" },
      { n: "25", l: "Yrs Enterprise Data Unified" },
      { n: "86.8%", l: "ML Model Accuracy" },
      { n: "45K", l: "FDA Records Processed" },
    ],
    paragraph:
      "Two years at DuPont engineering enterprise-grade data pipelines on Azure — consolidating three enterprise systems into a governed Databricks lakehouse, processing billions of records daily across 100+ data products, and keeping data flowing through an $11B corporate divestiture without interruption. Now at ASU completing an MS in Software Engineering: leading infrastructure and building the model-serving service for a sponsored capstone computer-vision pipeline, packaging reproducible scientific workloads for ASU's Sol supercomputer, shipping LLM-powered systems, and running a self-hosted Kubernetes homelab on the side. I care about data quality, system reliability, and software that actually ships.",
  },

  // Large editorial "positioning statement" — the words are honest
  // characterizations grounded in the real work described in `about`
  // and `experience` (CI/CD + data-quality discipline → reliable;
  // enterprise-scale pipelines → scalable; validated ML methodology →
  // rigorous), not invented marketing claims.
  statement: {
    lead: "Focused on building software that is",
    words: ["Reliable", "Scalable", "Rigorous"],
  },

  experience: [
    {
      company: "Arizona State University — Enterprise Technology",
      role: "Deskside Support Assistant (Student Worker III)",
      period: "Jun 2025 – Present",
      bullets: [
        "Automated post-image provisioning with PowerShell and authored Group Policy Objects enforcing configuration and security standards across university-managed Windows devices.",
        "Deployed and maintained standardized images across Windows and macOS fleets via JAMF and SCCM, and administered Active Directory, Duo MFA enrollment, and Intune compliance policies.",
        "Serve as the senior student team member — onboarding and mentoring newer staff — while leading device imaging and onsite support for a new HIDA service-partnership client.",
        "Resolve hardware, software, and TCP/IP networking issues across a multi-platform environment, escalating only when issues exceed deskside-level scope.",
      ],
    },
    {
      company: "Arizona State University",
      role: "MS Software Engineering · Currently enrolled",
      period: "Jan 2025 – Dec 2026",
      bullets: [
        "Coursework spans software engineering, human-computer interaction, and machine learning, across algorithms, distributed systems, and database systems.",
      ],
      isEducation: true,
    },
    {
      company: "DuPont",
      role: "Software Engineer – Data Services",
      period: "Aug 2022 – Aug 2024",
      bullets: [
        "Consolidated 3 enterprise source systems (SAP BW, SAP HANA, MSSQL) into a single governed Azure data lake, unifying 25 years of enterprise records for cross-functional reporting.",
        "Engineered Python/PySpark pipelines on autoscaled Azure Databricks clusters, processing billions of records daily across 100+ data products in a Medallion-architected Delta Lake.",
        "Designed versioned SQL schemas and data contracts, and built automated pytest + Azure DevOps/GitHub Actions CI/CD suites that caught schema and data-quality regressions before production.",
        "Kept production data flowing without interruption throughout DuPont's ~$11B Mobility & Materials divestiture to Celanese, migrating and segregating enterprise data assets between the separating companies.",
        "Promoted one internal job level (L13 → L12) for increased scope; trained and onboarded 2 new hires over ~6 months.",
      ],
    },
    {
      company: "DuPont",
      role: "Power BI Developer Intern",
      period: "Jan 2022 – Jul 2022",
      bullets: [
        "Built self-service Power BI dashboards using DAX, Power Query/M, and T-SQL, surfacing operational KPIs across multiple business functions.",
        "Refactored DAX measures, semantic models, and Power Query transformations, reducing dashboard load times and eliminating calculation errors in production reports.",
        "Wrote and documented custom SQL queries in SSMS for ad-hoc stakeholder requests, prioritizing reproducibility.",
        "Regression-tested Power BI and SQL pipelines after every data update, validating source-to-target mappings before release.",
      ],
    },
    {
      company: "Jawaharlal Nehru Technological University",
      role: "B.Tech, Computer Science Engineering",
      period: "Jul 2018 – Jun 2022",
      bullets: [],
      isEducation: true,
    },
  ],

  projects: [
    {
      slug: "mep-drawing-intelligence",
      name: "MEP Drawing Intelligence",
      sub: "Computer Vision Pipeline for Construction Drawings",
      year: "2026",
      category: "Computer Vision / Capstone",
      period: "Fall 2026",
      stack: ["Python", "YOLO26", "FastAPI", "PostgreSQL", "CVAT", "GitHub Actions", "React"],
      accent: "#FF9F4D",
      bullets: [
        "Leading infrastructure and DevOps for a 5-person SER 517 capstone sponsored by Auto BIM Route, building a YOLO-based computer-vision pipeline to extract MEP symbols from construction drawings.",
        "Built the model-serving microservice in FastAPI: it wraps the trained YOLO26 detector, runs tiled inference on 200-dpi drawing pages, and refuses to serve a model whose classes don't match the 235-symbol taxonomy.",
        "Set up the GitHub repo, branching strategy, and a GitHub Actions CI/CD pipeline running automated tests on every push and pull request.",
        "Secured GPU compute on ASU's Sol supercomputer for model training and led Sprint 0 requirements work, writing user stories and the initial product backlog.",
      ],
      details: {
        overview:
          "The sponsor wants quantity takeoffs from MEP (mechanical, electrical, plumbing) drawings: a count of every light, outlet and panel symbol on a drawing PDF. The team labels symbols in CVAT, trains a YOLO26 detector on 1024-px tiles of pages rendered at 200 dpi, and serves it behind a web app.",
        sections: [
          {
            heading: "Architecture",
            items: [
              "React frontend for uploading drawings and reviewing them page by page.",
              "A FastAPI CRUD service that owns uploads, renders each PDF page at 200 dpi, tracks job state and stores everything in PostgreSQL.",
              "A separate, stateless model service that loads the trained weights once and returns detections for one page image per request.",
            ],
          },
          {
            heading: "My part: the model service",
            items: [
              "Two endpoints from the team's OpenAPI contract: POST /internal/detect (page image in, symbol boxes out) and GET /internal/health (model version, device, class count and a class-list checksum).",
              "Reuses the team's existing tiling and cross-tile NMS code instead of reimplementing it, so serving and evaluation cannot drift apart.",
              "Fails loudly: if the weights are missing or were trained on a different taxonomy, health returns 503 instead of serving wrong answers, and the checksum lets both services confirm they share one class list.",
              "Clips every box to the page and maps 0-based model indices to the taxonomy's 1-based class IDs.",
              "Processes a full 8400 × 6000 px drawing in about 10 seconds on an Apple-silicon GPU.",
              "Tested with a fake model and a stub predictor, so CI runs the whole suite with no GPU, PyTorch or weights.",
            ],
          },
        ],
      },
    },
    {
      slug: "hpc-scientific-packaging",
      name: "HPC Scientific Packaging",
      sub: "Reproducible RDKit Workload on Slurm, Apptainer & Lmod",
      year: "2026",
      category: "HPC / DevOps",
      period: "Nov 2026",
      stack: ["Slurm", "Apptainer", "conda", "Lmod", "GitHub Actions", "Python", "RDKit"],
      accent: "#F2C14E",
      bullets: [
        "Packaged a cheminformatics workload (12 RDKit molecular descriptors over the ChEMBL 37 database) so it runs identically everywhere: a checksum-pinned conda environment, an Apptainer container, Slurm batch and array jobs, and an Lmod module.",
        "Ran the full 2,897,819-molecule dataset on ASU's Sol supercomputer as an 8-task Slurm job array plus a dependency-gated merge job, sizing CPU, memory and time requests from measured test runs.",
        "Showed byte-identical output (SHA-256) across an aarch64 VM, x86_64 GitHub Actions CI and Sol.",
      ],
      details: {
        overview:
          "One scientific workload, packaged the way an HPC center would ship it: computing 12 molecular descriptors (molecular weight, logP, TPSA, QED, ring counts and more) for every compound in the public ChEMBL 37 release. Developed on a single-node Slurm test VM, built and smoke-tested in GitHub Actions, then run at full scale on ASU's Sol supercomputer.",
        sections: [
          {
            heading: "What's in it",
            items: [
              "A conda environment with lock files for x86_64 and aarch64, every package pinned by file and checksum.",
              "An Apptainer container built from those lock files, with the unit tests running inside the image at build time.",
              "Slurm single-job, job-array and merge scripts; the merge only runs if every array task succeeds.",
              "An Lmod module that puts the containerized tool on the path, plus a GitHub Actions workflow that builds the x86_64 image and smoke-tests it.",
            ],
          },
          {
            heading: "Results",
            items: [
              "Full ChEMBL 37 on Sol: 2,897,819 molecules in about 1 hour as 8 array tasks (2 at a time, the account's limit) plus a 20-second merge; 15 molecules RDKit could not parse were recorded, not fatal.",
              "200,000-molecule subset on the 4-CPU test VM: the job array finished in 99 s versus 320 s as a single job, about 3.2× faster, with byte-identical output.",
              "Failure test: when one array task failed, Slurm cancelled the merge job instead of producing a partial result.",
              "Every number in the repository is a real measurement labeled with the machine it came from, and real errors are logged with causes and fixes in a troubleshooting guide.",
            ],
          },
        ],
        links: [{ label: "GitHub repository", href: "https://github.com/MrDanIce/hpc-scientific-packaging" }],
      },
    },
    {
      slug: "terraform-azure",
      name: "Terraform on Azure",
      sub: "Infrastructure as Code with Plan-on-PR",
      year: "2026",
      category: "Cloud / IaC",
      period: "Nov 2026",
      stack: ["Terraform", "Azure", "GitHub Actions", "OIDC", "Azure Monitor"],
      accent: "#5AA9FF",
      bullets: [
        "Provisioned an Azure VM, private network (no public IP), storage account, and CPU alerting with Terraform, using remote state and a budget alert created before anything else.",
        "Every pull request runs fmt, validate, and plan in GitHub Actions under a read-only CI identity; applies stay manual and deliberate.",
        "Proved repeatability: applied from a clean clone with no drift, destroyed twice cleanly, and load-tested the CPU alert, which fired 446 seconds after the load started.",
      ],
      details: {
        overview:
          "A small but complete Azure environment defined in Terraform, with the guardrails a team would expect: remote state, a read-only CI identity that can plan but never apply, cost controls set up first, and recorded evidence for every claim.",
        sections: [
          {
            heading: "How it's built",
            items: [
              "A run-once bootstrap stack creates the budget alert, the remote-state storage account, and the read-only identity GitHub Actions uses.",
              "The main stack provisions a resource group, VNet and subnet, a network interface with no public IP, an Ubuntu VM, a storage account, and an email action group with a CPU alert.",
              "Every taggable resource carries a project tag, and the README documents the order to destroy things in so state is never orphaned.",
            ],
          },
          {
            heading: "Results",
            items: [
              "Bootstrap apply: 10 resources added. Infra apply: 9 added, then 9 added again from a clean clone with no drift.",
              "Infra destroyed twice, 9 resources each time.",
              "6 of 6 pull requests passed the format, validate, and plan checks.",
              "With no public IP, CPU load was started through the Azure control plane (az vm run-command); the alert fired 446 seconds later.",
            ],
          },
        ],
        links: [{ label: "GitHub repository", href: "https://github.com/MrDanIce/lab1-terraform-azure" }],
      },
    },
    {
      slug: "focusflow",
      name: "FocusFlow",
      sub: "LLM-Powered Agentic Nudging System",
      year: "2026",
      category: "AI / Full-Stack",
      period: "Spring 2026",
      stack: ["Next.js", "FastAPI", "PostgreSQL", "OpenAI API", "GPT-4o-mini"],
      accent: "#4D9EFF",
      bullets: [
        "Co-authored a SER 594 capstone paper on a 4-person team; built the FastAPI backend and PostgreSQL data layer powering a browser-based agent that nudges users away from digital distraction.",
        "Owned the GPT-4o-mini integration end-to-end, including a fault-tolerant fallback to template-based nudges when the API call failed or timed out.",
        "Validated in a 26-participant study: 56% preferred AI-generated nudges, a 57.4% engagement rate, and a 4.56/5 personalization score.",
      ],
    },
    {
      slug: "homelab-observability",
      name: "Homelab Observability Platform",
      sub: '"solomon" — Self-Hosted Infrastructure & Monitoring Stack',
      year: "2026",
      category: "DevOps / Infrastructure",
      period: "Jan 2026 – Present",
      stack: ["Docker", "k3s", "Tailscale", "Prometheus", "Grafana", "Caddy"],
      accent: "#A78BFA",
      bullets: [
        "Designed and operate a self-hosted homelab running 9 applications — Immich, Nextcloud, Paperless-ngx, and more — as independent Docker Compose projects with persistent storage.",
        "Built a zero-trust network overlay with Tailscale (MagicDNS, per-app sidecar identities) and layered Google OAuth in front of Immich via Caddy and oauth2-proxy.",
        "Introduced a parallel k3s cluster running Prometheus/Grafana monitoring with alert rules for disk, memory, pod, and VPN failures; diagnosed a live networking incident by isolating the fault layer-by-layer.",
      ],
    },
    {
      slug: "self-hosted-llm-platform",
      name: "Self-Hosted LLM Platform",
      sub: "Private, ChatGPT-Style Local AI Platform",
      year: "2025–26",
      category: "AI / Infrastructure",
      period: "Sept 2025 – Feb 2026",
      stack: ["Docker", "Ollama", "Open WebUI", "Cloudflare Tunnel"],
      accent: "#4DD9E8",
      bullets: [
        "Self-hosted multiple open-weight LLMs (Qwen, Gemma, DeepSeek, GPT-OSS) behind a containerized Open WebUI, giving a ChatGPT-style interface with zero third-party data exposure.",
        "Exposed the platform securely via a Cloudflare Tunnel reverse proxy, avoiding open inbound firewall ports.",
        "Currently extending the deployment toward Kubernetes-based orchestration as a learning exercise.",
      ],
    },
    {
      slug: "fda-recall-classifier",
      name: "FDA Recall Classifier",
      sub: "ML Severity Classification Pipeline",
      year: "2026",
      category: "Machine Learning",
      period: "Spring 2026",
      stack: ["Python", "scikit-learn", "pandas", "NumPy", "Random Forest", "openFDA API"],
      accent: "#00E5B4",
      bullets: [
        "End-to-end ML pipeline on ~45,000 harmonized openFDA enforcement records spanning food, drug, and device domains.",
        "Benchmarked a 300-tree Random Forest against five model configurations, achieving 86.8% accuracy, 0.741 macro-F1, and 0.937 precision on Class I recalls.",
        "Validated three preregistered feature hypotheses through single-feature and pairwise probability analysis.",
      ],
    },
    {
      slug: "qahwa",
      name: "Qahwa",
      sub: "Interpreter for an Experimental Programming Language",
      year: "2025",
      category: "Programming Languages",
      period: "Fall 2025",
      stack: ["Java", "ANTLR 4", "EBNF"],
      accent: "#C8A27A",
      bullets: [
        "Built a small interpreted language on a 4-person SER 502 team: an EBNF grammar translated to ANTLR 4, with a visitor-based evaluator split into arithmetic, logical, variable, control-flow, and I/O handlers.",
        "Implemented the I/O handler (print, input, and input as an expression), extending the grammar and wiring it into the evaluator.",
        "Added a --tree flag that prints the parse tree as an S-expression before execution, and rebuilt the release JAR with all features.",
      ],
    },
    {
      slug: "sign-language-translator",
      name: "Sign Language Translator",
      sub: "Real-Time ASL Recognition with CNNs",
      year: "2022",
      category: "Computer Vision / Deep Learning",
      period: "2022",
      stack: ["Python", "TensorFlow", "Keras", "OpenCV"],
      accent: "#FF6FA5",
      bullets: [
        "Designed and trained a custom 4-layer CNN on 87,000 labeled images across 29 American Sign Language gesture classes.",
        "Built an object-oriented preprocessing pipeline (224×224 resize, one-hot encoding, stratified 80/20 split) and tuned kernel size, pooling stride, and the Adam optimizer.",
        "Integrated the trained model into a real-time OpenCV inference loop with no perceptible lag across devices.",
      ],
    },
  ],

  skills: {
    Languages: ["Python", "SQL", "T-SQL", "PySpark", "JavaScript", "TypeScript", "Java", "PowerShell", "HTML/CSS", "DAX", "M Language"],
    Frameworks: [
      "FastAPI",
      "Django",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "pandas",
      "NumPy",
      "scikit-learn",
      "TensorFlow",
      "Keras",
      "OpenCV",
      "RDKit",
    ],
    "Data & Cloud": [
      "Azure",
      "Azure Data Factory",
      "Databricks",
      "Delta Lake",
      "PostgreSQL",
      "MSSQL",
      "MongoDB",
      "Redis",
      "Power BI",
      "Tableau",
    ],
    "DevOps & Infra": [
      "Git",
      "Terraform",
      "GitHub Actions",
      "Azure DevOps",
      "CI/CD",
      "pytest",
      "Docker",
      "Kubernetes (k3s)",
      "Slurm",
      "Apptainer",
      "Lmod",
      "conda",
      "Tailscale",
      "Prometheus",
      "Grafana",
      "REST APIs",
      "Agile",
    ],
    "AI & ML": [
      "OpenAI API",
      "GPT-4o-mini",
      "Prompt Engineering",
      "LLM Evaluation",
      "Random Forest",
      "CNNs",
      "YOLO",
      "CVAT",
      "Q-Learning",
    ],
  },
};

export function findProject(slug) {
  return DATA.projects.find((p) => p.slug === slug);
}

export const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
