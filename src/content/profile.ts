import type { Destination, StackLayer } from "./types";

export const SITE_URL = "https://villcabo.github.io";

export const PROFILE = {
  name: "Bismarck Villca",
  github: "https://github.com/villcabo",
  linkedin: "https://www.linkedin.com/in/villcabo/",
  x: "https://twitter.com/BismarckVillcaS",
} as const;

export const CURRENCIES: Record<Destination, string> = { ar: "ARS", br: "BRL", pe: "PEN" };

export const STACK_ITEMS: Record<StackLayer, readonly string[]> = {
  code: ["Java", "TypeScript", "Go", "Bash"],
  app: ["Spring Boot", "Quarkus", "Hibernate", "Angular", "JHipster"],
  cloud: ["Docker", "Kubernetes", "Consul", "Vault", "Traefik", "Nginx", "Jenkins", "GitHub Actions"],
  data: ["PostgreSQL", "MySQL", "Redis", "OpenSearch", "Prometheus", "Grafana", "Loki"],
  trust: ["Keycloak", "Kong", "SonarQube", "MinIO"],
};

export const repoUrl = (name: string) => `${PROFILE.github}/${name}`;
