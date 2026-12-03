// Log sources for the "Logs" docs section (src/pages/en/logs/*.mdx).
// One entry per guide page; `id` is the page slug under /logs/.
// `icon` is the source's logo in public/log-icons/; `mono` is a two-letter fallback; `cat` groups the catalogue and sidebar.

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
	/** File in public/log-icons/ (see CREDITS.md there for where each icon comes from). */
	icon: string;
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
	{ id: "python", name: "Python", cat: "lang", mono: "Py", route: "otlp", icon: "python.svg" },
	{ id: "java", name: "Java", cat: "lang", mono: "Jv", route: "otlp", icon: "java.svg" },
	{ id: "spring-boot", name: "Spring Boot", cat: "lang", mono: "Sb", route: "otlp", icon: "spring-boot.svg" },
	{ id: "nodejs", name: "Node.js", cat: "lang", mono: "JS", route: "otlp", icon: "nodejs.svg" },
	{ id: "pino", name: "Pino", cat: "lang", mono: "Pi", route: "otlp", icon: "pino.svg" },
	{ id: "winston", name: "Winston", cat: "lang", mono: "Wi", route: "otlp", icon: "winston.png" },
	{ id: "bunyan", name: "Bunyan", cat: "lang", mono: "Bu", route: "otlp", icon: "bunyan.svg" },
	{ id: "go-slog", name: "Go (slog)", cat: "lang", mono: "Go", route: "otlp", icon: "go-slog.svg" },
	{ id: "zap", name: "Zap", cat: "lang", mono: "Zp", route: "otlp", icon: "zap.svg" },
	{ id: "logrus", name: "Logrus", cat: "lang", mono: "Lr", route: "otlp", icon: "logrus.png" },
	{ id: "dotnet", name: ".NET", cat: "lang", mono: ".N", route: "otlp", icon: "dotnet.svg" },
	{ id: "deno", name: "Deno", cat: "lang", mono: "De", route: "otlp", icon: "deno.svg" },
	{ id: "aws-lambda-nodejs", name: "AWS Lambda (Node.js)", cat: "lang", mono: "λ", route: "otlp", icon: "aws-lambda-nodejs.svg" },
	{ id: "http", name: "HTTP (JSON)", cat: "ship", mono: "{}", route: "json", icon: "http.svg" },
	{ id: "otlp", name: "OTLP/HTTP", cat: "ship", mono: "OT", route: "otlp", icon: "otlp.svg" },
	{ id: "fluent-bit", name: "Fluent Bit", cat: "ship", mono: "FB", route: "otlp", icon: "fluent-bit.svg" },
	{ id: "fluentd", name: "Fluentd", cat: "ship", mono: "Fd", route: "json", icon: "fluentd.svg" },
	{ id: "logstash", name: "Logstash", cat: "ship", mono: "Ls", route: "json", icon: "logstash.svg" },
	{ id: "vector", name: "Vector", cat: "ship", mono: "Ve", route: "json", icon: "vector.svg" },
	{ id: "log-files", name: "Log files", cat: "infra", mono: "Lf", route: "collector", icon: "log-files.svg" },
	{ id: "syslog", name: "Syslog", cat: "infra", mono: "Sy", route: "collector", icon: "syslog.svg" },
	{ id: "docker", name: "Docker", cat: "infra", mono: "Dk", route: "collector", icon: "docker.svg" },
	{ id: "kubernetes", name: "Kubernetes", cat: "infra", mono: "K8", route: "collector", icon: "kubernetes.svg" },
	{ id: "kubelet", name: "Kubelet", cat: "infra", mono: "Kl", route: "collector", icon: "kubelet.svg" },
	{ id: "windows-events", name: "Windows Event Log", cat: "infra", mono: "Wn", route: "collector", icon: "windows-events.svg" },
	{ id: "nginx", name: "NGINX", cat: "svc", mono: "Nx", route: "collector", icon: "nginx.svg" },
	{ id: "apache", name: "Apache HTTP Server", cat: "svc", mono: "Ap", route: "collector", icon: "apache.svg" },
	{ id: "tomcat", name: "Tomcat", cat: "svc", mono: "Tc", route: "collector", icon: "tomcat.svg" },
	{ id: "traefik", name: "Traefik", cat: "svc", mono: "Tr", route: "collector", icon: "traefik.svg" },
	{ id: "caddy", name: "Caddy", cat: "svc", mono: "Cd", route: "collector", icon: "caddy.svg" },
	{ id: "haproxy", name: "HAProxy", cat: "svc", mono: "Hp", route: "collector", icon: "haproxy.svg" },
	{ id: "mysql", name: "MySQL", cat: "svc", mono: "My", route: "collector", icon: "mysql.svg" },
	{ id: "cassandra", name: "Cassandra", cat: "svc", mono: "Cs", route: "collector", icon: "cassandra.svg" },
	{ id: "elasticsearch", name: "Elasticsearch", cat: "svc", mono: "Es", route: "collector", icon: "elasticsearch.svg" },
	{ id: "rabbitmq", name: "RabbitMQ", cat: "svc", mono: "Rq", route: "collector", icon: "rabbitmq.svg" },
	{ id: "cloudflare", name: "Cloudflare Workers", cat: "svc", mono: "Cf", route: "otlp", icon: "cloudflare.svg" },
	{ id: "supabase", name: "Supabase", cat: "svc", mono: "Sp", route: "otlp", icon: "supabase.svg" },
	{ id: "neon", name: "Neon", cat: "svc", mono: "Ne", route: "otlp", icon: "neon.svg" },
	{ id: "hasura", name: "Hasura", cat: "svc", mono: "Ha", route: "otlp", icon: "hasura.svg" },
	{ id: "kong", name: "Kong Gateway", cat: "svc", mono: "Kg", route: "otlp", icon: "kong.svg" },
	{ id: "dbos", name: "DBOS", cat: "svc", mono: "Db", route: "otlp", icon: "dbos.png" },
	{ id: "convex", name: "Convex", cat: "svc", mono: "Cx", route: "json", icon: "convex.svg" },
	{ id: "cloudwatch", name: "CloudWatch Logs", cat: "aws", mono: "CW", route: "collector", icon: "cloudwatch.svg" },
	{ id: "aws-lambda", name: "Lambda", cat: "aws", mono: "λ", route: "collector", icon: "aws-lambda.svg" },
	{ id: "ecs", name: "ECS", cat: "aws", mono: "EC", route: "collector", icon: "ecs.svg" },
	{ id: "eks", name: "EKS", cat: "aws", mono: "EK", route: "collector", icon: "eks.svg" },
	{ id: "ec2", name: "EC2", cat: "aws", mono: "E2", route: "collector", icon: "ec2.svg" },
	{ id: "rds", name: "RDS", cat: "aws", mono: "RD", route: "collector", icon: "rds.svg" },
	{ id: "api-gateway", name: "API Gateway", cat: "aws", mono: "AG", route: "collector", icon: "api-gateway.svg" },
	{ id: "elasticache", name: "ElastiCache", cat: "aws", mono: "EL", route: "collector", icon: "elasticache.svg" },
	{ id: "msk", name: "MSK", cat: "aws", mono: "MK", route: "collector", icon: "msk.svg" },
	{ id: "sns", name: "SNS", cat: "aws", mono: "SN", route: "collector", icon: "sns.svg" },
	{ id: "aws-vpc", name: "VPC Flow Logs", cat: "aws", mono: "VP", route: "collector", icon: "aws-vpc.svg" },
	{ id: "app-service", name: "App Service", cat: "azure", mono: "AS", route: "collector", icon: "app-service.svg" },
	{ id: "azure-functions", name: "Azure Functions", cat: "azure", mono: "Fn", route: "collector", icon: "azure-functions.svg" },
	{ id: "container-apps", name: "Container Apps", cat: "azure", mono: "CA", route: "collector", icon: "container-apps.svg" },
	{ id: "blob-storage", name: "Blob Storage", cat: "azure", mono: "BS", route: "collector", icon: "blob-storage.svg" },
	{ id: "mysql-flexible", name: "MySQL Flexible Server", cat: "azure", mono: "MF", route: "collector", icon: "mysql-flexible.svg" },
	{ id: "aks", name: "AKS", cat: "azure", mono: "AK", route: "collector", icon: "aks.svg" },
	{ id: "azure-vm", name: "Virtual Machines", cat: "azure", mono: "VM", route: "collector", icon: "azure-vm.svg" },
	{ id: "cloud-run", name: "Cloud Run", cat: "gcp", mono: "CR", route: "collector", icon: "cloud-run.svg" },
	{ id: "cloud-functions", name: "Cloud Functions", cat: "gcp", mono: "CF", route: "collector", icon: "cloud-functions.svg" },
	{ id: "app-engine", name: "App Engine", cat: "gcp", mono: "AE", route: "collector", icon: "app-engine.svg" },
	{ id: "compute-engine", name: "Compute Engine", cat: "gcp", mono: "CE", route: "collector", icon: "compute-engine.svg" },
	{ id: "cloud-sql", name: "Cloud SQL", cat: "gcp", mono: "SQ", route: "collector", icon: "cloud-sql.svg" },
	{ id: "cloud-storage", name: "Cloud Storage", cat: "gcp", mono: "GS", route: "collector", icon: "cloud-storage.svg" },
	{ id: "load-balancing", name: "Cloud Load Balancing", cat: "gcp", mono: "LB", route: "collector", icon: "load-balancing.svg" },
	{ id: "gcp-vpc", name: "VPC Flow Logs", cat: "gcp", mono: "VF", route: "collector", icon: "gcp-vpc.svg" },
	{ id: "gke", name: "GKE", cat: "gcp", mono: "GK", route: "collector", icon: "gke.svg" },
];
