import type { Metadata } from "next";
import { ArrowLink } from "../../components/arrow-link";
import { WorkGrid } from "../../components/work-grid";
import { projects } from "../../lib/content";
import { sitePath } from "../../lib/site";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Explore CineGlam Media's brand campaigns, photography, films, social content and creative work.",
};

export default function WorkPage() {
  const featured = projects.find((project) => project.slug === "asankhrang-fashion") ?? projects[0];

  return (
    <div className="work-index-page">
      <header className="work-index-hero">
        <div className="work-index-hero__topline"><span>Ideas made visible</span><span>Portfolio / 2026</span></div>
        <div className="work-index-hero__intro">
          <p className="eyebrow">Selected work <span>/ {projects.length} projects</span></p>
          <h1>Different brands.<br /><em>Distinct points of view.</em></h1>
          <div><p>A mix of strategy, content and production shaped around what each brand needs to say.</p><a className="button button--light" href="/contact">Have a project in mind? <span aria-hidden="true">↗</span></a></div>
        </div>
        <a className="work-feature" data-reveal href={sitePath(`/work/${featured.slug}`)}>
          <img src={sitePath(featured.image)} alt={`${featured.title} featured project`} />
          <span className="work-feature__veil" />
          <span className="work-feature__label"><i /> Featured project / 01</span>
          <span className="work-feature__details"><span><small>{featured.meta}</small><b>{featured.title}</b></span><i aria-hidden="true">↗</i></span>
        </a>
      </header>
      <section className="work-index-list" aria-labelledby="all-work-title">
        <div className="work-index-list__heading"><div><p className="eyebrow">The full collection</p><h2 id="all-work-title">Explore the work.</h2></div><span>Filter by craft, category or curiosity.</span></div>
        <WorkGrid projects={projects} showFilters />
      </section>
      <section className="work-index-cta"><p className="eyebrow eyebrow--light">Have a good one in mind?</p><h2>Let’s make it<br /><em>happen.</em></h2><ArrowLink href="/contact" variant="light">Start a project</ArrowLink></section>
    </div>
  );
}
