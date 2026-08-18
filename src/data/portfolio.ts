import energyImg from "@/assets/project-energy.jpg";
import cloudImg from "@/assets/project-cloud.jpg";
import textureImg from "@/assets/texture-process.jpg";

export const profile = {
  name: "Mapati Lalit Krishna",
  shortName: "Lalit Krishna",
  initials: "LK",
  title: "AI-Native Engineer & Technology Mentor",
  location: "Vijayawada, India",
  email: "2300033683cseh2@gmail.com",
  phone: "+91 7847958518",
  // Placeholder: replace with the real profile URLs.
  links: [
    { label: "LinkedIn", href: "https://linkedin.com", placeholder: true },
    { label: "GitHub", href: "https://github.com", placeholder: true },
    { label: "Email", href: "mailto:2300033683cseh2@gmail.com", placeholder: false },
  ],
  headline: {
    lead: "I build",
    highlight: "AI-native systems",
    tail: "that make complex technology understandable, reliable, and useful.",
  },
  summary:
    "Computer Science & Engineering undergraduate (B.Tech, KL University, 2027) working at the intersection of applied AI, cloud automation and full-stack engineering — and teaching it as I go. I turn research ideas into working systems, and working systems into explanations people actually get.",
  availability: "Available for internships, research collaborations and mentoring.",
  education: {
    school: "KL University",
    degree: "B.Tech — Computer Science and Engineering",
    detail: "CGPA 8.72 · Expected May 2027",
  },
  skillGroups: [
    { label: "Programming", items: ["Python", "Java", "C"] },
    {
      label: "AI / ML",
      items: [
        "Machine Learning Fundamentals",
        "Q-Learning",
        "Data Analysis",
        "Optimization",
        "AI Problem Solving",
      ],
    },
    {
      label: "Core CS",
      items: [
        "Data Structures & Algorithms",
        "OOP",
        "Complexity Analysis",
        "Operating Systems",
        "Computer Networks",
        "DBMS",
      ],
    },
    {
      label: "Web",
      items: ["React.js", "Node.js", "Express.js", "REST APIs", "HTML", "CSS"],
    },
    { label: "Databases", items: ["MySQL", "MongoDB", "SQL"] },
    {
      label: "Cloud & DevOps",
      items: ["AWS", "EC2", "CloudWatch", "Docker", "Git", "GitHub", "CI/CD"],
    },
    { label: "Tools", items: ["VS Code", "Postman"] },
  ],
} as const;

export type Project = {
  slug: string;
  name: string;
  client: string;
  category: string;
  year: string;
  oneLiner: string;
  image: string;
  layout: "wide" | "tall" | "half";
  summary: string;
  challenge: string;
  approach: string;
  process: { title: string; body: string }[];
  solution: string;
  tools: string[];
  outcome: string[];
  metrics: { value: string; label: string; note?: string }[];
};

export const projects: Project[] = [
  {
    slug: "hybrid-vehicle-energy-management",
    name: "Hybrid Vehicle Energy Management",
    client: "Academic research project · KL University",
    category: "AI / ML Research",
    year: "2025",
    oneLiner:
      "Comparing rule-based control, model predictive control and Q-Learning for hybrid power-source decisions.",
    image: energyImg,
    layout: "wide",
    summary:
      "A research study of intelligent energy management strategies for hybrid vehicles, using standardized driving-cycle simulations to compare a rule-based strategy, model predictive control and Q-Learning on the same problem: which power source should the vehicle use, right now?",
    challenge:
      "A hybrid powertrain has to choose continuously between engine and battery under constantly changing driving conditions. Classical rule-based logic is predictable but rigid, while optimization-heavy control is expensive to run. The open question was how a learning-based agent compares with these established strategies when they are evaluated on identical driving cycles.",
    approach:
      "I framed power-source selection as a sequential decision problem and applied Q-Learning concepts so the agent could learn a policy from the consequences of its own decisions. To keep the comparison honest, all three strategies — rule-based, model predictive control and Q-Learning — were evaluated on standardized driving-cycle simulations with the same evaluation metrics.",
    process: [
      {
        title: "Framing the problem",
        body: "Broke hybrid energy management down into states, actions and rewards so learning-based and classical control could be compared on the same terms.",
      },
      {
        title: "Implementing the strategies",
        body: "Studied and set up the rule-based strategy, model predictive control and a Q-Learning agent for power-source management.",
      },
      {
        title: "Driving-cycle simulation",
        body: "Ran standardized driving cycles so every strategy faced the same sequence of conditions and demand profiles.",
      },
      {
        title: "Comparative analysis",
        body: "Measured fuel efficiency, energy consumption, battery state-of-charge and CO₂ emissions, then interpreted results to identify which strategies were genuinely effective.",
      },
    ],
    solution:
      "A comparative evaluation of three energy-management strategies with a shared metric set — fuel efficiency, energy consumption, battery state-of-charge and CO₂ emissions — plus an interpretation of where a Q-Learning policy behaves differently from rule-based and predictive control.",
    tools: ["Python", "Q-Learning", "Model Predictive Control", "Data Analysis", "Optimization"],
    outcome: [
      "Identified effective energy management strategies through standardized driving-cycle comparison.",
      "Demonstrated how Q-Learning can support intelligent power-source decisions under changing driving conditions.",
      "Produced an interpretable analysis across fuel efficiency, energy use, battery state-of-charge and emissions.",
    ],
    metrics: [
      { value: "3", label: "Strategies compared", note: "Rule-based · MPC · Q-Learning" },
      { value: "4", label: "Evaluation metrics", note: "Fuel · Energy · SoC · CO₂" },
      { value: "Q-Learning", label: "Learning method applied" },
    ],
  },
  {
    slug: "cloud-resource-monitoring-autoscaling",
    name: "Smart Cloud Resource Monitoring & Auto-Scaling",
    client: "Self-directed engineering project",
    category: "Cloud · DevOps · Automation",
    year: "2025",
    oneLiner:
      "AWS-based monitoring with automated recovery and scaling workflows driven by live utilization data.",
    image: cloudImg,
    layout: "wide",
    summary:
      "A cloud monitoring and automation system built on AWS EC2, CloudWatch and Docker that tracks CPU, memory and network utilization, then acts on it — triggering recovery and scaling workflows instead of waiting for a human to notice.",
    challenge:
      "Infrastructure fails quietly. Without visibility into CPU, memory and network utilization, performance bottlenecks and failures are only discovered once availability has already suffered, and every fix is manual.",
    approach:
      "Instrument first, automate second. I wired EC2 workloads to CloudWatch metrics to make utilization observable, containerized the workload with Docker for repeatability, and then defined utilization thresholds that trigger recovery and scaling workflows automatically.",
    process: [
      {
        title: "Instrumentation",
        body: "Tracked CPU, memory and network utilization across EC2 instances with CloudWatch as the single source of truth.",
      },
      {
        title: "Containerization",
        body: "Packaged the workload with Docker so recovery and scaling actions produced consistent, reproducible environments.",
      },
      {
        title: "Automation workflows",
        body: "Designed automated recovery and scaling logic keyed to resource-utilization signals to protect availability.",
      },
      {
        title: "Investigation & explanation",
        body: "Used monitoring data to investigate failures and bottlenecks, and documented the architecture as a practical, teachable system.",
      },
    ],
    solution:
      "A working monitoring-plus-automation loop: metrics in, thresholds evaluated, recovery and scaling workflows out — with the cloud architecture explained clearly enough to hand to someone else.",
    tools: ["AWS", "EC2", "CloudWatch", "Docker", "CI/CD", "Git"],
    outcome: [
      "Improved application availability and reliability through automated recovery and scaling.",
      "Diagnosed infrastructure failures and performance bottlenecks directly from monitoring data.",
      "Turned the system into a teaching artifact for cloud architecture and automation concepts.",
    ],
    metrics: [
      { value: "3", label: "Metrics monitored", note: "CPU · Memory · Network" },
      { value: "Auto", label: "Recovery & scaling", note: "Utilization-triggered" },
      { value: "Docker", label: "Reproducible workloads" },
    ],
  },
];

export const processTexture = textureImg;

export const services = [
  {
    n: "01",
    title: "Applied AI & ML Prototyping",
    desc: "Turning a decision problem into a model you can evaluate — framing, baselines, and honest comparison instead of hype.",
    deliverables: [
      "Problem framing & metric definition",
      "Q-Learning / ML prototype",
      "Comparative benchmark report",
    ],
  },
  {
    n: "02",
    title: "Cloud Monitoring & Automation",
    desc: "Making systems observable, then making them self-correcting with recovery and scaling workflows.",
    deliverables: [
      "AWS EC2 + CloudWatch setup",
      "Dockerized workloads",
      "Automated scaling & recovery logic",
    ],
  },
  {
    n: "03",
    title: "Full-Stack Web Development",
    desc: "React and Node applications with clean REST APIs and databases that hold up under real use.",
    deliverables: ["React.js front-ends", "Node/Express REST APIs", "MySQL / MongoDB data layer"],
  },
  {
    n: "04",
    title: "Data-Driven Problem Solving",
    desc: "Reading data properly — analysis, optimization and complexity thinking applied to practical problems.",
    deliverables: ["Data analysis & interpretation", "Optimization studies", "Algorithmic review"],
  },
  {
    n: "05",
    title: "Technical Mentoring",
    desc: "Complex topics simplified with examples and step-by-step reasoning, for peers and beginners alike.",
    deliverables: ["1:1 and group sessions", "DSA & core CS coaching", "Project guidance"],
  },
  {
    n: "06",
    title: "Technical Communication",
    desc: "Architecture, workflows and results explained so different audiences can act on them.",
    deliverables: ["Architecture walkthroughs", "Documentation", "Presentations & demos"],
  },
];

export const processSteps = [
  {
    n: "01",
    title: "Discover",
    body: "Understand the problem, the constraints, the data available and what success would actually look like.",
  },
  {
    n: "02",
    title: "Define",
    body: "Choose the approach and the metrics before writing code, so results can be judged instead of argued about.",
  },
  {
    n: "03",
    title: "Create",
    body: "Build, instrument and iterate — prototypes, simulations, automation workflows, refinement.",
  },
  {
    n: "04",
    title: "Deliver",
    body: "Ship the working system, measure the outcome, and explain it clearly enough for anyone to carry forward.",
  },
];

export const beliefs = [
  {
    title: "Understanding before implementation",
    body: "Every technical decision should trace back to the problem it solves, not the tool that was trendy that week.",
  },
  {
    title: "Measure it or it didn't happen",
    body: "Fuel efficiency, utilization, latency, accuracy — a result you cannot measure is an opinion.",
  },
  {
    title: "If I can't explain it, I don't know it",
    body: "Simplifying a complex system step by step is the final test of whether I actually understand it.",
  },
];

// Placeholder testimonials — replace with real quotes when available.
export const testimonials = [
  {
    quote:
      "Placeholder testimonial. Add a real quote from a mentor, faculty member, teammate or client here.",
    name: "Add name",
    role: "Add role",
    company: "Add company",
    placeholder: true,
  },
  {
    quote:
      "Placeholder testimonial. A short line about how a project or mentoring session helped is ideal here.",
    name: "Add name",
    role: "Add role",
    company: "Add company",
    placeholder: true,
  },
  {
    quote:
      "Placeholder testimonial. Keep quotes specific — what changed because of the collaboration?",
    name: "Add name",
    role: "Add role",
    company: "Add company",
    placeholder: true,
  },
];

export const domains = [
  "Artificial Intelligence",
  "Cloud & DevOps",
  "Full-Stack Web",
  "Research & Simulation",
  "Automation",
  "Technical Education",
];

export const projectTypes = [
  "Applied AI / ML",
  "Cloud & automation",
  "Full-stack web app",
  "Research collaboration",
  "Mentoring / coaching",
  "Something else",
];

export const budgets = [
  "Learning / unpaid collaboration",
  "Internship",
  "Under ₹25,000",
  "₹25,000 – ₹1,00,000",
  "Let's discuss",
];
