import { approvedClients, approvedTestimonials } from "../lib/agency";
import { sitePath } from "../lib/site";

export function ClientCredibility() {
  if (!approvedClients.length && !approvedTestimonials.length) return null;

  return (
    <section className="agency-credibility home-section" aria-labelledby="credibility-heading">
      <h2 id="credibility-heading">Our clients</h2>
      {approvedClients.length > 0 && (
        <div className="client-logo-grid">
          {approvedClients.map((client) => <div key={client.name}><img src={sitePath(client.logo)} alt={client.name} loading="lazy" width={200} height={100} /></div>)}
        </div>
      )}
      {approvedTestimonials.length > 0 && (
        <div className="testimonials-grid">
          {approvedTestimonials.map((testimonial) => (
            <figure className="testimonial" key={`${testimonial.name}-${testimonial.company}`}>
              <blockquote>“{testimonial.quote}”</blockquote>
              <figcaption>{testimonial.name} / {testimonial.company}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
