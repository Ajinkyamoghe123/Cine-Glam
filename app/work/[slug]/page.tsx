import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLink } from "../../../components/arrow-link";
import { LazyFilmPlayer } from "../../../components/lazy-film-player";
import { projectStories } from "../../../lib/project-stories";
import { projects } from "../../../lib/content";
import { sitePath } from "../../../lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);

  return {
    title: project?.title ?? "Project",
    description: project?.summary ?? "Selected CineGlam Media work.",
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  const galleryImages = project?.gallery ?? (project ? [project.image] : []);
  const videos = project?.videos ?? (project?.embedUrl ? [{ label: project.sourceLabel ?? "Selected film", embedUrl: project.embedUrl }] : []);

  if (!project) notFound();
  const story = projectStories[project.slug];

  return (
    <div className="project-page">
      <div className="project-page__topline">
        <a className="back-link back-link--static" href={sitePath("/work")}>← Back to Work</a>
        <span>Project / {project.client}</span>
      </div>

      <section className="project-page__hero" aria-labelledby="project-title">
        <div
          className="project-page__hero-image"
          style={{
            backgroundImage: `url(${sitePath(project.image)})`,
            backgroundPosition: project.heroFit === "contain" ? "right center" : "center",
            backgroundSize: project.heroFit === "contain" ? "auto 100%" : "cover",
          }}
        />
        <div className="project-page__hero-veil" />
        <div className="project-page__hero-content">
          <p className="eyebrow eyebrow--light">{project.meta}</p>
          <h1 id="project-title">{project.title}</h1>
          <p>{project.summary}</p>
        </div>
      </section>

      <section className="project-story" aria-labelledby="project-story-title">
        <div className="project-story__heading">
          <p className="eyebrow">Case study</p>
          <h2 id="project-story-title">The business behind the work.</h2>
          <p>The creative objective and approach below describe the portfolio work, rather than a confirmed client brief.</p>
        </div>
        <dl className="project-story__grid">
          <div><dt>Client</dt><dd>{project.client}</dd></div>
          <div><dt>Challenge / creative objective</dt><dd>{story?.challenge ?? project.summary}</dd></div>
          <div><dt>Our strategy / creative approach</dt><dd>{story?.strategy ?? project.summary}</dd></div>
          <div><dt>Services delivered</dt><dd><ul>{(story?.services ?? project.categories).map((service) => <li key={service}>{service}</li>)}</ul></dd></div>
          <div className="project-story__outcome"><dt>Final outcome</dt><dd>{story?.approvedOutcome ?? `The portfolio includes ${[videos.length ? `${videos.length} ${videos.length === 1 ? "film" : "films"}` : "", galleryImages.length ? `${galleryImages.length} selected ${galleryImages.length === 1 ? "image" : "images"}` : ""].filter(Boolean).join(" and ")}. Client-approved business impact metrics have not been provided.`}</dd></div>
        </dl>
      </section>

      {videos.length > 0 ? (
        <section className="project-page__film" aria-labelledby="project-film-title">
          <div className="project-page__film-heading">
            <p className="eyebrow">Selected film</p>
            <div>
              <h2 id="project-film-title">{videos.length > 1 ? "A selection of the films." : "See it in motion."}</h2>
              <span>{videos.length} {videos.length === 1 ? "film" : "films"}</span>
            </div>
          </div>
          <div className={`project-page__film-grid${videos.length === 1 ? " project-page__film-grid--single" : ""}`}>
            {videos.map((video, index) => (
              <article className="project-page__film-card" key={video.embedUrl}>
                <div className="project-page__player">
                  <LazyFilmPlayer
                    embedUrl={video.embedUrl}
                    poster={sitePath(project.gallery?.[index] ?? project.image)}
                    title={`${project.title} ${video.label}`}
                  />
                </div>
                <p>{video.label}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="project-page__gallery" aria-labelledby="project-gallery-title">
        <div className="project-page__gallery-heading">
          <div>
            <p className="eyebrow">{galleryImages.length > 1 ? "Selected frames" : "Featured frame"}</p>
            <h2 id="project-gallery-title">{galleryImages.length > 1 ? "More from the shoot." : "The visual language."}</h2>
          </div>
          <span>{galleryImages.length} images</span>
        </div>
        <div className={`project-gallery-grid${galleryImages.length === 1 ? " project-gallery-grid--single" : ""}${project.galleryLayout === "portrait" ? " project-gallery-grid--portrait" : ""}`}>
          {galleryImages.map((image, index) => (
            <figure className="project-gallery-item" key={image}>
              <img
                src={sitePath(image)}
                alt={`${project.title} project frame ${index + 1}`}
                width={1200}
                height={1600}
                loading={index < 4 ? "eager" : "lazy"}
                decoding="async"
              />
            </figure>
          ))}
        </div>
      </section>

      <section className="project-page__details" aria-label="Project details">
        <div><span>Client</span><strong>{project.client}</strong></div>
        <div><span>Focus</span><strong>{project.categories.join(" / ")}</strong></div>
        <div><span>Next</span><ArrowLink href="mailto:ajinkyamoghe2@gmail.com?subject=Let%E2%80%99s%20build%20my%20brand">Let&apos;s Build Your Brand</ArrowLink></div>
      </section>
    </div>
  );
}
