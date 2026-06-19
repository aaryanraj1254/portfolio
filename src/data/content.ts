// Other projects + skills + personal details. Repo links verified against
// github.com/aaryanraj1254. Live links left null unless a real one exists.

export type Project = {
  name: string;
  blurb: string;
  details: string;
  stack: string[];
  github: string;
  live?: string | null;
  accentNote?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "RakshAI",
    blurb: "On-device AI voice-deepfake fraud defense.",
    details:
      "A privacy-first mobile shield that detects AI-cloned voices in real time. A dual-stream engine (Wav2Vec 2.0 + BERT) analyzes acoustic artifacts and semantic intent, hitting sub-200ms on-device inference.",
    stack: ["React Native", "FastAPI", "TensorFlow Lite", "Wav2Vec 2.0", "BERT"],
    github: "https://github.com/aaryanraj1254",
    live: null,
  },
  {
    name: "Probo",
    blurb: "Opinion-trading platform with a custom matching engine.",
    details:
      "Full-stack opinion-trading app with a custom order-matching engine and WebSocket-driven live updates. Scalable wallet with payment-gateway integration handling 500+ concurrent users.",
    stack: ["React", "Node.js", "WebSocket", "Chart.js"],
    github: "https://github.com/aaryanraj1254/probo1",
    live: null,
  },
  {
    name: "NexHealth AI",
    blurb: "ML disease-prediction system with RBAC.",
    details:
      "Built at the Advitya Hackathon — an AI disease-prediction system on the MERN stack with ML models reaching 95% accuracy. Secure JWT auth and strict role-based access control for a 4-person team.",
    stack: ["MERN", "Machine Learning", "JWT", "RBAC"],
    github: "https://github.com/aaryanraj1254/Nexahealth",
    live: null,
  },
  {
    name: "Excalidraw Clone",
    blurb: "Real-time collaborative whiteboard.",
    details:
      "Canvas-based collaborative whiteboard with shapes, text and freehand tools. Low-latency multi-user sync over WebSockets, plus PNG/SVG export and LocalStorage persistence.",
    stack: ["TypeScript", "HTML Canvas", "WebSocket"],
    github: "https://github.com/aaryanraj1254/excelidraw",
    live: null,
  },
  {
    name: "Paytm Clone",
    blurb: "Digital wallet with atomic transactions.",
    details:
      "Digital wallet supporting P2P transfers with JWT auth and bcrypt hashing. Atomic DB transactions prevent race conditions and guarantee consistency across financial exchanges.",
    stack: ["Node.js", "MongoDB", "JWT", "bcrypt"],
    github: "https://github.com/aaryanraj1254/Paytm-Project",
    live: null,
  },
  {
    name: "InstaRank",
    blurb: "QR + geolocation smart attendance.",
    details:
      "Tamper-resistant attendance app built at a College Coding Hackathon using QR codes and geolocation verification, with a live analytics dashboard tracking 200+ students.",
    stack: ["React", "Node.js", "Geolocation"],
    github: "https://github.com/aaryanraj1254/InstaMark-Smart_Attendance-",
    live: null,
  },
];

export const SKILLS: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript (ES6+)", "Python", "SQL", "Solidity", "Rust"],
  },
  {
    group: "Frontend",
    items: ["React", "React Native", "Vite", "Tailwind CSS", "Framer Motion", "Redux", "Recharts"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "FastAPI", "REST", "WebSocket", "GraphQL", "JWT / OAuth", "Zod"],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "Supabase", "MongoDB", "MySQL", "Redis"],
  },
  {
    group: "DevOps & Cloud",
    items: ["Docker", "Kubernetes", "Helm", "ArgoCD", "AWS (EC2 / ECR / S3)", "Nginx", "GitHub Actions", "CI/CD"],
  },
  {
    group: "Observability & Tooling",
    items: ["Prometheus", "Grafana", "Sentry", "Turborepo", "pnpm", "Git"],
  },
];

export const SOCIALS = {
  email: "aaryanraj2359@gmail.com",
  github: "https://github.com/aaryanraj1254",
  linkedin: "https://www.linkedin.com/in/aaryan-raj-8316b7215",
  phone: "+91 96676 26559",
  location: "Delhi, India",
};

export const ABOUT = {
  paragraphs: [
    "I'm Aaryan — a developer who likes owning the whole path from a blank file to a URL someone can actually open. I started on the frontend, got pulled into backend and system design, and then fell down the DevOps rabbit hole because I was tired of projects that only ran on my laptop.",
    "TrueStake is where all of that came together: I designed the product, built the React + TypeScript app and the Express API, then containerized it and shipped it to AWS with a real CI/CD pipeline, Kubernetes manifests and monitoring. I learn fastest by building the hard version of something and refusing to fake the parts that are annoying.",
    "Right now I'm a CS undergrad at SOA University looking for full-stack / DevOps roles where I can keep shipping real things.",
  ],
};
