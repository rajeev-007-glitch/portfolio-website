export const profile = {
  name: "Rajeev Singh Jadon",
  title: "DevOps & Site Reliability Engineer",
  tagline: "Cloud-Native Infrastructure · Platform Engineering",
  location: "Nagda, India",
  email: "jadonrajeevsingh237@gmail.com",
  phone: "+91 7000711911",
  linkedin: "https://www.linkedin.com/in/rajeev-singh-jadon-659aab202",
  github: "https://github.com/rajeev-007-glitch",
  positioning:
    "I own cloud platforms end to end — Kubernetes, migrations, observability and the internal tooling that keeps engineers shipping.",
};

export const metrics = [
  { value: 12, suffix: "", label: "EKS clusters owned", note: "self-hosted → managed" },
  { value: 22, prefix: "~$", suffix: "K/yr", label: "Extended Support cost removed", note: "cluster upgrades v1.22 → v1.34" },
  { value: 150, suffix: "", label: "PostgreSQL databases migrated", note: "PG 7 → PG 17" },
  { value: 0, suffix: "", label: "Downtime & data loss", note: "across all migrations" },
  { value: 86, suffix: "%", label: "Peak observability cost cut", note: "$180K → $25K / month" },
  { value: 95, suffix: "%", label: "Stored artifacts reduced", note: "2TB → 100GB" },
];

export type CaseStudy = {
  id: string;
  index: string;
  title: string;
  from: string;
  to: string;
  headline: string;
  context: string;
  action: string;
  outcome: string;
  tech: string[];
  href?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "k8s",
    index: "01",
    title: "Kubernetes Modernization",
    from: "Self-hosted Kubernetes",
    to: "Amazon EKS",
    headline: "~$22K/yr Extended Support eliminated",
    context:
      "Self-hosted clusters carried heavy operational overhead, and versions had drifted back to v1.22 — inside paid Extended Support.",
    action:
      "Migrated self-hosted clusters to EKS and upgraded across the fleet from v1.22 through v1.32 to v1.34, owning 12 EKS clusters.",
    outcome:
      "Reduced operational complexity and eliminated ~$22K/year in Extended Support costs.",
    tech: ["Kubernetes", "Amazon EKS", "Terraform", "GitLab CI"],
  },
  {
    id: "db",
    index: "02",
    title: "Database Modernization",
    from: "PostgreSQL 7 · 150 databases",
    to: "PostgreSQL 17",
    headline: "Zero downtime · zero data loss",
    context:
      "150 PostgreSQL 7 databases on medium and large RDS instances were accruing six figures in annual Extended Support charges.",
    action:
      "Planned and executed the migration to PostgreSQL 17, and upgraded MySQL to the latest version across the fleet.",
    outcome:
      "Zero data loss and zero downtime, eliminating six figures in annual Extended Support charges.",
    tech: ["PostgreSQL", "MySQL", "Amazon RDS", "Terraform"],
  },
  {
    id: "artifacts",
    index: "03",
    title: "Artifact Repository Migration",
    from: "Self-hosted Nexus · 2TB",
    to: "AWS CodeArtifact · 100GB",
    headline: "95% smaller · SPOF removed",
    context:
      "A 2TB self-hosted Nexus repository was a critical single point of failure and a fragile link in the build pipeline.",
    action:
      "Migrated to AWS CodeArtifact with zero downtime and cleaned up stale packages during the move.",
    outcome:
      "Stored artifacts cut by 95% to 100GB, server maintenance overhead removed, and the build pipeline de-risked.",
    tech: ["AWS CodeArtifact", "Nexus", "GitLab CI"],
  },
  {
    id: "obs",
    index: "04",
    title: "Observability Platform",
    from: "New Relic · Sentry · fragmented signals",
    to: "Prometheus · Loki · Tempo · Grafana",
    headline: "86% peak / 65% baseline cost reduction",
    context:
      "Signals were split across tools, and observability spend peaked at $180K/month ($40K/month normally).",
    action:
      "Built a complete stack from scratch with multi-signal alerting across logs, metrics and traces, environment-aware self-adapting dashboards, and standardized metric naming across all frameworks.",
    outcome:
      "Costs down to $25K peak and $14K baseline — 86% peak and 65% baseline reduction — on one unified platform.",
    tech: ["Prometheus", "Loki", "Tempo", "Grafana", "New Relic", "Sentry"],
  },
  {
    id: "legacy",
    index: "05",
    title: "Legacy Modernization",
    from: "Monolithic EC2 · PHP 5.6 · Jenkins",
    to: "Containers · Serverless · GitLab CI",
    headline: "Modernized stack, lower spend",
    context:
      "Legacy monolithic EC2 applications and a PHP 5.6 platform sat on non-standard pipelines with heavy manual toil.",
    action:
      "Moved workloads to containerized EKS and serverless (Lambda, API Gateway, EventBridge), led the PHP 5.6 platform upgrade across teams, migrated Jenkins pipelines to GitLab CI, and added Lambda automation that removes stale AWS resources.",
    outcome:
      "Significantly reduced infrastructure spend, less environment drift, and standardized CI/CD across frameworks.",
    tech: ["AWS Lambda", "API Gateway", "EventBridge", "CloudFormation", "EKS", "GitLab CI", "PHP"],
  },
  {
    id: "node-debug",
    index: "06",
    title: "Alert-Driven Node Debug Automation",
    from: "Manual evidence collection",
    to: "Queue-backed Kubernetes automation",
    headline: "Fresh diagnostics without waiting for manual commands",
    context:
      "A node-level failure mode could break signed cloud API calls, while the useful evidence lived in short-lived host logs and system diagnostics.",
    action:
      "Built an anonymized alert-to-collection pipeline using structured node labels, a webhook relay, queueing, KEDA ScaledJobs, scoped debug pods, cooldown markers and DLQ alerting.",
    outcome:
      "Converted a fragile manual runbook into a repeatable workflow that collects evidence quickly, retries safely and fails visibly.",
    tech: ["Kubernetes", "Grafana", "Loki", "KEDA", "SQS", "Lambda", "Terraform"],
    href: "/node-debug-automation",
  },
];

export const incidentFlow = [
  { step: "Incident created", detail: "Slack workflow collects title, impacted service and severity." },
  { step: "Severity determined", detail: "P0/P1 page the on-call SRE team; P2/P3 proceed without paging." },
  { step: "Service context", detail: "Service metadata pulled from the Port service catalog." },
  { step: "War room", detail: "Dedicated Slack channel created, owners and stakeholders auto-invited." },
  { step: "Grafana alerts", detail: "Relevant service dashboard and firing alerts surfaced into the channel." },
  { step: "Resolution", detail: "Resolved via a Slack command inside the war-room channel." },
  { step: "AI postmortem", detail: "AWS Bedrock generates timeline, root cause, MTTR, MTTD, error budget impact and action items." },
  { step: "Postmortem review", detail: "Review call auto-scheduled two weeks out with all participants." },
];

export const incidentTech = ["Slack", "Grafana", "Port", "AWS Bedrock", "Python", "EKS", "PostgreSQL"];

export const experience = [
  {
    company: "ScaleCapacity",
    role: "DevOps & SRE Engineer",
    location: "Hyderabad",
    period: "June 2024 – Present",
    summary:
      "Embedded with a client as the primary platform engineer — owning infrastructure, reliability, migrations, observability and internal tooling end to end.",
    highlights: [
      "Architected scalable AWS infrastructure with Terraform and GitLab CI/CD across all client environments.",
      "Owned 12 EKS clusters, migrated self-hosted clusters to EKS and upgraded v1.22 → v1.34.",
      "Built the Prometheus / Loki / Tempo / Grafana stack from scratch and cut peak spend 86%.",
    ],
    more: [
      "Migrated legacy monolithic EC2 applications to containerized EKS workloads and serverless architectures.",
      "Designed event-driven automation with Lambda, API Gateway, EventBridge and CloudFormation.",
      "Migrated 150 PostgreSQL 7 databases to PostgreSQL 17 with zero downtime and zero data loss.",
      "Moved a 2TB self-hosted Nexus repository to AWS CodeArtifact with zero downtime.",
      "Standardized metrics naming and CI/CD pipelines across every application framework.",
      "Primary platform support contact for development teams; published internal Node.js and Python instrumentation packages.",
    ],
  },
  {
    company: "Real IT Solutions",
    role: "DevOps Engineer",
    location: "Pune",
    period: "Oct 2023 – June 2024",
    summary:
      "Ran self-hosted Kubernetes on bare metal and cloud VMs while automating multi-cloud provisioning and hardening security posture.",
    highlights: [
      "Provisioned and managed self-hosted Kubernetes: cluster lifecycle, node scaling, upgrades and scheduling.",
      "Automated provisioning and routine ops in Shell and Python across AWS, GCP and Azure.",
      "Replaced a heavyweight Java Spring Boot service with a lightweight Node.js API.",
    ],
    more: [
      "Hardened multi-cloud security posture with IAM policies, network segmentation and compliance controls.",
      "Improved response times and reduced resource consumption with the Node.js API rewrite.",
    ],
  },
];

export const stack = [
  { category: "Cloud", items: ["AWS (Primary)", "Azure", "GCP"] },
  { category: "Platform & Containers", items: ["Kubernetes (Self-hosted & EKS)", "Docker", "Garden"] },
  { category: "Infrastructure as Code", items: ["Terraform", "CloudFormation", "AWS CDK"] },
  { category: "CI/CD", items: ["GitLab CI", "Jenkins", "GitHub Actions", "AWS CodeBuild / CodeDeploy"] },
  { category: "Observability", items: ["Prometheus", "Grafana", "Loki", "Tempo", "New Relic", "Sentry"] },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "RDS"] },
  { category: "Serverless / AWS", items: ["Lambda", "API Gateway", "EventBridge", "EKS", "CodeArtifact", "WorkSpaces", "FSx", "Managed AD"] },
  { category: "Languages", items: ["Node.js / Express.js", "Python", "Shell / Bash", "PHP"] },
  { category: "AI / ML", items: ["AWS Bedrock", "SageMaker", "LLM Integration", "Slack Bot / Agent Development"] },
];

export const certifications = [
  { name: "Solutions Architect", level: "Professional", tier: "primary" },
  { name: "Security", level: "Specialty", tier: "primary" },
  { name: "AI Practitioner", level: "Foundational", tier: "secondary" },
  { name: "CloudOps Engineer", level: "Associate", tier: "secondary" },
  { name: "Solutions Architect", level: "Associate", tier: "secondary" },
  { name: "Developer", level: "Associate", tier: "secondary" },
  { name: "SysOps Administrator", level: "Associate", tier: "secondary" },
  { name: "Cloud Practitioner", level: "Foundational", tier: "secondary" },
] as const;

export const education = {
  degree: "B.Tech — Computer Science & Information Technology",
  school: "AITR, Indore",
  period: "July 2020 – June 2024",
  grade: "80%",
};
