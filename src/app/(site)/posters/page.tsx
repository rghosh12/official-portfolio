import type { Metadata } from "next";
import { Posters } from "@/components/sections/Posters";

export const metadata: Metadata = {
  title: "Posters & Abstracts | Rupak Ghosh",
  description: "Research posters with abstracts and direct PDF links.",
};

export default function PostersPage() {
  return <Posters />;
}
