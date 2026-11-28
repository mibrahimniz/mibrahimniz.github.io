import Link from "next/link";

import type { Project } from "@/lib/projects";

type ProjectCaseStudyProps = {
  project: Project;
};

function ArrowLeft() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path
        d="M16 10H5m4.5-4.5L5 10l4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  return (
    <main id="main-content" className="flex-1">
      <article>
        <section className="hero-surface border-b border-(--border)">
          <div className="shell py-8 sm:py-10 lg:py-14">
            <Link href="/projects" className="animated-link text-sm font-medium">
              <ArrowLeft /> <span>All projects</span>
            </Link>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-12">
              <div>
                <p className="eyebrow">{project.category}</p>
                <h1 className="mt-3 text-[clamp(1.875rem,8vw,3rem)] font-semibold leading-[1.1] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                  {project.name}
                </h1>
                <p className="mt-4 max-w-3xl text-base leading-7 text-(--muted-foreground) sm:text-lg sm:leading-8">
                  {project.description}
                </p>
              </div>

              <dl className="rounded-xl border border-(--border) bg-(--surface)/80 p-5 sm:p-6">
                <div>
                  <dt className="eyebrow">My role</dt>
                  <dd className="mt-2 text-sm leading-6 text-(--foreground)">{project.role}</dd>
                </div>
                <div className="mt-4 border-t border-(--border) pt-4">
                  <dt className="eyebrow">Period</dt>
                  <dd className="mt-2 text-sm text-(--foreground)">{project.period}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

      <section
        aria-labelledby="contributions-title"
        className="border-b border-(--border)"
      >
          <div className="shell grid gap-4 py-8 sm:py-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-10">
            <div>
              <h2 id="contributions-title" className="text-2xl font-semibold tracking-tight">
                Selected contributions
              </h2>
            </div>
            <ul className="divide-y divide-(--border)">
              {project.contributions.map((contribution) => (
                <li key={contribution} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)"
                  />
                  <span className="text-sm leading-6 text-(--muted-foreground) sm:text-base sm:leading-7">
                    {contribution}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="technologies-title">
          <div className="shell grid gap-4 py-8 sm:py-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-10">
            <h2 id="technologies-title" className="text-2xl font-semibold tracking-tight">
              Core stack
            </h2>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li key={technology} className="tech-badge">
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </main>
  );
}
