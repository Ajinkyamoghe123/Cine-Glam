import { redirect } from "next/navigation";

export default function UnpublishedCaseStudyRedirect() {
  redirect("/work");
}
