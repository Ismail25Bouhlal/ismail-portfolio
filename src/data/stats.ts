import { profile } from "./profile";

export interface Stat {
  label: string;
  value: string;
}

export const stats: Stat[] = [
  { label: "Years Experience", value: profile.experience },
  { label: "Projects Delivered", value: profile.projects },
  { label: "Core Technologies", value: "7" },
];
