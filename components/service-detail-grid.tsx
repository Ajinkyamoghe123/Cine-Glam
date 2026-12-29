import { services } from "../lib/content";
import { sitePath } from "../lib/site";

export function ServiceDetailGrid() {
  return (
    <div className="service-detail-grid">
      {services.map((service, index) => (
        <article className="service-detail" id={service.slug} key={service.slug}>
          <img className="service-detail__media" src={sitePath(service.image)} alt="" width={1200} height={800} loading={index < 2 ? "eager" : "lazy"} decoding="async" />
          <div className="service-detail__body">
            <p className="eyebrow">{service.eyebrow}</p>
            <h2>{service.title}</h2>
            <p className="service-detail__description">{service.description}</p>
            <ul>
              {service.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
            </ul>
            {service.slug === "production" && <p><a href={sitePath("/studio/")} className="contact-email">Explore studio and podcast facilities</a></p>}
            <a className="arrow-link" href={sitePath(`/contact?service=${encodeURIComponent(service.slug)}`)}>Discuss this service <span aria-hidden="true">→</span></a>
          </div>
        </article>
      ))}
    </div>
  );
}
