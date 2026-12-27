import type { Content } from "./types";

export const es: Content = {
  meta: {
    title: "Bismarck Villca | Ingeniero full-stack Java, pagos e IA",
    description:
      "Bismarck Villca, ingeniero full-stack Java en Bolivia. Plataformas de pago con QR entre países, Spring Boot, Angular, Kubernetes y agentes de IA.",
    jobTitle: "Ingeniero full-stack Java",
  },
  nav: { career: "Trayectoria", ai: "IA", projects: "Proyectos", contact: "Contacto", label: "Secciones" },
  otherLang: { label: "English", href: "/en/" },
  hero: {
    title: "Construyo sistemas que mueven dinero real entre países",
    intro: "Soy Bismarck Villca, ingeniero full-stack Java en Síntesis, Bolivia.",
    write: "Escríbeme",
  },
  career: {
    title: "Trayectoria",
    about:
      "Diseño y construyo plataformas de pagos con Spring Boot y Angular, y las llevo a producción con Docker, Kubernetes y CI/CD.",
    entries: [
      {
        title: "Síntesis",
        when: "2021 – hoy",
        text: "Coordinador de proyectos. Lideré Crossborder Connect y sigo programando los componentes críticos.",
      },
      { title: "Vulcan", when: "2017 – 2020", text: "Gerente de proyectos en La Paz." },
      { title: "New Vision Data", when: "2016 – 2017", text: "Desarrollador full-stack con Spring Boot y Angular." },
      {
        title: "Primeros años",
        when: "2013 – 2016",
        text: "Aplicaciones web con Java en Micrium, Dualbiz y Humans Software Factory.",
      },
      {
        title: "UAGRM",
        when: "2014",
        text: "Ingeniería informática y diplomado en gerencia de proyectos de software.",
      },
    ],
  },
  crossborder: {
    title: "Crossborder Connect",
    text: "Una plataforma de pagos transfronterizos: una billetera boliviana paga un QR de Argentina, Brasil o Perú, y también al revés. La liquidación ocurre por debajo, en USDT.",
    choose: "País de destino",
    countries: { ar: "Argentina", br: "Brasil", pe: "Perú" },
    pays: "Paga Bolivia",
    settles: "Se liquida",
    receives: "Cobra",
  },
  payments: {
    title: "Pagos que he integrado",
    items: [
      { name: "Cybersource", text: "Tarjetas de débito y crédito" },
      { name: "QR bancario", text: "Todos los bancos de Bolivia" },
      { name: "Tigo Money", text: "Billetera móvil" },
      { name: "QR internacional", text: "Cobros entre países" },
      { name: "Binance", text: "Criptoactivos y USDT" },
    ],
  },
  stack: {
    title: "Cinco capas, un solo ingeniero",
    text: "Eso es full-stack: desde el lenguaje hasta la identidad, todo ensamblado en la misma pieza.",
    layers: {
      code: "Lenguajes",
      app: "Aplicaciones",
      cloud: "Infraestructura",
      data: "Datos y observabilidad",
      trust: "Identidad y calidad",
    },
  },
  ai: {
    title: "Agentes de IA que trabajan con reglas",
    text: "Diseño el harness: el entorno que le da a un agente contexto, herramientas y límites para hacer ingeniería de verdad. Lo uso a diario con Claude Code y OpenCode.",
    choose: "Piezas del harness",
    proof: "Ver mi skill de revisión de PR",
    parts: {
      rules: {
        name: "Reglas",
        text: "Cómo razonar, cuándo preguntar y cómo comprobar el resultado antes de darlo por hecho.",
      },
      skills: {
        name: "Skills",
        text: "Unas 45 guías propias que el agente carga según la tarea: Java, Angular, Docker, revisión de código.",
      },
      memory: {
        name: "Memoria",
        text: "Las decisiones y las causas de cada error se conservan de una sesión a la siguiente.",
      },
      agents: {
        name: "Subagentes",
        text: "Varios revisores independientes examinan un cambio, y otro intenta refutar lo que encontraron.",
      },
      guard: {
        name: "Permisos",
        text: "Leer es libre. Lo que toca producción pasa por una persona, y los secretos nunca se muestran.",
      },
    },
  },
  projects: {
    title: "Proyectos abiertos",
    all: "Ver todo en GitHub",
    items: [
      {
        name: "pressmark",
        language: "TypeScript",
        text: "Exporta notas de Obsidian a PDF con temas portables, desde la app o la terminal.",
      },
      {
        name: "redmine-tui",
        language: "Go",
        text: "Consulta y actualiza tareas de Redmine sin salir de la terminal.",
      },
      {
        name: "prometheus-docker",
        language: "Shell",
        text: "Monitoreo con Prometheus 3 que recarga su configuración sin cortes.",
      },
      {
        name: "pr-review-skill",
        language: "Markdown",
        text: "Revisión de pull requests para agentes de código.",
      },
    ],
  },
  contact: {
    title: "Hablemos",
    text: "Escríbeme por LinkedIn si quieres conversar sobre Spring Boot, Quarkus, Angular, pagos, cripto o agentes de IA.",
  },
  notFound: {
    title: "Esta página no existe",
    text: "El sitio cambió y es posible que el enlace sea antiguo.",
    back: "Ir al inicio",
  },
};
