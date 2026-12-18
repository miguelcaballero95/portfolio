export interface Experience {
  period: string
  role: string
  company: string
  description: string
  details: string
  activities: string[]
  technologies: string
}

export const experiences: Experience[] = [
  {
    period: "Sep 2026 – Present",
    role: "Platform Engineer (Part-time)",
    company: "Procor Limited",
    description: "Builds event-driven automations across Jira Data Center, Confluence and Jenkins, and maintains Jenkins CI/CD pipelines.",
    details:
      "Continuing on from two co-op terms, I work part-time on Procor's internal tooling, building event-driven automations across Jira Data Center, Confluence and Jenkins and maintaining the Jenkins CI/CD pipelines.",
    activities: [
      "Built event-driven automations across Jira Data Center, Confluence and Jenkins",
      "Maintained Jenkins CI/CD pipelines",
    ],
    technologies: "Jenkins, Groovy, ScriptRunner, Jira, Confluence",
  },
  {
    period: "May 2025 – Dec 2025, May 2026 – Aug 2026",
    role: "DevOps Engineer (Co-op)",
    company: "Procor Limited",
    description: "Automated Jira workflows with Groovy and ScriptRunner and built Jenkins CI/CD pipelines across two co-op terms.",
    details:
      "Across two co-op terms, I automated Jira workflows and built Jenkins CI/CD pipelines, which laid the foundation for my current role at Procor.",
    activities: [
      "Automated Jira workflows with Groovy and ScriptRunner",
      "Built Jenkins CI/CD pipelines",
    ],
    technologies: "Jenkins, Groovy, Jira, Confluence",
  },
  {
    period: "May 2024 – Dec 2024",
    role: "Peer Tutor",
    company: "Mohawk College Learning Support Centre",
    description: "Supported fellow students through weekly programming lab sessions.",
    details:
      "I ran open lab sessions to help students work through programming concepts and assignments, balancing this alongside my own coursework.",
    activities: [
      "Ran weekly open lab sessions for 5+ students, planning guided learning activities",
      "Communicated with students, faculty, and team leads to support academic goals",
    ],
    technologies: "Java, Python",
  },
  {
    period: "Sep 2021 – May 2023",
    role: "Magento Backend Developer",
    company: "Wolfsellers — Adobe Gold Partner",
    description: "Built custom Magento 2 modules, GraphQL APIs for cart, shipping and checkout, and a Twilio phone-verification integration.",
    details:
      "I built and extended backend functionality for e-commerce stores running on Magento 2, including GraphQL APIs for the cart, shipping and checkout flows and a Twilio phone-verification integration.",
    activities: [
      "Built custom Magento 2 modules to extend core e-commerce functionality",
      "Built GraphQL APIs for cart, shipping and checkout",
      "Built a Twilio phone-verification integration",
    ],
    technologies: "PHP, Magento, GraphQL, MySQL, Twilio",
  },
  {
    period: "Mar 2020 – Aug 2021",
    role: "WordPress Developer",
    company: "Hacedores",
    description: "Sole developer of Makerteca, the company's learning platform, from data model to launch.",
    details:
      "I was the sole developer of Makerteca, Hacedores' learning platform, taking it from the data model through to launch.",
    activities: [
      "Designed the data model for the Makerteca learning platform",
      "Developed and launched the platform as the sole developer",
    ],
    technologies: "WordPress, PHP, MySQL",
  },
  {
    period: "Aug 2017 – Dec 2019",
    role: "Junior PHP Developer",
    company: "Dupla",
    description: "Turned designer mockups into about 50 custom WordPress themes for agency clients.",
    details:
      "I turned designer mockups into custom WordPress themes for the agency's clients, delivering about 50 themes.",
    activities: [
      "Built about 50 custom WordPress themes from designer mockups",
    ],
    technologies: "PHP, WordPress, HTML, CSS, JavaScript",
  },
]
