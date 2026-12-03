// Log sources for the "Logs" docs section (src/pages/en/logs/*.mdx).
// One entry per guide page; `id` is the page slug under /logs/.
// `mono` is the two-letter monogram shown on tiles; `cat` groups the catalogue and sidebar.

export type LogCategoryId = "lang" | "ship" | "infra" | "svc" | "aws" | "azure" | "gcp";

export interface LogCategory {
	id: LogCategoryId;
	title: string;
	description: string;
}

export interface LogSource {
	id: string;
	name: string;
	cat: LogCategoryId;
	mono: string;
	route: LogRouteId;
}

/** How a guide gets logs to OpenReplay: OTLP straight from the source, through the OpenTelemetry Collector, or as plain JSON. */
export type LogRouteId = 'otlp' | 'collector' | 'json';

export const LOG_ROUTES: Record<LogRouteId, { title: string; href: string }> = {
	otlp: { title: 'OTLP over HTTP', href: '/logs/otlp' },
	collector: { title: 'OpenTelemetry Collector', href: '/logs/log-files' },
	json: { title: 'JSON over HTTP', href: '/logs/http' },
};

export const LOG_CATEGORIES: LogCategory[] = [
	{ id: "lang", title: "Languages and SDKs", description: "Send logs from your application code through an OpenTelemetry SDK or logging bridge." },
	{ id: "ship", title: "Log shippers", description: "Forward logs from an agent you already run." },
	{ id: "infra", title: "Servers and containers", description: "Collect files, journals and container output with the OpenTelemetry Collector." },
	{ id: "svc", title: "Services and platforms", description: "Managed platforms with a built-in log export, and self-hosted servers." },
	{ id: "aws", title: "AWS", description: "Read CloudWatch Logs with the OpenTelemetry Collector." },
	{ id: "azure", title: "Azure", description: "Stream diagnostic logs through Event Hubs." },
	{ id: "gcp", title: "Google Cloud", description: "Route Cloud Logging entries through Pub/Sub." },
];

export const LOG_SOURCES: LogSource[] = [
	{ id: "python", name: "Python", cat: "lang", mono: "Py", route: "otlp" },
	{ id: "java", name: "Java", cat: "lang", mono: "Jv", route: "otlp" },
	{ id: "spring-boot", name: "Spring Boot", cat: "lang", mono: "Sb", route: "otlp" },
	{ id: "nodejs", name: "Node.js", cat: "lang", mono: "JS", route: "otlp" },
	{ id: "pino", name: "Pino", cat: "lang", mono: "Pi", route: "otlp" },
	{ id: "winston", name: "Winston", cat: "lang", mono: "Wi", route: "otlp" },
	{ id: "bunyan", name: "Bunyan", cat: "lang", mono: "Bu", route: "otlp" },
	{ id: "go-slog", name: "Go (slog)", cat: "lang", mono: "Go", route: "otlp" },
	{ id: "zap", name: "Zap", cat: "lang", mono: "Zp", route: "otlp" },
	{ id: "logrus", name: "Logrus", cat: "lang", mono: "Lr", route: "otlp" },
	{ id: "dotnet", name: ".NET", cat: "lang", mono: ".N", route: "otlp" },
	{ id: "deno", name: "Deno", cat: "lang", mono: "De", route: "otlp" },
	{ id: "aws-lambda-nodejs", name: "AWS Lambda (Node.js)", cat: "lang", mono: "λ", route: "otlp" },
	{ id: "http", name: "HTTP (JSON)", cat: "ship", mono: "{}", route: "json" },
	{ id: "otlp", name: "OTLP/HTTP", cat: "ship", mono: "OT", route: "otlp" },
	{ id: "fluent-bit", name: "Fluent Bit", cat: "ship", mono: "FB", route: "otlp" },
	{ id: "fluentd", name: "Fluentd", cat: "ship", mono: "Fd", route: "json" },
	{ id: "logstash", name: "Logstash", cat: "ship", mono: "Ls", route: "json" },
	{ id: "vector", name: "Vector", cat: "ship", mono: "Ve", route: "json" },
	{ id: "log-files", name: "Log files", cat: "infra", mono: "Lf", route: "collector" },
	{ id: "syslog", name: "Syslog", cat: "infra", mono: "Sy", route: "collector" },
	{ id: "docker", name: "Docker", cat: "infra", mono: "Dk", route: "collector" },
	{ id: "kubernetes", name: "Kubernetes", cat: "infra", mono: "K8", route: "collector" },
	{ id: "kubelet", name: "Kubelet", cat: "infra", mono: "Kl", route: "collector" },
	{ id: "windows-events", name: "Windows Event Log", cat: "infra", mono: "Wn", route: "collector" },
	{ id: "nginx", name: "NGINX", cat: "svc", mono: "Nx", route: "collector" },
	{ id: "apache", name: "Apache HTTP Server", cat: "svc", mono: "Ap", route: "collector" },
	{ id: "tomcat", name: "Tomcat", cat: "svc", mono: "Tc", route: "collector" },
	{ id: "traefik", name: "Traefik", cat: "svc", mono: "Tr", route: "collector" },
	{ id: "caddy", name: "Caddy", cat: "svc", mono: "Cd", route: "collector" },
	{ id: "haproxy", name: "HAProxy", cat: "svc", mono: "Hp", route: "collector" },
	{ id: "mysql", name: "MySQL", cat: "svc", mono: "My", route: "collector" },
	{ id: "cassandra", name: "Cassandra", cat: "svc", mono: "Cs", route: "collector" },
	{ id: "elasticsearch", name: "Elasticsearch", cat: "svc", mono: "Es", route: "collector" },
	{ id: "rabbitmq", name: "RabbitMQ", cat: "svc", mono: "Rq", route: "collector" },
	{ id: "cloudflare", name: "Cloudflare Workers", cat: "svc", mono: "Cf", route: "otlp" },
	{ id: "supabase", name: "Supabase", cat: "svc", mono: "Sp", route: "otlp" },
	{ id: "neon", name: "Neon", cat: "svc", mono: "Ne", route: "otlp" },
	{ id: "hasura", name: "Hasura", cat: "svc", mono: "Ha", route: "otlp" },
	{ id: "kong", name: "Kong Gateway", cat: "svc", mono: "Kg", route: "otlp" },
	{ id: "dbos", name: "DBOS", cat: "svc", mono: "Db", route: "otlp" },
	{ id: "convex", name: "Convex", cat: "svc", mono: "Cx", route: "json" },
	{ id: "cloudwatch", name: "CloudWatch Logs", cat: "aws", mono: "CW", route: "collector" },
	{ id: "aws-lambda", name: "Lambda", cat: "aws", mono: "λ", route: "collector" },
	{ id: "ecs", name: "ECS", cat: "aws", mono: "EC", route: "collector" },
	{ id: "eks", name: "EKS", cat: "aws", mono: "EK", route: "collector" },
	{ id: "ec2", name: "EC2", cat: "aws", mono: "E2", route: "collector" },
	{ id: "rds", name: "RDS", cat: "aws", mono: "RD", route: "collector" },
	{ id: "api-gateway", name: "API Gateway", cat: "aws", mono: "AG", route: "collector" },
	{ id: "elasticache", name: "ElastiCache", cat: "aws", mono: "EL", route: "collector" },
	{ id: "msk", name: "MSK", cat: "aws", mono: "MK", route: "collector" },
	{ id: "sns", name: "SNS", cat: "aws", mono: "SN", route: "collector" },
	{ id: "aws-vpc", name: "VPC Flow Logs", cat: "aws", mono: "VP", route: "collector" },
	{ id: "app-service", name: "App Service", cat: "azure", mono: "AS", route: "collector" },
	{ id: "azure-functions", name: "Azure Functions", cat: "azure", mono: "Fn", route: "collector" },
	{ id: "container-apps", name: "Container Apps", cat: "azure", mono: "CA", route: "collector" },
	{ id: "blob-storage", name: "Blob Storage", cat: "azure", mono: "BS", route: "collector" },
	{ id: "mysql-flexible", name: "MySQL Flexible Server", cat: "azure", mono: "MF", route: "collector" },
	{ id: "aks", name: "AKS", cat: "azure", mono: "AK", route: "collector" },
	{ id: "azure-vm", name: "Virtual Machines", cat: "azure", mono: "VM", route: "collector" },
	{ id: "cloud-run", name: "Cloud Run", cat: "gcp", mono: "CR", route: "collector" },
	{ id: "cloud-functions", name: "Cloud Functions", cat: "gcp", mono: "CF", route: "collector" },
	{ id: "app-engine", name: "App Engine", cat: "gcp", mono: "AE", route: "collector" },
	{ id: "compute-engine", name: "Compute Engine", cat: "gcp", mono: "CE", route: "collector" },
	{ id: "cloud-sql", name: "Cloud SQL", cat: "gcp", mono: "SQ", route: "collector" },
	{ id: "cloud-storage", name: "Cloud Storage", cat: "gcp", mono: "GS", route: "collector" },
	{ id: "load-balancing", name: "Cloud Load Balancing", cat: "gcp", mono: "LB", route: "collector" },
	{ id: "gcp-vpc", name: "VPC Flow Logs", cat: "gcp", mono: "VF", route: "collector" },
	{ id: "gke", name: "GKE", cat: "gcp", mono: "GK", route: "collector" },
];
