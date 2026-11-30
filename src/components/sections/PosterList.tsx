import { ArrowUpRight, Download, FileText } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InteractiveHoverLink } from "@/components/ui/interactive-hover-button";
import { CopyLinkButton } from "@/components/ui/CopyLinkButton";
import { posters } from "@/data/resume";

const SITE = "rupakghosh.dev";

/**
 * Posters, listed under Projects. Each PDF lives in /public/posters, so its
 * path is a stable direct link that can be shared on its own.
 */
export function PosterList() {
  if ((posters as readonly unknown[]).length === 0) return null;

  return (
    <div id="posters" className="mt-20 scroll-mt-24">
      <SectionHeading title="Posters" />

      <ul className="flex flex-col gap-6">
        {[...posters].sort((a, b) => b.year - a.year).map((poster) => (
          <li
            key={poster.id}
            className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6"
          >
            {/* Preview: a static image when the poster has one (works everywhere);
                otherwise a live PDF preview on larger screens only, since mobile
                browsers don't reliably render PDFs inline. */}
            <a
              href={poster.file}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open poster: ${poster.title} (PDF)`}
              className={`relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-white aspect-[4/3] group ${
                "image" in poster ? "block" : "hidden sm:block"
              }`}
              style={{ textDecoration: "none" }}
            >
              {"image" in poster ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={poster.image}
                  alt={`Poster: ${poster.title}`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-contain"
                />
              ) : (
                <iframe
                  src={`${poster.file}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                  title={`${poster.title} (preview)`}
                  loading="lazy"
                  tabIndex={-1}
                  className="absolute inset-0 w-full h-full pointer-events-none"
                />
              )}
              <span className="absolute inset-0 flex items-end justify-end p-3 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] px-3 py-1.5 label-mono">
                  Open full poster <ArrowUpRight size={12} aria-hidden="true" />
                </span>
              </span>
            </a>

            <div className="flex flex-col">
              <span className="inline-flex items-center gap-2 label-mono text-[var(--muted)]">
                <FileText size={13} className="text-[var(--accent)]" aria-hidden="true" />
                Poster · {poster.year}
              </span>
              <h3 className="mt-2 text-lg font-medium tracking-[-0.01em] text-[var(--text)] leading-snug">
                {poster.title}
              </h3>
              <p className="font-mono text-sm text-[var(--text-secondary)] mt-2">{poster.authors}</p>
              <p className="label-mono text-[var(--muted)] mt-1">{poster.context}</p>
              <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">{poster.summary}</p>

              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics">
                {poster.topics.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-[0.6875rem] text-[var(--muted)]"
                  >
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
                <InteractiveHoverLink
                  href={poster.file}
                  external
                  text="View poster"
                  variant="primary"
                  trailingIcon={<ArrowUpRight size={16} aria-hidden="true" />}
                />
                <CopyLinkButton path={poster.file} />
                <a
                  href={poster.file}
                  download
                  className="box-btn box-btn--icon"
                  aria-label={`Download ${poster.title} (PDF)`}
                  title="Download PDF"
                >
                  <Download size={16} aria-hidden="true" />
                </a>
              </div>

              {/* The direct link itself, visible and selectable */}
              <a
                href={poster.file}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 break-all label-mono text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
              >
                {SITE}
                {poster.file}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
