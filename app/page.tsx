import { ClientCredibility } from "../components/client-credibility";
import { ArrowLink } from "../components/arrow-link";
import { HeroShowreel } from "../components/hero-showreel";
import { ProcessRail } from "../components/process-rail";
import { SectionIntro } from "../components/section-intro";
import { ServiceStrip } from "../components/service-strip";
import { StudioFeature } from "../components/studio-feature";
import { WorkGrid } from "../components/work-grid";
import { industries, projects } from "../lib/content";

const showreelImage = "/site/home-hero.jpg";
const studioImage = "/site/studio.jpg";

export default function HomePage() {
  return (
    <div className="site-shell">
      <HeroShowreel showreelImage={showreelImage} />

      <section className="home-intro" id="about">
        <SectionIntro
          as="h2"
          eyebrow="A connected marketing partner"
          title="One partner for every stage of your brand."
          body="From defining your identity to reaching customers and measuring what works, we connect the strategy, creative and execution your business needs."
        />
        <div className="agency-pillars" aria-label="Our core capabilities">
          {["Brand Building", "Creative Production", "Digital Growth", "Influencer Marketing"].map((pillar) => <span key={pillar}>{pillar}</span>)}
        </div>
      </section>

      <section className="home-section" id="services" aria-labelledby="services-title">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Our services</p>
            <h2 id="services-title">Eight services. One marketing strategy.</h2>
          </div>
          <ArrowLink href="/services">View all services</ArrowLink>
        </div>
        <ServiceStrip compact />
      </section>

      <section className="home-section home-section--work" id="work" aria-labelledby="work-title">
        <SectionIntro
          as="h2"
          eyebrow="Our portfolio"
          title="Selected Work"
          id="work-title"
          body="Explore the creative objectives and deliverables behind projects across hospitality, fashion, food, education and more."
        />
        <div className="work-heading-row">
          <ArrowLink href="/work" variant="light">View all work</ArrowLink>
        </div>
        <WorkGrid projects={projects} showFilters limit={6} />
      </section>

      <section className="ecosystem-band" id="process" aria-labelledby="ecosystem-title">
        <div className="ecosystem-band__intro">
          <p className="eyebrow">Our process</p>
          <h2 id="ecosystem-title">One brand. One team. One creative ecosystem.</h2>
          <p>Strategy → Branding → Content → Production → Editing → Marketing → Growth.</p>
        </div>
        <ProcessRail />
      </section>

      <section className="industries-section" aria-labelledby="industries-title">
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

      <section className="studio-section">
        <StudioFeature image={studioImage} />
      </section>

      <ClientCredibility />

      <section className="contact-band" id="contact" aria-labelledby="contact-title">
        <div>
          <p className="eyebrow eyebrow--light">Start a project</p>
          <h2 id="contact-title">Ready to grow your brand?</h2>
          <p>Tell us your business goals and marketing requirements.</p>
        </div>
        <ArrowLink href="/contact" variant="light">Let&apos;s Build Your Brand</ArrowLink>
      </section>
    </div>
  );
}
