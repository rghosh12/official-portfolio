import type { Metadata } from "next";
import { Work } from "@/components/sections/Work";

export const metadata: Metadata = {
  title: "Projects | Rupak Ghosh",
  description: "Research, builds, hackathons, posters and abstracts.",
};

export default function ProjectsPage() {
  return <Work />;
}
