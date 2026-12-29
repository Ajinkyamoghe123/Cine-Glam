import { sitePath } from "../lib/site";

export function HeroShowreel({ showreelImage }: { showreelImage: string }) {
  return (
    <section className="hero hero--agency" aria-labelledby="hero-title">
      <img className="hero__media" src={sitePath(showreelImage)} alt="A film production clapperboard" width={2200} height={1467} fetchPriority="high" />
      <div className="hero__veil" />
      <div className="hero__content">
        <p className="eyebrow eyebrow--light">360° Marketing · Branding · Creative · Production · Influencer Management</p>
        <h1 id="hero-title">Your Complete 360° Brand &amp; Marketing Partner</h1>
        <p className="hero__message">We build brands. We create experiences. We drive growth.</p>
        <p className="hero__lede">One connected agency for brand strategy, creative production, digital growth and influencer marketing.</p>
        <div className="hero__actions">
          <a className="button button--light" href={sitePath("/contact")}>
            Let&apos;s Build Your Brand <span aria-hidden="true">→</span>
          </a>
          <a className="button button--outline-light" href={sitePath("/work")}>
            Explore Our Work <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
