import type { Metadata } from "next";
import { ProjectForm } from "../../components/project-form";

export const metadata: Metadata = {
  title: "Let’s Build Your Brand",
  description: "Tell CineGlam Media about your business and the next step you want your brand to take.",
};

export default function ContactPage() {
  return (
    <main className="enquiry-page">
      <section className="enquiry-hero" data-reveal>
        <div className="enquiry-hero__copy">
          <p className="eyebrow">A good place to start <span> / PROJECT ENQUIRY</span></p>
          <h1>Let’s build<br />something <em>good.</em></h1>
          <p>Tell us where your business is headed. We’ll help you find the right mix of brand, creative and marketing to get there.</p>
          <div className="enquiry-hero__note"><span>01</span><p>No pressure. No perfect brief needed.<br /><b>Just tell us what you’re thinking.</b></p></div>
        </div>
        <div className="enquiry-hero__orb" aria-hidden="true"><span>YOUR NEXT</span><b>big<br />move</b><i>starts here ↘</i></div>
        <span className="enquiry-hero__index">CINEGLAM / LET’S TALK</span>
      </section>

      <section className="enquiry-form-section" data-reveal>
        <div className="enquiry-form-intro">
          <p className="eyebrow">Tell us a little about it</p>
          <h2>What are you<br />looking to make happen?</h2>
          <p>Share a few details and we’ll get back to you to talk through the best next step.</p>
          <a href="mailto:ajinkyamoghe2@gmail.com">Rather email us? <b>ajinkyamoghe2@gmail.com ↗</b></a>
        </div>
        <div className="enquiry-form-card"><ProjectForm /></div>
      </section>
    </main>
  );
}
