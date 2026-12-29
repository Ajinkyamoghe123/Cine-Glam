import type { Metadata } from "next";
import { ArrowLink } from "../../components/arrow-link";
import { SectionIntro } from "../../components/section-intro";
import { ServiceDetailGrid } from "../../components/service-detail-grid";
import { industries } from "../../lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Discover our eight branding, marketing, creative production and business growth service pillars.",
};

export default function ServicesPage() {
  return (
    <div className="inner-page services-page">
      <div className="inner-page__topline"><span>What we do</span><span>Creative ecosystem</span></div>
      <SectionIntro
        eyebrow="Our services"
        title="The right team for every stage of growth."
        body="Start with what your business needs today. Bring strategy, content, campaigns and production together as you grow."
        align="center"
      />
      <ServiceDetailGrid />
      <section className="custom-requirement">
        <div>
          <p className="eyebrow eyebrow--light">Have something specific in mind?</p>
          <h2>Have a growth goal in mind?</h2>
          <p>Tell us what you’re working towards. We’ll shape the right plan with you.</p>
        </div>
        <ArrowLink href="mailto:ajinkyamoghe2@gmail.com?subject=Let%E2%80%99s%20build%20my%20brand" variant="light">Let&apos;s Build Your Brand</ArrowLink>
      </section>
      <section className="inner-industries">
        <SectionIntro as="h2" eyebrow="Industries we work with" title="Built for different worlds." body="The audience changes. The care does not." />
        <div className="industry-grid">
          {industries.map((industry) => <div className="industry-item" key={industry.name}><span>{industry.mark}</span><p>{industry.name}</p></div>)}
        </div>
      </section>
    </div>
  );
}
