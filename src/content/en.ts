import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Bismarck Villca | Full-stack Java engineer, payments and AI",
    description:
      "Bismarck Villca, full-stack Java engineer in Bolivia. Cross-border QR payment platforms, Spring Boot, Angular, Kubernetes and AI agents.",
    jobTitle: "Full-stack Java engineer",
  },
  nav: { career: "Career", ai: "AI", projects: "Projects", contact: "Contact", label: "Sections" },
  otherLang: { label: "Español", href: "/" },
  hero: {
    title: "I build systems that move real money between countries",
    intro: "I'm Bismarck Villca, a full-stack Java engineer at Síntesis, Bolivia.",
    write: "Message me",
  },
  career: {
    title: "Career",
    about:
      "I design and build payment platforms with Spring Boot and Angular, and take them to production with Docker, Kubernetes and CI/CD.",
    entries: [
      {
        title: "Síntesis",
        when: "2021 – today",
        text: "Project coordinator. I led Crossborder Connect and still code the critical components.",
      },
      { title: "Vulcan", when: "2017 – 2020", text: "Project manager in La Paz." },
      { title: "New Vision Data", when: "2016 – 2017", text: "Full-stack developer with Spring Boot and Angular." },
      {
        title: "Early years",
        when: "2013 – 2016",
        text: "Web applications in Java at Micrium, Dualbiz and Humans Software Factory.",
      },
      {
        title: "UAGRM",
        when: "2014",
        text: "Computer engineering degree and a diploma in software project management.",
      },
    ],
  },
  crossborder: {
    title: "Crossborder Connect",
    text: "A cross-border payments platform: a Bolivian wallet pays a QR in Argentina, Brazil or Peru, and the other way around. Settlement happens under the hood, in USDT.",
    choose: "Destination country",
    countries: { ar: "Argentina", br: "Brazil", pe: "Peru" },
    pays: "Bolivia pays",
    settles: "Settles in",
    receives: "Receives",
  },
  payments: {
    title: "Payments I have integrated",
    items: [
      { name: "Cybersource", text: "Debit and credit cards" },
      { name: "Bank QR", text: "Every bank in Bolivia" },
      { name: "Tigo Money", text: "Mobile wallet" },
      { name: "International QR", text: "Payments between countries" },
      { name: "Binance", text: "Crypto assets and USDT" },
    ],
  },
  stack: {
    title: "Five layers, one engineer",
    text: "That is full-stack: from the language to identity, all assembled into the same piece.",
    layers: {
      code: "Languages",
      app: "Applications",
      cloud: "Infrastructure",
      data: "Data and observability",
      trust: "Identity and quality",
    },
  },
  ai: {
    title: "AI agents that work by the rules",
    text: "I design the harness: the environment that gives an agent the context, tools and limits to do real engineering. I use it daily with Claude Code and OpenCode.",
    choose: "Parts of the harness",
    proof: "See my PR review skill",
    parts: {
      rules: {
        name: "Rules",
        text: "How to reason, when to ask, and how to check a result before calling it done.",
      },
      skills: {
        name: "Skills",
        text: "Some 45 guides of my own that the agent loads by task: Java, Angular, Docker, code review.",
      },
      memory: {
        name: "Memory",
        text: "Decisions and the causes of each bug carry over from one session to the next.",
      },
      agents: {
        name: "Subagents",
        text: "Several independent reviewers examine a change, and another tries to refute what they found.",
      },
      guard: {
        name: "Permissions",
        text: "Reading is free. Anything that touches production goes through a person, and secrets are never shown.",
      },
    },
  },
  projects: {
    title: "Open projects",
    all: "See everything on GitHub",
    items: [
      {
        name: "pressmark",
        language: "TypeScript",
        text: "Exports Obsidian notes to PDF with portable themes, from the app or the terminal.",
      },
      {
        name: "redmine-tui",
        language: "Go",
        text: "Browse and update Redmine issues without leaving the terminal.",
      },
      {
        name: "prometheus-docker",
        language: "Shell",
        text: "Prometheus 3 monitoring that reloads its configuration with no downtime.",
      },
      { name: "pr-review-skill", language: "Markdown", text: "Pull request review for coding agents." },
    ],
  },
  contact: {
    title: "Let's talk",
    text: "Message me on LinkedIn to talk about Spring Boot, Quarkus, Angular, payments, crypto or AI agents.",
  },
  notFound: {
    title: "This page does not exist",
    text: "The site has changed, so the link may be an old one.",
    back: "Go to the home page",
  },
};
