import type { Metadata } from "next";
import "./globals.css";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { BackToTop } from "@/components/ui/BackToTop";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { SkipToContent } from "@/components/ui/SkipToContent";
import { FILM_SEEN_KEY } from "@/lib/intro";
import { generateMetadata, generatePersonSchema, generateWebSiteSchema } from "@/lib/seo";

export const metadata: Metadata = generateMetadata({
  title: "Rupak Ghosh",
  description:
    "Computational neuroscience and machine-learning researcher bridging wet-lab biology and code. Research across UT Austin, IISc, Seattle University, and Equilibrium Earth.",
  keywords: [
    "Computational Neuroscience",
    "Machine Learning",
    "Bioinformatics",
    "Research",
    "UT Austin",
    "IISc",
  ],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Hanken+Grotesk:wght@400;500;600&family=Instrument+Serif:ital@1&display=swap"
          rel="stylesheet"
        />
        {/* Before first paint: apply the saved theme and skip the intro film on repeat visits */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("${FILM_SEEN_KEY}"))d.setAttribute("data-film-seen","1");var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.setAttribute("data-theme",t);}catch(e){}})();`,
          }}
        />
        <noscript>
          <style>{`.ctsf{display:none}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generatePersonSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWebSiteSchema()) }}
        />
      </head>
      <body suppressHydrationWarning>
        <SkipToContent />
        <ThemeProvider>
          <ScrollProgress />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
