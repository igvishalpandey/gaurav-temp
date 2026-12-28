import { Action, PageIntro } from "@/components/shell";

export default function NotFound() {
  return <PageIntro label="Page unavailable" title="We couldn’t find that page" actions={<Action href="/">Return home</Action>}>Head back to the homepage to explore our services, concepts and products.</PageIntro>;
}
