import {
  BrainCircuit,
  Dna,
  FolderGit2,
  Route as RouteIcon,
  ScanSearch,
  type LucideIcon,
} from "lucide-react";

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
] as const;

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  tag: string;
}

export const features: Feature[] = [
  {
    icon: BrainCircuit,
    title: "AI Skill Assessment",
    description:
      "Practical, scenario-based challenges that adapt as you answer, so you are measured on what you can actually do, not what you memorised.",
    tag: "Assess",
  },
  {
    icon: Dna,
    title: "Dynamic Skill DNA",
    description:
      "A living profile of your strengths across technical, analytical and human skills that updates every time you learn or build something new.",
    tag: "Profile",
  },
  {
    icon: ScanSearch,
    title: "Skill Gap Detection",
    description:
      "Compare your Skill DNA with the roles you are aiming for and see exactly which skills stand between you and that career.",
    tag: "Compare",
  },
  {
    icon: RouteIcon,
    title: "Personalized Learning Roadmap",
    description:
      "A step-by-step plan built around your gaps, your pace and your goals, with clear milestones instead of an endless course list.",
    tag: "Plan",
  },
  {
    icon: FolderGit2,
    title: "Project Evidence Analysis",
    description:
      "Submit your projects and let AI review them for the skills they prove, turning real work into evidence you can show.",
    tag: "Prove",
  },
];

export interface Step {
  title: string;
  description: string;
}

export const steps: Step[] = [
  {
    title: "Take practical assessments",
    description:
      "Start with short, hands-on challenges in the areas you care about. No trick questions, just real tasks.",
  },
  {
    title: "Add your project evidence",
    description:
      "Share coursework, side projects and hackathon builds. AI reads them for the skills they demonstrate.",
  },
  {
    title: "See your Skill DNA",
    description:
      "Get a clear picture of where you are strong, where you are growing and where the gaps are.",
  },
  {
    title: "Follow your roadmap",
    description:
      "Work through a personal plan and watch your Skill DNA evolve as you close each gap.",
  },
];

export const heroSkills = [
  { name: "Problem Solving", value: 86 },
  { name: "Data Analysis", value: 72 },
  { name: "Communication", value: 64 },
  { name: "System Design", value: 41 },
] as const;

export const heroSampleNote =
  "Illustrative example only. The profile and scores shown are placeholders, not real assessment results.";
