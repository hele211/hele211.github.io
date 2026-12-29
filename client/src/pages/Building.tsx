import { Header, Footer } from "@/components/portfolio/Layout";
import { ProjectEntries } from "@/components/portfolio/ProjectEntries";
import { usePageMetadata } from "@/components/portfolio/usePageMetadata";

export default function Building() {
  usePageMetadata(
    "Building — Le He",
    "Instruments and software Le He builds for the lab: LNP instrumentation, cRICKnote, and autoScale."
  );
  return (
    <>
      <Header />
      <main id="main" className="shell page-narrow page-pad">
        <p className="section-label">Building</p>
        <h1 className="page-title">
          Tools <em>for the bench.</em>
        </h1>
        <p className="page-lede">
          Instruments and software I build around real research needs — from an
          mRNA–LNP mixer to a notebook for AI agents.
        </p>
        <div className="page-list">
          <ProjectEntries detailed />
        </div>
      </main>
      <Footer />
    </>
  );
}
