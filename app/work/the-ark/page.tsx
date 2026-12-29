import type { Metadata } from "next";
import { ArrowLink } from "../../../components/arrow-link";

export const metadata: Metadata = {
  title: "The Ark",
  description: "This case study is not currently published. Explore our other portfolio projects.",
  robots: { index: false, follow: true },
};

export default function TheArkCaseStudyPage() {
  return (
    <div className="inner-page">
      <h1>The Ark</h1>
      <p>This case study is not currently published.</p>
      <ArrowLink href="/work">Explore our work</ArrowLink>
    </div>
  );
}
