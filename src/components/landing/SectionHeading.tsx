interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  /** Id for the heading, so a section can point aria-labelledby at it. */
  headingId?: string;
}

export function SectionHeading({ eyebrow, title, description, headingId }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-widest text-brand">{eyebrow}</p>
      <h2 id={headingId} className="mt-3 text-3xl font-bold sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
        {description}
      </p>
    </div>
  );
}
