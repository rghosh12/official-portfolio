import { ArrowUpRight, Download, FileText } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InteractiveHoverLink } from "@/components/ui/interactive-hover-button";
import { CopyLinkButton } from "@/components/ui/CopyLinkButton";
import { posters, type Poster } from "@/data/resume";

const SITE = "rupakghosh.dev";

/**
 * Posters & Abstracts page. Each entry (poster or abstract) has:
 * - a direct PDF link (/posters/<file>.pdf, served from /public)
 * - an anchor on this page (/posters#<id>) that opens straight to its abstract
 */
export function Posters() {
  const list = [...posters].sort((a, b) => b.year - a.year);

  return (
    <Section id="posters">
      <SectionHeading title="Posters & Abstracts" />

      {/* Quick index */}
      <nav aria-label="Posters and abstracts" className="mb-10">
        <ol className="flex flex-col divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {list.map((p, i) => (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
                className="group flex items-baseline gap-4 py-3 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                style={{ textDecoration: "none" }}
              >
                <span className="label-mono text-[var(--muted)] shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-sm sm:text-base">{p.title}</span>
                <span className="label-mono text-[var(--muted-dark)] shrink-0 hidden sm:inline">{p.kind}</span>
                <span className="label-mono text-[var(--muted)] shrink-0">{p.year}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="flex flex-col gap-10">
        {list.map((poster) => (
          <PosterArticle key={poster.id} poster={poster} />
        ))}
      </div>
    </Section>
  );
}

function PosterArticle({ poster }: { poster: Poster }) {
  const hasImage = "image" in poster;
  return (
    <article
      id={poster.id}
      aria-labelledby={`${poster.id}-title`}
      className="scroll-mt-24 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6"
    >
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        {/* Preview: a static image when available (works everywhere); otherwise
            a live PDF preview on larger screens only, since mobile browsers
            don't reliably render PDFs inline. */}
        <a
          href={poster.file}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${poster.kind.toLowerCase()}: ${poster.title} (PDF)`}
          className={`relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-white aspect-[4/3] group ${
            hasImage ? "block" : "hidden sm:block"
          }`}
          style={{ textDecoration: "none" }}
        >
          {hasImage ? (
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
              Open full {poster.kind.toLowerCase()} <ArrowUpRight size={12} aria-hidden="true" />
            </span>
          </span>
        </a>

        <div className="flex flex-col">
          <span className="inline-flex items-center gap-2 label-mono text-[var(--muted)]">
            <FileText size={13} className="text-[var(--accent)]" aria-hidden="true" />
            {poster.kind} · {poster.year}
          </span>
          <h3
            id={`${poster.id}-title`}
            className="mt-2 text-lg sm:text-xl font-medium tracking-[-0.01em] text-[var(--text)] leading-snug"
          >
            {poster.title}
          </h3>
          <p className="font-mono text-sm text-[var(--text-secondary)] mt-2">{poster.authors}</p>
          <p className="label-mono text-[var(--muted)] mt-1">{poster.context}</p>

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
              text={`View ${poster.kind.toLowerCase()}`}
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
      </div>

      <section aria-label="Abstract" className="mt-6 pt-6 border-t border-[var(--border)]">
        <h4 className="label-mono text-[var(--accent)] mb-3">Abstract</h4>
        <div className="flex flex-col gap-3 max-w-3xl">
          {poster.abstract.map((para, i) => (
            <p key={i} className="text-[0.9375rem] text-[var(--text-secondary)] leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </section>
    </article>
  );
}
