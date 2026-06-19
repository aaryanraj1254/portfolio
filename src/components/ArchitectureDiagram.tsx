// Inline, dependency-free SVG of the TrueStake delivery pipeline.
// Scales responsively and inherits the accent color — no image asset needed.
export default function ArchitectureDiagram() {
  const nodes = [
    { x: 60, label: "git push", sub: "main branch" },
    { x: 240, label: "GitHub Actions", sub: "build · test" },
    { x: 420, label: "AWS ECR", sub: "tagged images" },
    { x: 600, label: "EC2 · Nginx", sub: "Docker Compose" },
  ];
  return (
    <figure className="glass overflow-hidden p-5">
      <figcaption className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-accent-soft">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
        CI/CD &amp; deployment pipeline
      </figcaption>
      <svg
        viewBox="0 0 760 220"
        className="w-full"
        role="img"
        aria-label="Pipeline: git push to main triggers GitHub Actions, which builds and pushes images to AWS ECR, which deploys to an EC2 instance running Docker Compose behind Nginx, monitored by Prometheus and Grafana."
      >
        <defs>
          <linearGradient id="flow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#A593FF" />
            <stop offset="1" stopColor="#4B3BD6" />
          </linearGradient>
        </defs>

        {/* connecting line */}
        <line x1="120" y1="70" x2="660" y2="70" stroke="url(#flow)" strokeWidth="2" strokeDasharray="4 4" opacity="0.6" />

        {nodes.map((n) => (
          <g key={n.label}>
            <rect x={n.x} y={40} width="120" height="60" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(124,107,255,0.4)" />
            <text x={n.x + 60} y={66} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">
              {n.label}
            </text>
            <text x={n.x + 60} y={84} textAnchor="middle" fill="#94a3b8" fontSize="10">
              {n.sub}
            </text>
          </g>
        ))}

        {/* health check loop + observability */}
        <rect x="300" y="150" width="160" height="46" rx="12" fill="rgba(124,107,255,0.10)" stroke="rgba(124,107,255,0.4)" />
        <text x="380" y="170" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">
          Prometheus + Grafana
        </text>
        <text x="380" y="186" textAnchor="middle" fill="#94a3b8" fontSize="10">
          metrics · health checks
        </text>
        <line x1="660" y1="100" x2="460" y2="160" stroke="rgba(124,107,255,0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
      <p className="mt-2 text-xs text-slate-500">
        A parallel Kubernetes + Helm + ArgoCD (GitOps) path exists for scalable orchestration.
      </p>
    </figure>
  );
}
