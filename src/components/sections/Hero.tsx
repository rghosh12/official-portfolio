import Image from "next/image";
import { profile } from "@/data/resume";
import { StripClock } from "@/components/ui/strip-clock";
import { InteractiveHoverLink } from "@/components/ui/interactive-hover-button";

/** Name, two actions, local time. Everything else lives on its own page. */
export function Hero() {
  const city = profile.location.replace(/\s+\d{5}$/, "");

  return (
    <section id="home" className="px-6 sm:px-12 lg:px-24 pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[minmax(0,1fr)_auto] gap-12 lg:gap-16 items-end">
        <div>
          <Image
            src="/images/profile.png"
            alt="Rupak Ghosh"
            width={96}
            height={96}
            priority
            className="mb-10 w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover object-center border border-[var(--border-hover)]"
          />
          <h1 className="text-6xl sm:text-8xl font-[600] tracking-[-0.03em] leading-[0.92] text-[var(--text)]">
            Rupak
            <br />
            Ghosh
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <InteractiveHoverLink href="/projects" text="View Projects" variant="primary" />
            <InteractiveHoverLink href="/contact" text="Get in Touch" />
          </div>
        </div>

        <StripClock timeZone="America/Los_Angeles" place={city} />
      </div>
    </section>
  );
}
