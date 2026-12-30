import { ClientCredibility } from "../components/client-credibility";
import { EcosystemWheel } from "../components/ecosystem-wheel";
import { ArrowLink } from "../components/arrow-link";
import { HeroShowreel } from "../components/hero-showreel";
import { ProcessRail } from "../components/process-rail";
import { SectionIntro } from "../components/section-intro";
import { ServiceStrip } from "../components/service-strip";
import { WorkGrid } from "../components/work-grid";
import { industries, projects } from "../lib/content";

const marqueeItems = ["360° Branding", "Strategy", "Creative Production", "Paid Media", "Influencers & PR", "Web & SEO", "Zero Chasing · Pure Impact"];

export default function HomePage() {
  return (
    <div className="site-shell">
      <HeroShowreel />
      <div className="agency-marquee" aria-label="360-degree branding, strategy, creative production, paid media, influencers and PR, web and SEO">
        <div className="agency-marquee__track" aria-hidden="true">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`}>{item}<b>✳</b></span>
          ))}
        </div>
      </div>

      <section className="home-intro" id="about" data-reveal>
        <SectionIntro
          as="h2"
          eyebrow="A connected marketing partner"
          title="Your complete partner for brand growth."
          body="Strategy, creative and marketing work together here—from the first idea to the next stage of growth."
        />
        <div className="agency-pillars" aria-label="Our core capabilities">
          {["Brand Building", "Creative Production", "Digital Growth", "Influencer Marketing"].map((pillar) => <span key={pillar}>{pillar}</span>)}
        </div>
      </section>

      <section className="home-section" id="services" aria-labelledby="services-title" data-reveal>
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">A connected growth team</p>
            <h2 id="services-title">Every part of your brand, moving together.</h2>
          </div>
          <ArrowLink href="/services">View all services</ArrowLink>
        </div>
        <ServiceStrip compact />
        <EcosystemWheel />
      </section>

      <section className="home-section home-section--work" id="work" aria-labelledby="work-title" data-reveal>
        <SectionIntro
          as="h2"
          eyebrow="Our portfolio"
          title="Selected Work"
          id="work-title"
          body="A selection of brand campaigns, social content, photography and films made for businesses across industries."
        />
        <div className="work-heading-row">
          <ArrowLink href="/work" variant="light">View all work</ArrowLink>
        </div>
        <WorkGrid projects={projects} limit={5} />
      </section>

      <section className="ecosystem-band" id="process" aria-labelledby="ecosystem-title" data-reveal>
        <div className="ecosystem-band__intro">
          <p className="eyebrow">Our process</p>
          <h2 id="ecosystem-title">One brand. One team. One creative ecosystem.</h2>
          <p>Discovery → Audit → Roadmap → Launch → Optimise → Scale.</p>
        </div>
        <ProcessRail />
      </section>

      <section className="industries-section" aria-labelledby="industries-title" data-reveal>
        <SectionIntro
          as="h2"
          eyebrow="Industries we serve"
          title="The right eye for the right room."
          id="industries-title"
          body="Different industries ask for different kinds of attention. We bring the same care to every one."
        />
        <div className="industry-grid">
          {industries.map((industry) => (
            <div className="industry-item" key={industry.name}>
              <span>{industry.mark}</span>
              <p>{industry.name}</p>
            </div>
          ))}
        </div>
      </section>

      <ClientCredibility />

      <section className="contact-band" id="contact" aria-labelledby="contact-title" data-reveal>
        <div>
          <p className="eyebrow eyebrow--light">Start a project</p>
          <h2 id="contact-title">Let’s build what’s next for your brand.</h2>
          <p>Share where you want to take your business. We’ll bring the strategy, creative and marketing to move it forward.</p>
        </div>
        <ArrowLink href="/contact" variant="light">Let&apos;s Build Your Brand</ArrowLink>
      </section>
    </div>
  );
}
