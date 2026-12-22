import { heroSampleBadge, heroSampleNote, heroSkills } from "@/lib/landing-content";

const RUNGS = 14;
const HEIGHT = 420;
const CENTER = 60;
const AMPLITUDE = 34;

const rungs = Array.from({ length: RUNGS }, (_, i) => {
  const angle = (i / (RUNGS - 1)) * Math.PI * 3;
  const offset = Math.sin(angle) * AMPLITUDE;
  return {
    y: Number((20 + (i * (HEIGHT - 40)) / (RUNGS - 1)).toFixed(1)),
    x1: Number((CENTER - offset).toFixed(1)),
    x2: Number((CENTER + offset).toFixed(1)),
    front: Math.cos(angle) > 0,
  };
});

function Helix() {
  return (
    <svg
      viewBox={`0 0 120 ${HEIGHT}`}
      className="animate-helix h-full w-auto"
      aria-hidden="true"
    >
      {rungs.map((r) => (
        <g key={r.y}>
          <line
            x1={r.x1}
            y1={r.y}
            x2={r.x2}
            y2={r.y}
            stroke="var(--border)"
            strokeWidth="1.5"
          />
          <circle cx={r.x1} cy={r.y} r={r.front ? 5 : 3.2} fill="var(--brand)" />
          <circle cx={r.x2} cy={r.y} r={r.front ? 3.2 : 5} fill="var(--brand-2)" />
        </g>
      ))}
    </svg>
  );
}

export function SkillDnaCard() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        className="absolute -inset-10 -z-10 rounded-full bg-gradient-brand opacity-20 blur-3xl"
        aria-hidden="true"
      />
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 rounded-3xl border border-border bg-card/80 p-6 shadow-card backdrop-blur-sm sm:p-7">
        <p className="col-span-2 justify-self-start rounded-full border border-brand/40 bg-brand/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-brand">
          {heroSampleBadge}
        </p>
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Sample Skill DNA
          </p>
          <p className="mt-2 font-display text-2xl font-semibold">Aarav · CS, Year 3</p>

          <ul className="mt-7 space-y-5">
            {heroSkills.map((skill) => (
              <li key={skill.name}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="truncate font-medium">{skill.name}</span>
                  <span className="font-mono text-muted-foreground">{skill.value}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-gradient-brand"
                    style={{ width: `${skill.value}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-7 rounded-2xl border border-border bg-surface p-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-brand">
              Gap detected
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              System Design is 34 points below your target role. 3 roadmap steps suggested.
            </p>
          </div>
        </div>
        <div className="h-88 shrink-0 sm:h-96">
          <Helix />
        </div>
      </div>
      <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
        {heroSampleNote}
      </p>
    </div>
  );
}
