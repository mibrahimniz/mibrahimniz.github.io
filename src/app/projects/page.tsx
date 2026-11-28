import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Projects",
  description:
    "Selected software projects across enterprise data platforms, fintech, digital banking, and modern backend systems.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="flex-1">
      <section
        aria-labelledby="projects-title"
        className="hero-surface border-b border-(--border)"
      >
        <div className="shell py-10 sm:py-16 lg:py-20">
          <p className="eyebrow">Selected work</p>
          <h1
            id="projects-title"
            className="mt-4 max-w-4xl text-[clamp(1.875rem,8vw,3rem)] font-semibold leading-[1.1] tracking-[-0.045em] sm:text-5xl"
          >
            Products I&apos;ve helped <span className="text-(--accent)">build.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-(--muted-foreground)">
            Work across enterprise data, digital banking, and personal finance.
          </p>
        </div>
      </section>

      <section aria-labelledby="projects-grid-title" className="shell py-8 sm:py-10">
        <h2 id="projects-grid-title" className="sr-only">
          Project list
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </section>
    </main>
  );
}
