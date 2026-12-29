import type { Metadata } from "next";
import { ArrowLink } from "../../components/arrow-link";
import { SectionIntro } from "../../components/section-intro";
import { sitePath } from "../../lib/site";
import { founders, leadership } from "../../lib/agency";

export const metadata: Metadata = {
  title: "About",
  description: "Meet the leadership functions and capabilities of CineGlam Media, a 360° brand and marketing partner.",
};

export default function AboutPage() {
  return (
    <div className="inner-page">
      <SectionIntro eyebrow="About CineGlam Media" title="Your marketing partner, not just a production house." body="We bring brand building, creative production, digital growth and influencer marketing together so businesses can work with one connected agency." />
      <section className="about-statement"><p>We build brands. We create experiences. We drive growth.</p></section>
      {founders.length > 0 && <section className="agency-founders" aria-labelledby="founders-title">
        <h2 id="founders-title">Our founders</h2>
        <div className="role-grid">
          {founders.map((founder) => <article className="role-card" key={founder.name}>
            {founder.image && <img className="role-card__portrait" src={sitePath(founder.image)} alt={founder.name} />}
            <div className="role-card__body"><h3>{founder.name}</h3><p>{founder.role}</p>{founder.bio && <p>{founder.bio}</p>}</div>
          </article>)}
        </div>
      </section>}
      <section aria-labelledby="leadership-title" className="agency-leadership">
        <h2 id="leadership-title">Leadership &amp; responsibilities</h2>
        <div className="role-grid role-grid--leadership">
          {leadership.map((role) => <article className="role-card" key={role.title}>
            {role.image && <img className="role-card__portrait" src={sitePath(role.image)} alt={role.name ?? role.title} />}
            <div className="role-card__body">
              <h3>{role.title}</h3>
              {role.name && <p><strong>{role.name}</strong></p>}
              <p>{role.body}</p>
            </div>
          </article>)}
        </div>
      </section>
      <section className="about-copy"><p className="eyebrow">Our approach</p><h2>One direction. Connected execution.</h2><p>Strategy, production and distribution should work toward the same business objectives. We coordinate each part of the project so your brand stays consistent from planning to delivery.</p></section>
      <ArrowLink href="/contact">Let&apos;s Build Your Brand</ArrowLink>
    </div>
  );
}
