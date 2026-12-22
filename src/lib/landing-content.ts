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
  { label: "FAQ", href: "#faq" },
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

export const heroSampleBadge = "Demo profile – sample data";

export interface Faq {
  question: string;
  answer: string;
  /**
   * Marks placeholder copy that is not final. The FAQ always shows the provisional
   * label and notice for these answers; remove the flag only when final copy replaces it.
   */
  provisional?: true;
}

/** Flip to true only when the owner has supplied the final, approved privacy policy. */
export const privacyPolicyFinal = false;

export const provisionalLabel = "Provisional";
export const provisionalNotice =
  "Provisional placeholder. This is not a final or approved privacy policy.";

export const faqs: Faq[] = [
  {
    question: "What is FutureSkills DNA?",
    answer:
      "FutureSkills DNA is an AI-powered platform for college students. It helps you discover, evaluate and develop your real-world skills using practical assessments and evidence from the projects you have built.",
  },
  {
    question: "How does the skill assessment work?",
    answer:
      "You complete short, hands-on challenges based on realistic scenarios rather than memorised theory. The AI looks at how you approach and solve each task, and adjusts the difficulty as you go, to estimate your level in each skill.",
  },
  {
    question: "What is my Skill DNA?",
    answer:
      "Your Skill DNA is a profile of your strengths across technical, analytical and human skills. It is dynamic: it updates whenever you take a new assessment or add new project evidence, so it reflects where you are now.",
  },
  {
    question: "How does skill gap detection work?",
    answer:
      "You choose the roles or career paths you are aiming for. FutureSkills DNA compares the skills those roles call for with your current Skill DNA and highlights the skills where you are furthest from the target.",
  },
  {
    question: "How do I interpret my learning roadmap?",
    answer:
      "The roadmap is an ordered list of steps, starting with the gaps that matter most for your goals. Each step names the skill it builds and a milestone that shows you have reached it. Treat it as a guide, not a deadline: it adjusts as your Skill DNA changes.",
  },
  {
    question: "What project evidence can I use?",
    answer:
      "Anything you have genuinely worked on: coursework and capstone projects, personal or side projects, hackathon builds, internship work you are allowed to share, research and open-source contributions. The AI reviews what you submit for the skills it demonstrates.",
  },
  {
    question: "How is my student data kept private?",
    answer:
      "This page is an early preview and does not collect any student data. Accounts, assessments and project uploads are not available yet, and a full privacy policy explaining what is collected and how it is used will be published before they launch. This answer is provisional and will be replaced once the final privacy policy is available.",
    provisional: true,
  },
];
