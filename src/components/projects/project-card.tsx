import Link from "next/link";

type ProjectCardProps = {
  slug: string;
  name: string;
  category: string;
  description: string;
  technologies: readonly string[];
};

export function ProjectCard({ slug, name, category, description, technologies }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-(--border) bg-(--surface) p-5 transition-colors hover:border-(--border-strong) sm:p-6">
      <p className="eyebrow">{category}</p>
      <h3 className="mt-3 text-xl font-semibold tracking-tight group-hover:text-(--accent) sm:text-2xl">
        {name}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-(--muted-foreground)">{description}</p>

      <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
        {technologies.slice(0, 4).map((technology) => (
          <li key={technology} className="tech-badge">
            {technology}
          </li>
        ))}
      </ul>

      <Link
        href={`/projects/${slug}`}
        className="animated-link mt-5 w-fit text-sm font-semibold text-(--foreground)"
      >
        Read case study <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
