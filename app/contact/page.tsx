import type { Metadata } from "next";
import { ProjectForm } from "../../components/project-form";
import { SectionIntro } from "../../components/section-intro";

export const metadata: Metadata = {
  title: "Let's Build Your Brand",
  description: "Share your business, marketing requirements, budget and contact details with CineGlam Media.",
};

export default function ContactPage() {
  return (
    <div className="inner-page contact-page">
      <SectionIntro eyebrow="Project enquiry" title="Let's Build Your Brand." body="Tell us about your business and the goals you want to achieve. We'll use your brief to understand the right next step." />
      <div className="contact-layout">
        <div className="contact-aside">
          <h2>Let&apos;s talk about your business.</h2>
          <p>For branding, marketing, creative production or influencer campaigns, share your requirements using the form.</p>
          <p><a className="contact-email" href="mailto:ajinkyamoghe2@gmail.com">ajinkyamoghe2@gmail.com</a></p>
        </div>
        <ProjectForm />
      </div>
    </div>
  );
}
