import type { ArcItem } from "@/components/ui/arc-gallery";
import {
  researchProjects,
  personalProjects,
  miniProjects,
  hackathonProjects,
  posters,
} from "@/data/resume";
import { yearIn } from "@/lib/timeline";
import { WorkGallery } from "./WorkGallery";

/* Stock photos (Unsplash) for each piece of work, keyed by id. */
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=1400&q=80&auto=format&fit=crop`;
const PHOTOS: Record<string, string> = {
  "neural-pathway": unsplash("1559757175-5700dde675bc"),
  "college-transfer": unsplash("1541339907198-e08756dedf3f"),
  "carta-clara": unsplash("1526554850534-7c78330d5f90"),
  seaside: unsplash("1502175353174-a7a70e73b362"),
  "biological-semiconductors": unsplash("1628595351029-c2bf17511435"),
  "microbes-to-minerals": unsplash("1518640467707-6811f4a6ab73"),
  "barn-owl-neurons": unsplash("1543549790-8b5f4a028cfb"),
  "dna-circuit": unsplash("1550751827-4bd374c3f58b"),
  moba: unsplash("1558857563-b371033873b8"),
  "cancer-sim": unsplash("1576086213369-97a306d36557"),
  "urban-wildlife": unsplash("1497752531616-c3afd9760a11"),
};

/* One short line per item where the data only has a long description. */
const LINES: Record<string, string> = {
  "carta-clara": "iPhone app that turns intimidating English mail into a plain summary, deadline and scam check.",
  seaside: "400+ LLM-driven agents living daily routines across a simulated Seattle.",
  moba: "AI drink recommender built on AWS PartyRock.",
};

type Work = ArcItem & { id: string; year: number };

/**
 * Projects, posters and abstracts as one gallery, newest first. The urban
 * wildlife project and its poster are the same work, so they share one panel
 * that opens the poster.
 */
function buildWork(): Work[] {
  const posterById = Object.fromEntries(posters.map((p) => [p.id, p]));
  const merged: Record<string, string> = { "urban-wildlife": "urban-wildlife-camera-traps" };
  const mergedPosters = new Set(Object.values(merged));

  const line = (label: string, year: number, text?: string | null) =>
    `${label} · ${year}${text ? ` — ${text}` : ""}`;

  const work: Work[] = [
    ...researchProjects.map((p) => {
      const poster = merged[p.id] ? posterById[merged[p.id]] : undefined;
      const year = poster?.year ?? yearIn(p.context) ?? 0;
      return {
        id: p.id,
        year,
        title: p.title,
        caption: line(poster ? "Research & poster" : "Research", year, p.impact),
        href: poster?.file ?? p.link ?? undefined,
        image: PHOTOS[p.id],
      };
    }),
    ...personalProjects.map((p) => {
      const year = yearIn(p.context) ?? 0;
      return { id: p.id, year, title: p.title, caption: line("Build", year, p.impact), href: p.link ?? undefined, image: PHOTOS[p.id] };
    }),
    ...hackathonProjects.map((p) => {
      const year = yearIn(p.event) ?? 0;
      const award = p.award.replace(/^🏆\s*/, "");
      return { id: p.id, year, title: p.title, caption: line(award, year, LINES[p.id]), href: p.link ?? undefined, image: PHOTOS[p.id] };
    }),
    ...miniProjects.map((p) => ({
      id: p.id,
      year: p.year,
      title: p.title,
      caption: line("Mini", p.year, LINES[p.id]),
      href: p.link ?? undefined,
      image: PHOTOS[p.id],
    })),
    ...posters
      .filter((p) => !mergedPosters.has(p.id))
      .map((p) => ({ id: p.id, year: p.year, title: p.title, caption: line(p.kind, p.year), href: p.file, image: PHOTOS[p.id] })),
  ];

  for (const w of work) if (!w.image) throw new Error(`No photo for "${w.id}"; add one to PHOTOS in Work.tsx.`);
  return work.sort((a, b) => b.year - a.year);
}

export function Work() {
  const items: ArcItem[] = buildWork().map(({ image, title, caption, href }) => ({ image, title, caption, href }));
  return <WorkGallery items={items} />;
}
