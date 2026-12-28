import { About } from "@/components/portfolio/about";
import { Book } from "@/components/portfolio/book";
import { CreativeWork } from "@/components/portfolio/creative-work";
import { ExperienceTabs } from "@/components/portfolio/experience-tabs";
import { Hero } from "@/components/portfolio/hero";
import { Projects } from "@/components/portfolio/projects";
import { SectionHeader } from "@/components/portfolio/section-header";
import { SiteNav } from "@/components/portfolio/site-nav";

export default function PortfolioPage() {
  return (
    <>
      <div className="bg-glow" aria-hidden="true" />
      <SiteNav />
      <main className="page-container">
        <Hero />
        <About />
        <section id="experience" className="content-section">
          <SectionHeader title="experience" />
          <ExperienceTabs />
          <CreativeWork />
        </section>
        <Projects />
        <Book />
        <footer className="site-footer">
          <p>Built by Shelby Schweitzer · Orlando, FL ·</p>
          <p className="footer-sub">All rights reserved. © 2026</p>
        </footer>
      </main>
    </>
  );
}
