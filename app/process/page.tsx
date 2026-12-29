import type { Metadata } from "next";
import { ProcessRail } from "../../components/process-rail";
import { processStages } from "../../lib/content";

export const metadata: Metadata = {
  title: "Our Process",
  description: "A clear five-step process connecting brand strategy, creative, marketing and growth.",
};

export default function ProcessPage() {
  return (
    <div className="process-page">
      <section className="process-hero">
        <div className="process-hero__copy">
          <p className="eyebrow">A clear path forward <span> / 01—05</span></p>
          <h1>Big brand moves.<br /><em>One step at a time.</em></h1>
          <p>Good work doesn’t happen by guesswork. We connect the thinking, making and marketing so every move builds on the last.</p>
          <a className="button button--light" href="#the-process">See how we work <span aria-hidden="true">↓</span></a>
        </div>
        <div className="process-hero__stamp" aria-hidden="true"><span>Think</span><b>→</b><span>Make</span><b>→</b><span>Grow</span></div>
        <span className="process-hero__index" aria-hidden="true">CINÉGLAM / OUR APPROACH</span>
      </section>

      <section className="process-overview" id="the-process">
        <div className="process-overview__heading">
          <p className="eyebrow">The process</p>
          <h2>From “what if?”<br />to “look what happened.”</h2>
          <p>Five connected steps. One team alongside you at every stage.</p>
        </div>
        <ProcessRail />
      </section>

      <section className="process-detail-list" aria-label="What happens at each stage">
        {processStages.map((stage, index) => (
          <article className="process-detail-card" key={stage.number}>
            <span className="process-detail-card__number">{stage.number}<i> / 05</i></span>
            <div className="process-detail-card__main">
              <p className="eyebrow">{["Get clear", "Find your place", "Bring it to life", "Make it move", "Keep getting better"][index]}</p>
              <h2>{stage.title}<span aria-hidden="true">↗</span></h2>
            </div>
            <p className="process-detail-card__description">{stage.description}</p>
          </article>
        ))}
      </section>

      <section className="process-cta">
        <p className="eyebrow eyebrow--light">Your next move</p>
        <h2>Have a goal in mind?<br /><em>Let’s make a plan.</em></h2>
        <p>Tell us where you want to take your brand. We’ll figure out the first step together.</p>
        <a className="button button--light" href="mailto:ajinkyamoghe2@gmail.com?subject=Let%E2%80%99s%20build%20my%20brand">Let&apos;s Build Your Brand <span aria-hidden="true">↗</span></a>
      </section>
    </div>
  );
}
