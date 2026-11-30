import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InteractiveHoverLink } from "@/components/ui/interactive-hover-button";
import { CopyLinkButton } from "@/components/ui/CopyLinkButton";
import { posters, type Poster } from "@/data/resume";

const SITE = "rupakghosh.dev";

/**
 * Posters & Abstracts: just the poster, its title, and how to open it.
 * Each PDF is served from /public, so its path is a stable direct link;
 * each entry also has a page anchor (/posters#<id>).
 */
export function Posters() {
  const list = [...posters].sort((a, b) => b.year - a.year);

  return (
    <Section id="posters">
      <SectionHeading title="Posters & Abstracts" />
      <ul className="grid gap-6 md:grid-cols-2">
        {list.map((item) => (
          <PosterCard key={item.id} item={item} />
        ))}
      </ul>
    </Section>
  );
}

function PosterCard({ item }: { item: Poster }) {
  const hasImage = "image" in item;
  return (
    <li
      id={item.id}
      className="scroll-mt-24 flex flex-col rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
    >
      {/* Preview: a static image when available (works everywhere); otherwise
          a live PDF preview on larger screens only, since mobile browsers
          don't reliably render PDFs inline. */}
      <a
        href={item.file}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${item.title} (PDF)`}
        className={`relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-white aspect-[4/3] mb-4 ${
          hasImage ? "block" : "hidden sm:block"
        }`}
        style={{ textDecoration: "none" }}
      >
        {hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-contain"
          />
        ) : (
          <iframe
            src={`${item.file}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
            title={`${item.title} (preview)`}
            loading="lazy"
            tabIndex={-1}
            className="absolute inset-0 w-full h-full pointer-events-none"
          />
        )}
      </a>

      <h3 className="text-base sm:text-lg font-medium tracking-[-0.01em] text-[var(--text)] leading-snug">
        {item.title}
      </h3>

      <div className="mt-auto pt-5 flex flex-wrap items-center gap-3">
        <InteractiveHoverLink
          href={item.file}
          external
          text="View"
          variant="primary"
          trailingIcon={<ArrowUpRight size={16} aria-hidden="true" />}
        />
        <CopyLinkButton path={item.file} />
      </div>

      <a
        href={item.file}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 break-all label-mono text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
      >
        {SITE}
        {item.file}
      </a>
    </li>
  );
}
