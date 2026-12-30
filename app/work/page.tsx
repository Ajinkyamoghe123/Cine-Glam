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
          <svg className="work-feature__camera" viewBox="0 0 320 210" role="img" aria-label="An animated camera moves into position and takes the featured photograph">
            <defs><radialGradient id="camera-glass" cx="35%" cy="28%"><stop offset="0" stopColor="#7a9aa0" /><stop offset=".4" stopColor="#283944" /><stop offset="1" stopColor="#0b1117" /></radialGradient></defs>
            <path className="work-feature__camera-body" d="M55 60h52l17-24h74l18 24h42a18 18 0 0 1 18 18v82a18 18 0 0 1-18 18H55a18 18 0 0 1-18-18V78a18 18 0 0 1 18-18Z" />
            <path className="work-feature__camera-top" d="M125 36h73l18 24h-108Z" />
            <path className="work-feature__camera-grip" d="M239 80h23v76h-23Z" />
            <circle className="work-feature__lens-ring" cx="157" cy="119" r="47" />
            <circle className="work-feature__lens-mid" cx="157" cy="119" r="35" />
            <circle className="work-feature__lens-glass" cx="157" cy="119" r="25" />
            <path className="work-feature__lens-glint" d="M145 100a21 21 0 0 1 17-4" />
            <rect className="work-feature__flash" x="222" y="70" width="24" height="12" rx="3" />
            <circle className="work-feature__shutter" cx="212" cy="51" r="7" />
            <rect className="work-feature__viewfinder" x="75" y="48" width="38" height="12" rx="3" />
          </svg>
          <span className="work-feature__flash-burst" aria-hidden="true" />
          <span className="work-feature__veil" />
          <span className="work-feature__label"><i /> Featured project / 01</span>
          <span className="work-feature__details"><span><small>{featured.meta}</small><b>{featured.title}</b></span><i aria-hidden="true">↗</i></span>
        </a>
      </header>
      <section className="work-index-list" aria-labelledby="all-work-title">
        <div className="work-index-list__heading"><div><p className="eyebrow">The full collection</p><h2 id="all-work-title">Explore the work.</h2></div><span>Filter by craft, category or curiosity.</span></div>
        <WorkGrid projects={projects.filter((project) => project.featured)} showFilters />
      </section>
      <section className="work-index-cta"><p className="eyebrow eyebrow--light">Have a good one in mind?</p><h2>Let’s make it<br /><em>happen.</em></h2><ArrowLink href="/contact" variant="light">Start a project</ArrowLink></section>
    </div>
  );
}
