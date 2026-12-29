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
    <div className="inner-page inner-page--dark work-index-page">
      <SectionIntro
        eyebrow="Case studies"
        title="Good work starts with a clear idea."
        body="A closer look at the brands, ideas and creative we’ve helped bring into the world."
      />
      <div className="work-page-heading">
        <span>Portfolio / {projects.length} projects</span>
        <ArrowLink href="mailto:ajinkyamoghe2@gmail.com?subject=Let%E2%80%99s%20build%20my%20brand" variant="light">Start a project</ArrowLink>
      </div>
      <WorkGrid projects={projects} showFilters />
    </div>
  );
}
