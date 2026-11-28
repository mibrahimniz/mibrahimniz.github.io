type ExperienceItemProps = {
  role: string;
  company: string;
  location?: string;
  period: string;
  description: string;
  highlights?: readonly string[];
};

export function ExperienceItem({
  role,
  company,
  location,
  period,
  description,
  highlights,
}: ExperienceItemProps) {
  return (
    <article className="grid gap-3 border-b border-(--border) py-6 sm:py-7 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-8">
      <p className="pt-1 font-mono text-xs text-(--muted-foreground)">{period}</p>

      <div>
        <p className="text-sm font-medium text-(--accent)">
          {company}
          {location ? <span className="text-(--muted-foreground)"> · {location}</span> : null}
        </p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">{role}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-(--muted-foreground) sm:text-base sm:leading-7">
          {description}
        </p>

        {highlights && highlights.length > 0 ? (
          <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-2.5 text-sm leading-6 text-(--muted-foreground)"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
