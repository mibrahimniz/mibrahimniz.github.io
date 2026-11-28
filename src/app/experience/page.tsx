import { ExperienceItem } from "@/components/experience/experience-item";

export const metadata = {
  title: "Experience",
  description:
    "Professional experience of Muhammad Ibrahim Nizamani across fintech, digital banking, enterprise SaaS, data governance, and software development.",
};

const experiences = [
  {
    role: "Senior Full Stack Engineer",
    company: "Basserah",
    location: "Remote, Saudi Arabia",
    period: "August 2025 – Present",
    description:
      "Designing and shipping enterprise-grade data governance and collaboration platform features across frontend and backend systems.",
    highlights: [
      "Built features across metadata management, data governance, lineage visualization, collaboration, and access-control workflows.",
      "Developed APIs and integrations for enterprise data platforms and authentication workflows.",
      "Worked across frontend and backend systems using React, Node.js, TypeScript, Express.js, Sequelize, and MSSQL.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Aion Digital",
    location: "Remote, Bahrain",
    period: "February 2022 – March 2025",
    description:
      "Contributed to enterprise digital banking and personal finance platforms, building scalable backend services, APIs, integrations, and distributed systems.",
    highlights: [
      "Worked on transaction insights, notifications, payroll workflows, transfers, budgeting, and other banking capabilities.",
      "Designed and implemented distributed services and asynchronous processing using Node.js, TypeScript, Python, and RabbitMQ.",
      "Worked with containerized and Kubernetes-based production deployments.",
    ],
  },
  {
    role: "NodeJS Developer",
    company: "Viltco Technologies",
    location: "On-site, Lahore",
    period: "October 2021 – December 2021",
    description:
      "Worked on Node.js backend development, APIs, integrations, and production application workflows.",
  },
  {
    role: "NodeJS Backend Developer",
    company: "AKTCO-Khalifeh Advanced Est.",
    location: "Remote, Jordan",
    period: "May 2020 – September 2021",
    description:
      "Developed backend systems, API integrations, reporting functionality, and services for educational technology platforms.",
  },
  {
    role: "Freelance NodeJS Backend Developer",
    company: "Freelance",
    period: "April 2019 – May 2020",
    description:
      "Delivered backend systems, REST APIs, authentication workflows, third-party integrations, and Node.js applications for international client projects.",
  },
] as const;

export default function ExperiencePage() {
  return (
    <main id="main-content" className="flex-1">
      <section
        aria-labelledby="experience-title"
        className="hero-surface border-b border-(--border)"
      >
        <div className="shell py-10 sm:py-16 lg:py-20">
          <p className="eyebrow">Experience</p>
          <h1
            id="experience-title"
            className="mt-4 max-w-4xl text-[clamp(1.875rem,8vw,3rem)] font-semibold leading-[1.1] tracking-[-0.045em] sm:text-5xl"
          >
            Backend engineering across{" "}
            <span className="text-(--accent)">fintech and enterprise data.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-(--muted-foreground)">
            Selected roles and contributions from product teams in banking, finance, and data.
          </p>
        </div>
      </section>

      <section aria-label="Career history">
        <div className="shell py-4 sm:py-7">
          <div>
            {experiences.map((experience) => (
              <ExperienceItem
                key={`${experience.company}-${experience.period}`}
                {...experience}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
