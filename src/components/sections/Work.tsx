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

/* Stock photos (Unsplash) for each piece of work, keyed by id. Requested at
   the panel's own 1.48:1 shape and about twice its largest on-screen width,
   so they stay sharp on retina screens; crop=entropy keeps the subject in frame. */
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=1800&h=1216&fit=crop&crop=entropy&q=85&auto=format`;
const PHOTOS: Record<string, string> = {
  "neural-pathway": unsplash("1719650592946-55163c4994cb"),
  "college-transfer": unsplash("1541339907198-e08756dedf3f"),
  "carta-clara": unsplash("1526554850534-7c78330d5f90"),
  seaside: unsplash("1502175353174-a7a70e73b362"),
  "biological-semiconductors": unsplash("1628595351029-c2bf17511435"),
  "microbes-to-minerals": unsplash("1726925998496-55604c88910b"),
  "barn-owl-neurons": unsplash("1558945657-484aa38065ec"),
  "dna-circuit": unsplash("1550751827-4bd374c3f58b"),
  moba: unsplash("1558857563-b371033873b8"),
  "cancer-sim": unsplash("1576086213369-97a306d36557"),
  "urban-wildlife": unsplash("1497752531616-c3afd9760a11"),
};

/* Shorter names for the panels, where the full title runs long. */
const SHORT: Record<string, string> = {
  "biological-semiconductors": "Biological Semiconductors",
  "microbes-to-minerals": "Microbes to Minerals",
  "barn-owl-neurons": "Barn Owl ICcl Neurons",
  "urban-wildlife": "Urban Wildlife Camera Traps",
  "cancer-sim": "Multi-hit Cancer Model",
  "dna-circuit": "DNA Circuit Board Perforation",
};

type Work = ArcItem & { id: string; year: number };
type Entry = Omit<Work, "title"> & { fullTitle: string };

/**
 * Projects, posters and abstracts as one gallery, newest first. Each panel
 * carries only a name and a "kind · year" tag. The urban wildlife project
 * and its poster are the same work, so they share one panel that opens the poster.
 */
function buildWork(): Work[] {
  const posterById = Object.fromEntries(posters.map((p) => [p.id, p]));
  const merged: Record<string, string> = { "urban-wildlife": "urban-wildlife-camera-traps" };
  const mergedPosters = new Set(Object.values(merged));

  const tag = (label: string, year: number) => `${label} · ${year}`;

  const work: Entry[] = [
    ...researchProjects.map((p) => {
      const poster = merged[p.id] ? posterById[merged[p.id]] : undefined;
      const year = poster?.year ?? yearIn(p.context) ?? 0;
      return {
        id: p.id,
        year,
        fullTitle: p.title,
        caption: tag(poster ? "Research & poster" : "Research", year),
        href: poster?.file ?? p.link ?? undefined,
        image: PHOTOS[p.id],
      };
    }),
    ...personalProjects.map((p) => {
      const year = yearIn(p.context) ?? 0;
      return { id: p.id, year, fullTitle: p.title, caption: tag("Build", year), href: p.link ?? undefined, image: PHOTOS[p.id] };
    }),
    ...hackathonProjects.map((p) => {
      const year = yearIn(p.event) ?? 0;
      const award = p.award.replace(/^🏆\s*/, "").split(" · ")[0];
      return { id: p.id, year, fullTitle: p.title, caption: tag(award, year), href: p.link ?? undefined, image: PHOTOS[p.id] };
    }),
    ...miniProjects.map((p) => ({
      id: p.id,
      year: p.year,
      fullTitle: p.title,
      caption: tag("Mini", p.year),
      href: p.link ?? undefined,
      image: PHOTOS[p.id],
    })),
    ...posters
      .filter((p) => !mergedPosters.has(p.id))
      .map((p) => ({ id: p.id, year: p.year, fullTitle: p.title, caption: tag(p.kind, p.year), href: p.file, image: PHOTOS[p.id] })),
  ];

  for (const w of work) if (!w.image) throw new Error(`No photo for "${w.id}"; add one to PHOTOS in Work.tsx.`);
  return work
    .map(({ fullTitle, ...w }) => ({ ...w, title: SHORT[w.id] ?? fullTitle }))
    .sort((a, b) => b.year - a.year);
}

export function Work() {
  const items: ArcItem[] = buildWork().map(({ image, title, caption, href }) => ({ image, title, caption, href }));
  return <WorkGallery items={items} />;
}
