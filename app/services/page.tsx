import type { Metadata } from "next";
import { ArrowLink } from "../../components/arrow-link";
import { ServiceDetailGrid } from "../../components/service-detail-grid";
import { SectionIntro } from "../../components/section-intro";
import { industries } from "../../lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Discover our eight branding, marketing, creative production and business growth service pillars.",
};

export default function ServicesPage() {
  return (
    <div className="inner-page services-page">
      <div className="inner-page__topline"><span>What we do</span><span>Creative ecosystem</span></div>
      <section className="services-hero">
        <div className="services-hero__copy">
          <p className="eyebrow">One connected growth team <span>/ WHAT WE DO</span></p>
          <h1>Make your<br />next move <em>matter.</em></h1>
          <p>From the first spark of an idea to the campaign that gets people talking, we bring the right people and skills around your brand.</p>
          <a className="button button--ink" href="#service-menu">Explore what we do <span aria-hidden="true">↓</span></a>
        </div>
        <div className="services-hero__visual" aria-label="Our connected services">
          <img src="/services/content-creation.jpg" alt="Creative content production in progress" />
          <span className="services-hero__rec"><i /> ON SET / CINEGLAM</span>
          <div className="services-hero__sticker"><span>Good ideas</span><b>go<br />further.</b><i>strategy × creative × growth</i></div>
          <span className="services-hero__vertical">CINEGLAM / FULL-SERVICE CREATIVE</span>
        </div>
        <div className="services-hero__index">01 — 08 / OUR CAPABILITIES</div>
      </section>
      <div className="services-manifesto" id="service-menu"><span>ONE BRAND</span><b>×</b><span>EVERYTHING IT NEEDS</span><i>Scroll to explore ↓</i></div>
      <ServiceDetailGrid />
      <section className="custom-requirement">
        <div>
          <p className="eyebrow eyebrow--light">Have something specific in mind?</p>
          <h2>Have a growth goal in mind?</h2>
          <p>Tell us what you’re working towards. We’ll shape the right plan with you.</p>
        </div>
        <ArrowLink href="/contact" variant="light">Let&apos;s Build Your Brand</ArrowLink>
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
