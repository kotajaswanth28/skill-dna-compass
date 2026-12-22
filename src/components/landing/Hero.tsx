import { ArrowRight } from "lucide-react";

import { SkillDnaCard } from "./SkillDnaCard";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 md:pt-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10 lg:pb-28">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span className="size-1.5 rounded-full bg-brand" />
            AI skill intelligence for students
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
            Discover Your True Skills.{" "}
            <span className="text-gradient-brand">Build Your Future.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            FutureSkills DNA helps college students discover, evaluate and develop their
            real-world skills through practical assessments and evidence from the projects
            they have actually built.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Get Started
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-full border border-input bg-card px-7 py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-accent"
            >
              Explore Features
            </a>
          </div>
        </div>

        <SkillDnaCard />
      </div>
    </section>
  );
}
