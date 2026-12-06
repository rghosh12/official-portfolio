import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildSkillCategories } from "@/lib/skills";
import { SkillsExplorer } from "./SkillsExplorer";

/** Every skill, at the bottom of the home page: category dropdowns, then the orbit. */
export function Skills() {
  return (
    <Section id="skills" className="pb-0 md:pb-0 border-t border-[var(--border)]">
      <SectionHeading title="Skills & Technologies" />
      <SkillsExplorer categories={buildSkillCategories()} />
    </Section>
  );
}
