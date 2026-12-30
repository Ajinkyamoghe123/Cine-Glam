import type { Metadata } from "next";
import { ProcessExperience } from "../../components/process-experience";

export const metadata: Metadata = {
  title: "Our Process",
  description: "An eight-step process connecting discovery, brand strategy, creative, marketing and growth.",
};

export default function ProcessPage() {
  return (
    <div className="process-page">
      <section className="process-hero">
        <div className="process-hero__copy">
          <p className="eyebrow">A clear path forward <span> / 01—08</span></p>
          <h1>Big brand moves.<br /><em>One step at a time.</em></h1>
          <p>Good work doesn’t happen by guesswork. We connect the thinking, making and marketing so every move builds on the last.</p>
          <a className="button button--light" href="#the-process">See how we work <span aria-hidden="true">↓</span></a>
        </div>
        <div className="process-hero__stamp" aria-hidden="true"><span>Think</span><b>→</b><span>Make</span><b>→</b><span>Grow</span></div>
        <span className="process-hero__index" aria-hidden="true">CINÉGLAM / OUR APPROACH</span>
      </section>

      <div id="the-process"><ProcessExperience /></div>
      <section className="channel-flow" aria-labelledby="channel-flow-title">
        <div><p className="eyebrow">One brand, working everywhere</p><h2 id="channel-flow-title">One idea.<br />Many ways to grow.</h2><p>Strategy gives every channel the same direction. Each channel then helps the next do more.</p></div>
        <div className="channel-flow__map" aria-label="Brand strategy connects social media, paid media, creators, web and production">
          <span className="channel-flow__center">YOUR<br />BRAND</span>
          <span className="channel-flow__node channel-flow__node--one">Social</span><span className="channel-flow__node channel-flow__node--two">Paid media</span><span className="channel-flow__node channel-flow__node--three">Creators</span><span className="channel-flow__node channel-flow__node--four">Web & SEO</span><span className="channel-flow__node channel-flow__node--five">Production</span>
        </div>
      </section>

      <section className="process-cta">
        <p className="eyebrow eyebrow--light">Your next move</p>
        <h2>Have a goal in mind?<br /><em>Let’s make a plan.</em></h2>
        <p>Tell us where you want to take your brand. We’ll figure out the first step together.</p>
        <a className="button button--light" href="/contact">Let&apos;s Build Your Brand <span aria-hidden="true">↗</span></a>
      </section>
    </div>
  );
}
