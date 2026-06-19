// Real TrueStake details, sourced from the actual repo (apps/web, apps/api,
// k8s/, .github/workflows, docker-compose.yml) — not placeholders.

export const TRUESTAKE = {
  name: "TrueStake",
  tagline: "PREDICT. BET. WIN.",
  oneLiner:
    "A real-time prediction-market arena where users stake virtual ₹ on live crypto, stocks, IPL cricket, forex and viral tweets — then win payouts, earn SuperCoins and redeem them.",
  liveUrl: "http://13.205.205.175/",
  githubUrl: "https://github.com/aaryanraj1254/TrueStake",

  problem:
    "Opinion-trading apps like Probo proved people love betting on real-world outcomes — but most clones stop at a CRUD demo. I wanted to build the whole thing the way a real product team would: a polished real-time trading UI, a hardened API over live market data, and a production-grade cloud deployment with full CI/CD and observability — not a project that only runs on localhost.",

  // Grouped tech stack — every item is actually used in the repo.
  stack: {
    Frontend: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Recharts", "ethers v6"],
    Backend: ["Node.js", "Express", "TypeScript", "Supabase (PostgreSQL)", "JWT Auth", "Zod", "Helmet"],
    "AI & Integrations": ["Claude (Anthropic SDK)", "Razorpay", "Resend Email", "Web Push", "CoinGecko / AlphaVantage / CricAPI"],
    "DevOps & Cloud": ["Docker", "Docker Compose", "AWS EC2 / ECR", "Nginx", "GitHub Actions", "Kubernetes", "Helm", "ArgoCD", "Prometheus", "Grafana"],
  } as Record<string, string[]>,

  features: [
    {
      title: "Live order book & real-time betting",
      body: "Bet UP or DOWN on hundreds of markets refreshing every 30s. A live order book streams active stakes and a sentiment bar shows the pool split in real time, animated with Framer Motion.",
      tag: "Real-time",
    },
    {
      title: "AI market assistant",
      body: "An in-app assistant powered by Claude (Anthropic SDK) answers market questions and explains positions, alongside per-market chat for the community.",
      tag: "AI",
    },
    {
      title: "Full wallet & payments",
      body: "Virtual ₹ wallet with Razorpay add-money, withdrawals with admin approval, transaction history, a Kelly-Criterion risk calculator, plus MetaMask / Web3 connect via ethers v6.",
      tag: "Fintech",
    },
    {
      title: "Engagement engine",
      body: "Price alerts with Web Push + email (Resend), a global leaderboard, achievement badges, and a SuperCoins loyalty currency redeemable for vouchers.",
      tag: "Growth",
    },
  ],

  // The headline DevOps story for recruiters.
  challenge: {
    title: "The biggest challenge: shipping it like production, not a demo",
    body:
      "Getting from `pnpm dev` to a live, self-healing deployment was the hard part. I containerized the web and API with multi-stage Docker builds, then wrote a GitHub Actions pipeline that builds versioned images, pushes them to AWS ECR, and deploys to EC2 over SSH with an automated post-deploy health check — so a bad build never goes live. The whole stack (API, web, Prometheus, Grafana) runs via Docker Compose behind Nginx, with container health checks and auto-restart. I also authored Kubernetes manifests, a parameterized Helm chart with an HPA, and an ArgoCD app for a GitOps continuous-delivery path — giving the project both a pragmatic single-box deploy and a scalable orchestration story.",
    metrics: [
      { label: "Deploy", value: "Zero-downtime" },
      { label: "Pipeline", value: "Push → ECR → EC2" },
      { label: "Orchestration", value: "K8s + Helm + ArgoCD" },
      { label: "Observability", value: "Prometheus + Grafana" },
    ],
  },

  // Architecture nodes for the diagram (rendered as SVG, no external asset needed).
  architecture: [
    { id: "dev", label: "git push → main" },
    { id: "ci", label: "GitHub Actions CI/CD" },
    { id: "ecr", label: "AWS ECR (images)" },
    { id: "ec2", label: "EC2 · Docker Compose · Nginx" },
    { id: "obs", label: "Prometheus + Grafana" },
  ],
};
