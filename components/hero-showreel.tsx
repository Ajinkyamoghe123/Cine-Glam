import { sitePath } from "../lib/site";

const workImages = [
  {
    src: "/work/rivaazz-01.jpg",
    alt: "Fashion campaign work for Rivaazz",
    label: "Brand campaign / Fashion",
    className: "agency-hero__photo--lead",
  },
  {
    src: "/work/business-education-01.jpg",
    alt: "Social video content created for an education series",
    label: "Social content / Education",
    className: "agency-hero__photo--social",
  },
  {
    src: "/work/grah-shobha.jpg",
    alt: "Home and lifestyle content for Grah Shobha",
    label: "Brand content / Lifestyle",
    className: "agency-hero__photo--lifestyle",
  },
];

export function HeroShowreel() {
  return (
    <section className="hero agency-hero" aria-labelledby="hero-title">
      <div className="agency-hero__copy">
        <p className="eyebrow agency-hero__eyebrow">
          Brand strategy <span>·</span> Social media <span>·</span> Paid campaigns <span>·</span> Production
        </p>
        <h1 id="hero-title">Everything your brand needs to <em>grow.</em></h1>
        <p className="agency-hero__message">One connected team for strategy, marketing and creative.</p>
        <p className="agency-hero__lede">
          We help businesses build a clear brand, show up consistently, and reach the right people through social, advertising, photography and video.
        </p>
        <div className="hero__actions agency-hero__actions">
          <a className="button button--ink" href="/contact">
            Let&apos;s Build Your Brand <span aria-hidden="true">→</span>
          </a>
          <a className="button button--outline-ink" href={sitePath("/work")}>
            See Our Work <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="agency-hero__proofline" aria-label="CineGlam connects brand strategy, social content, advertising, and production">
          <span>01 / Define</span>
          <span>02 / Create</span>
          <span>03 / Activate</span>
          <span>04 / Grow</span>
        </div>
      </div>

      <div className="agency-hero__visual" role="group" aria-label="A sample of CineGlam Media's brand, social, and lifestyle work">
        {workImages.map((image, index) => (
          <figure className={`agency-hero__photo ${image.className}`} key={image.src}>
            <img src={sitePath(image.src)} alt={image.alt} width={1200} height={900} fetchPriority={index === 0 ? "high" : undefined} />
            <figcaption><span>{String(index + 1).padStart(2, "0")}</span>{image.label}</figcaption>
          </figure>
        ))}
        <div className="agency-hero__orbit" aria-hidden="true">
          <span className="agency-hero__orbit-label">Strategy · Creative · Growth</span>
          <span className="agency-hero__orbit-core">360°</span>
        </div>
        <div className="agency-hero__note">
          <span className="eyebrow">One connected partner</span>
          <strong>From brand thinking to the work people see.</strong>
        </div>
        <div className="hero-reel" aria-label="Social reel preview: brand content in motion">
          <div className="hero-reel__top"><span><i /> NOW CUTTING</span><b>00:24</b></div>
          <img src={sitePath("/work/business-education-01.jpg")} alt="A frame from a short-form social video" width={600} height={900} />
          <div className="hero-reel__shade" />
          <span className="hero-reel__play" aria-hidden="true">▶</span>
          <div className="hero-reel__caption"><small>SHORT-FORM / SOCIAL</small><strong>Make them<br />stop scrolling.</strong></div>
          <span className="hero-reel__progress"><i /></span>
        </div>
      </div>
    </section>
  );
}
