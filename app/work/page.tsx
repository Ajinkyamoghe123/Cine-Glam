import type { Metadata } from "next";
import { ArrowLink } from "../../components/arrow-link";
import { SectionIntro } from "../../components/section-intro";
import { WorkGrid } from "../../components/work-grid";
import { projects } from "../../lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected CineGlam Media work across hospitality, fashion, food, automotive, architecture and creator content.",
};

export default function WorkPage() {
  return (
    <div className="inner-page inner-page--dark">
      <SectionIntro
        eyebrow="Case studies"
        title="Work that brings brands to life."
        body="Explore the client, creative objective, approach and deliverables behind our selected projects."
      />
      <div className="work-page-heading">
        <span>Portfolio / {projects.length} projects</span>
        <ArrowLink href="/contact" variant="light">Let&apos;s Build Your Brand</ArrowLink>
      </div>
      <WorkGrid projects={projects} showFilters />
    </div>
  );
}
