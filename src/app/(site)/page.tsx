import { CabinToSkyFilmHero, type FilmCopy } from "@/components/ui/cabin-to-sky-film-hero";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";

/* The intro film's titles. *word* sets that word in the serif accent. */
const FILM_COPY: FilmCopy = {
  cold: { label: "Portfolio", lines: ["Research at", "every *scale.*"] },
  inside: { label: "From the bench" },
  distance: { label: "Perspective", lines: ["Distance", "changes", "everything."] },
  final: { label: "Seattle, WA", lines: ["From molecules", "to *systems.*"] },
};

export default function HomePage() {
  return (
    <>
      <CabinToSkyFilmHero copy={FILM_COPY} label="Intro film" />
      <Hero />
      <Skills />
    </>
  );
}
