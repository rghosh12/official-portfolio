import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { SkyBackdrop } from "@/components/ui/SkyBackdrop";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkyBackdrop />
      <Nav />
      <main id="main-content" className="pt-14 min-h-[calc(100vh-8rem)]">
        {children}
      </main>
      <Footer />
    </>
  );
}
