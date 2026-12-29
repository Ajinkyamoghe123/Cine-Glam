import { services } from "../lib/content";
import { sitePath } from "../lib/site";

const agencyPillars = [
  {
    number: "01", slug: "strategy", shortTitle: "Brand & Strategy",
    description: "Positioning, identity and a clear direction built around your business goals.",
    image: "/work/rivaazz-01.jpg",
  },
  {
    number: "02", slug: "social-media", shortTitle: "Social & Content",
    description: "A consistent social presence, useful content and creator partnerships.",
    image: "/work/business-education-01.jpg",
  },
  {
    number: "03", slug: "digital-marketing", shortTitle: "Ads & Digital Growth",
    description: "Paid campaigns, websites and performance insight that help you reach more of the right people.",
    image: "/work/bmw-z4.jpg",
  },
  {
    number: "04", slug: "production", shortTitle: "Photo & Video",
    description: "Photography, films, podcasts and studio production for every channel.",
    image: "/work/studio-podcast.jpg",
  },
] as const;

export function ServiceStrip({ compact = false }: { compact?: boolean }) {
  const cards = compact ? agencyPillars : services;

  return (
    <div className={`service-strip${compact ? " service-strip--compact" : ""}`}>
      {cards.map((service, index) => (
        <a className="service-card" href={sitePath(`/services/#${service.slug}`)} key={service.number} data-reveal>
          <img className="service-card__image" src={sitePath(service.image)} alt="" width={1200} height={800} loading={index === 0 ? "eager" : "lazy"} decoding="async" />
          <div className="service-card__body">
            <h3>{service.shortTitle}</h3>
            <p>{service.description}</p>
            <span className="service-card__arrow" aria-hidden="true">↗</span>
          </div>
        </a>
      ))}
    </div>
  );
}
