import {
  Braces,
  Code,
  Database,
  GitBranch,
  HardDrive,
  Laptop,
  Layers,
  MonitorCog,
  Server,
  Terminal,
  ToyBrick,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface SkillItem {
  name: string;
  icon: LucideIcon;
}

export interface SkillGroup {
  title: string;
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: Laptop },
      { name: "Next.js", icon: Layers },
      { name: "TypeScript", icon: Braces },
      { name: "Vue.js", icon: MonitorCog },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: Server },
      { name: "REST APIs", icon: Terminal },
      { name: "Prisma", icon: Wrench },
      { name: "PHP", icon: Code },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "PostgreSQL", icon: Database },
      { name: "MongoDB", icon: Database },
      { name: "Redis", icon: Database },
      { name: "Solana/Web3", icon: ToyBrick },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "GitHub", icon: GitBranch },
      { name: "Docker", icon: Layers },
      { name: "Linux", icon: HardDrive },
      { name: "C Programming", icon: Code },
    ],
  },
];
