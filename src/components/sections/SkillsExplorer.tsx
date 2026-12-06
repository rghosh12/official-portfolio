"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SkillLogo } from "@/components/ui/SkillLogo";
import OrbitingCirclesGlobe, { type Orbit } from "@/components/ui/orbiting-circles-02";
import type { SkillCategory } from "@/lib/skills";

const skillId = (categoryKey: string, name: string) =>
  `skill-${categoryKey}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

/* Inner → outer ring: AI + cloud, then frontend + backend, then languages + data. */
const RINGS: { size: string; duration: number; keys: string[] }[] = [
  { size: "w-[27.5rem] h-[27.5rem] md:w-[45rem] md:h-[45rem]", duration: 38, keys: ["aiDevelopment", "awsServices"] },
  { size: "w-[37.5rem] h-[37.5rem] md:w-[55rem] md:h-[55rem]", duration: 52, keys: ["frontend", "backend"] },
  { size: "w-[45rem] h-[45rem] md:w-[66.25rem] md:h-[66.25rem]", duration: 66, keys: ["languages", "database"] },
];

/**
 * Skills as category dropdowns, with the orbit below as a way in:
 * clicking a logo in the orbit opens its category, scrolls to it and
 * highlights that skill; clicking a skill in a dropdown opens its website.
 */
export function SkillsExplorer({ categories }: { categories: SkillCategory[] }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const [highlight, setHighlight] = useState<string | null>(null);
  const clearTimer = useRef<number | undefined>(undefined);

  const toggle = (key: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const reveal = useCallback((id: string) => {
    const categoryKey = categories.find((c) => c.items.some((s) => skillId(c.key, s.name) === id))?.key;
    if (!categoryKey) return;
    setOpen((prev) => new Set(prev).add(categoryKey));
    setHighlight(id);
    window.clearTimeout(clearTimer.current);
    clearTimer.current = window.setTimeout(() => setHighlight(null), 2600);
    // Let the dropdown start opening, then glide to the skill.
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        document.getElementById(`skills-card-${categoryKey}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
      )
    );
  }, [categories]);

  useEffect(() => () => window.clearTimeout(clearTimer.current), []);

  const byKey = Object.fromEntries(categories.map((c) => [c.key, c]));
  const orbits: Orbit[] = RINGS.map((ring) => ({
    size: ring.size,
    duration: ring.duration,
    icons: ring.keys.flatMap((k) =>
      (byKey[k]?.items ?? []).map((skill) => ({
        id: skillId(k, skill.name),
        label: `${skill.name}: show in ${byKey[k].label}`,
        node: <SkillLogo skill={skill} />,
      }))
    ),
  }));

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 items-start">
        {categories.map((category) => {
          const isOpen = open.has(category.key);
          const panelId = `skills-panel-${category.key}`;
          return (
            <section
              key={category.key}
              id={`skills-card-${category.key}`}
              className={`rounded-[var(--radius-xl)] border bg-[var(--surface)] transition-colors duration-300 scroll-mt-28 ${
                isOpen ? "border-[var(--border-hover)]" : "border-[var(--border)] hover:border-[var(--border-hover)]"
              }`}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(category.key)}
                  className="w-full flex items-center justify-between gap-3 p-5 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex -space-x-1.5 shrink-0" aria-hidden="true">
                      {category.items.slice(0, 3).map((skill) => (
                        <span
                          key={skill.name}
                          className="w-6 h-6 rounded-full bg-[#F4F6EC] p-1 ring-2 ring-[var(--surface)] flex items-center justify-center"
                        >
                          <SkillLogo skill={skill} />
                        </span>
                      ))}
                    </span>
                    <span className="text-base font-medium leading-snug text-[var(--text)]">{category.label}</span>
                  </span>
                  <span className="flex items-center gap-3 shrink-0">
                    <span className="label-mono text-[var(--muted)]">
                      {String(category.items.length).padStart(2, "0")}
                    </span>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`text-[var(--muted)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <ul className="flex flex-wrap gap-2 px-5 pb-5">
                    {category.items.map((skill) => {
                      const id = skillId(category.key, skill.name);
                      const lit = highlight === id;
                      return (
                        <li key={skill.name}>
                          <a
                            id={id}
                            href={skill.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${skill.name} (official site)`}
                            className={`group inline-flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3 text-[0.8125rem] transition-[color,border-color,box-shadow] duration-300 ${
                              lit
                                ? "border-[var(--accent)] text-[var(--text)] bg-[var(--surface-2)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_25%,transparent)]"
                                : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                            }`}
                            style={{ textDecoration: "none" }}
                          >
                            <span className="w-6 h-6 rounded-full bg-[#F4F6EC] p-1 flex items-center justify-center shrink-0">
                              <SkillLogo skill={skill} />
                            </span>
                            {skill.name}
                            <ArrowUpRight
                              size={12}
                              aria-hidden="true"
                              className={`-ml-1 transition-opacity ${lit ? "opacity-70" : "opacity-0 group-hover:opacity-70"}`}
                            />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <OrbitingCirclesGlobe
        className="mt-16"
        orbits={orbits}
        onSelect={reveal}
        center={
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/logos/orbit-core.png"
            alt=""
            width={96}
            height={96}
            className="w-16 h-16 md:w-24 md:h-24 rounded-full"
            style={{
              boxShadow:
                "0 0 0 2px var(--border-hover), 0 0 32px color-mix(in srgb, var(--accent) 35%, transparent)",
            }}
          />
        }
      />
    </>
  );
}
