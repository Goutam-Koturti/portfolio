export interface ExperienceAchievement {
  text: string;
  highlight?: string;
  suffix?: string;
}

export interface ExperienceItem {
  id: number;
  company: string;
  position: string;
  period: string;
  description: string;
  achievements: ExperienceAchievement[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    company: "J.P. Morgan Chase & Co.",
    position: "Software Engineer II",
    period: "January 2026 - Present",
    description:
      "Built and scaled reusable banking UI experiences across multiple journeys, with a strong focus on secure payments, configuration-driven interfaces, and seamless native–web integration.",
    achievements: [
      {
        text: "Developed a reusable",
        highlight: "Wallets",
        suffix:
          " component used across multiple banking flows, improving consistency and reducing implementation effort.",
      },
      {
        text: "Implemented",
        highlight: "Split Payments",
        suffix:
          " to support modular banking flows and improve reuse across the experience.",
      },
      {
        text: "Implemented",
        highlight: "Pay with Points",
        suffix:
          " features using modular React components for enterprise-scale reuse.",
      },
      {
        text: "Contributed to a",
        highlight: "micro-frontend",
        suffix:
          " architecture that enabled dynamic, configuration-driven banking experiences.",
      },
      {
        text: "Built secure field rendering and native–web communication layers to support complex banking journeys with strong reliability and flexibility.",
      },
      {
        text: "Worked on",
        highlight: "design content internationalization",
        suffix: " to support multilingual and localized banking experiences.",
      },
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Micro-frontends",
      "UI Architecture",
    ],
  },
  {
    id: 2,
    company: "Accenture (Evernorth Health Services)",
    position: "Senior Analyst",
    period: "November 2024 - January 2026",
    description:
      "Led frontend development for a healthcare rule-management platform handling large-scale data, complex rule validation, and high-volume user interactions.",
    achievements: [
      {
        text: "Built high-performance React components capable of handling",
        highlight: "10,000+",
        suffix:
          " records using virtual scrolling, efficient pagination, and optimized state management.",
      },
      {
        text: "Developed intuitive interfaces for configuring complex conditional rules across multiple carriers, improving usability for healthcare teams.",
      },
      {
        text: "Implemented robust",
        highlight: "form validation",
        suffix:
          ", inline error handling, and accessible UI patterns to improve data accuracy and usability.",
      },
      {
        text: "Partnered with product, backend, and UX teams to define data-driven UI logic and deliver a scalable, responsive experience.",
      },
    ],
    technologies: [
      "React",
      "Virtual Scrolling",
      "Accessibility",
      "Jest",
      "Pagination",
    ],
  },
  {
    id: 3,
    company: "Cognizant Technology Solutions (OFG Bancorp)",
    position: "Associate",
    period: "July 2021 - October 2024",
    description:
      "Delivered reusable frontend solutions for banking products such as account opening, self-service portals, and document management systems, improving maintainability and performance.",
    achievements: [
      {
        text: "Developed reusable",
        highlight: "React",
        suffix:
          " components that improved maintainability and accelerated delivery across banking workflows.",
      },
      {
        text: "Developed reusable",
        highlight: "Next.js",
        suffix:
          " components, reducing maintenance overhead by 30% and accelerating delivery speed.",
      },
      {
        text: "Optimized application performance and load times by",
        highlight: "20–30%",
        suffix:
          " through lazy loading, efficient rendering, and caching strategies.",
      },
      {
        text: "Delivered features such as",
        highlight: "Save as Draft",
        suffix:
          " to make account workflows more flexible and improve completion rates.",
      },
      {
        text: "Delivered features such as",
        highlight: "Auto Pay",
        suffix:
          " and secure OTP authentication, along with dynamic form validation to improve user flow and reduce drop-off.",
      },
      {
        text: "Implemented search, filtering, and pagination for large document collections, significantly improving user efficiency.",
      },
      {
        text: "Wrote and maintained unit tests using",
        highlight: "Jest",
        suffix: " to improve component reliability and reduce regressions.",
      },
      {
        text: "Wrote and maintained unit tests using",
        highlight: "React Testing Library",
        suffix: " to strengthen frontend confidence and support faster releases.",
      },
    ],
    technologies: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Testing",
      "Performance",
    ],
  },
];
