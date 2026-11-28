import Link from "next/link";

import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: siteConfig.title,
  description:
    "Senior Full Stack Engineer building backend systems and products for fintech and enterprise data.",
};

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path
        d="M4 10h11M10 5l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <section className="hero-surface border-b border-(--border)">
        <div className="shell grid gap-9 py-10 sm:py-16 lg:grid-cols-[1.5fr_0.7fr] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <p className="eyebrow">Senior Full Stack Engineer · 7+ years</p>
            <h1 className="mt-4 max-w-3xl text-[clamp(1.875rem,8vw,3rem)] font-semibold leading-[1.1] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              I build dependable systems for{" "}
              <span className="text-(--accent)">fintech and enterprise data.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-(--muted-foreground) sm:text-lg sm:leading-8">
              I&apos;m {siteConfig.name}. I work across backend systems and product features for digital
              banking, personal finance, and enterprise data platforms.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#projects" className="button-primary group">
                Explore my work
                <span className="transition-transform group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </a>
              <a
                href={siteConfig.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="button-secondary"
              >
                View resume
              </a>
              <Link href="/contact" className="animated-link px-1 text-sm font-medium">
                Get in touch <ArrowIcon />
              </Link>
            </div>
            <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-(--muted-foreground)">
              <span className="eyebrow">Core stack</span>
              <span aria-hidden="true">·</span>
              <span>
                Node.js · TypeScript · React · Angular · Python · NestJS · GraphQL · PostgreSQL ·
                Redis · RabbitMQ · MSSQL
              </span>
            </p>
          </div>

          <aside className="rounded-xl border border-(--border) bg-(--surface)/80 p-5 sm:p-6">
            <p className="eyebrow">Areas of focus</p>
            <ul className="mt-4 divide-y divide-(--border)">
              {[
                "Backend systems and APIs",
                "Fintech and digital banking",
                "Enterprise data products",
              ].map((focus) => (
                <li
                  key={focus}
                  className="py-3 text-sm font-medium text-(--foreground) first:pt-0 last:pb-0"
                >
                  {focus}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section aria-labelledby="experience-title" className="border-b border-(--border)">
        <div className="shell py-10 sm:py-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="experience-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Recent experience
            </h2>
            <Link href="/experience" className="animated-link shrink-0 text-sm font-medium">
              Full experience <ArrowIcon />
            </Link>
          </div>

          <div className="mt-5 grid gap-x-10 md:grid-cols-2">
            <article className="border-t border-(--border) py-5">
              <p className="font-mono text-xs text-(--muted-foreground)">AUG 2025 — PRESENT</p>
              <h3 className="mt-2 font-semibold">Senior Full Stack Engineer</h3>
              <p className="mt-1 text-sm text-(--accent)">Basserah · Remote, Saudi Arabia</p>
              <p className="mt-2 text-sm leading-6 text-(--muted-foreground)">
                Building data governance, metadata, lineage, and collaboration features.
              </p>
            </article>

            <article className="border-t border-(--border) py-5">
              <p className="font-mono text-xs text-(--muted-foreground)">FEB 2022 — MAR 2025</p>
              <h3 className="mt-2 font-semibold">Software Engineer</h3>
              <p className="mt-1 text-sm text-(--accent)">Aion Digital · Remote, Bahrain</p>
              <p className="mt-2 text-sm leading-6 text-(--muted-foreground)">
                Built backend services for digital banking and personal finance products.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-title" className="border-b border-(--border)">
        <div className="shell py-10 sm:py-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="projects-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Selected projects
            </h2>
            <Link href="/projects" className="animated-link shrink-0 text-sm font-medium">
              All projects <ArrowIcon />
            </Link>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} {...project} />
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-10 sm:py-12">
        <div className="panel flex flex-col gap-4 rounded-xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
              Have a role or product to discuss?
            </h2>
          </div>
          <Link href="/contact" className="button-primary shrink-0">
            Contact me <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
