import Link from "next/link";

export const metadata = {
  title: "About",
  description:
    "Learn about Muhammad Ibrahim Nizamani, a backend-focused full stack engineer working across fintech and enterprise data.",
};

const focusAreas = [
  {
    title: "Backend systems",
    description: "APIs, microservices, messaging, and data workflows.",
  },
  {
    title: "Enterprise integrations",
    description: "Banking, identity, analytics, and data platforms.",
  },
  {
    title: "Full stack delivery",
    description: "Backend services and React features that work together.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="hero-surface border-b border-(--border)">
        <div className="shell py-10 sm:py-16 lg:py-20">
          <p className="eyebrow">About</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(1.875rem,8vw,3rem)] font-semibold leading-[1.1] tracking-[-0.045em] sm:text-5xl">
            Backend depth. <span className="text-(--accent)">Full stack delivery.</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-(--muted-foreground) sm:text-lg sm:leading-8">
            I&apos;m Muhammad Ibrahim Nizamani, a Senior Full Stack Engineer with 7+ years building
            fintech, digital banking, and enterprise data products. I work across system design,
            APIs, integrations, and the user-facing features around them.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/projects" className="button-primary">
              Explore projects
            </Link>
            <Link href="/experience" className="button-secondary">
              View experience
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="focus-title" className="shell py-10 sm:py-12">
        <div className="mb-5 max-w-2xl">
          <p className="eyebrow">What I work on</p>
          <h2 id="focus-title" className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Systems that support real product workflows
          </h2>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {focusAreas.map((area) => (
            <article key={area.title} className="interactive-card rounded-xl p-5">
              <h3 className="font-semibold">{area.title}</h3>
              <p className="mt-2 text-sm leading-6 text-(--muted-foreground)">{area.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
