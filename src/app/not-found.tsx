import { Action, PageIntro } from "@/components/shell";

export default function NotFound() {
  return <PageIntro label="Page unavailable" title="We couldn’t find that page" actions={<Action href="/">Return home</Action>}>Explore the homepage for links to services, projects and products.</PageIntro>;
}
