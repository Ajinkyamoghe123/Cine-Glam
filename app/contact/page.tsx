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
          <h1>Ready to be<br /><em>talked about?</em></h1>
          <p>Tell us what you’re building and where you want to take it. We’ll find the right first move together.</p>
          <div className="enquiry-hero__note"><span>01</span><p>No pressure. No perfect brief needed.<br /><b>Just tell us what you’re thinking.</b></p></div>
        </div>
        <div className="enquiry-hero__orb" aria-hidden="true"><span>YOUR NEXT</span><b>big<br />move</b><i>starts here ↘</i></div>
        <span className="enquiry-hero__index">CINEGLAM / LET’S TALK</span>
      </section>

      <section className="enquiry-form-section" data-reveal>
        <div className="enquiry-form-intro">
          <p className="eyebrow">Tell us a little about it</p>
          <h2>Give us the<br />starting point.</h2>
          <p>Four quick details are enough to get the conversation started.</p>
          <a href="mailto:ajinkyamoghe2@gmail.com">Rather email us? <b>ajinkyamoghe2@gmail.com ↗</b></a>
        </div>
        <div className="enquiry-form-card"><ProjectForm /></div>
      </section>
    </main>
  );
}
