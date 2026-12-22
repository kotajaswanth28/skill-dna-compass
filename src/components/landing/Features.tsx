import { features } from "@/lib/landing-content";
import { SectionHeading } from "./SectionHeading";

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to know what you are good at"
          description="Five connected tools that turn assessments and real projects into a clear picture of your skills and a plan to grow them."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {features.map((feature, index) => (
            <li
              key={feature.title}
              className={`group rounded-3xl border border-border bg-card p-7 transition-colors hover:border-brand/50 ${
                index < 3 ? "lg:col-span-2" : "lg:col-span-3"
              } ${index === features.length - 1 ? "sm:col-span-2" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-muted text-brand transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="size-6" />
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {feature.tag}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{feature.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
