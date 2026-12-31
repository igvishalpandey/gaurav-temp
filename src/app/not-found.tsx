import { Action, PageIntro } from "@/components/shell";

export const metadata = {
  title: "Page Not Found",
  description: "Find your way back to our website and explore our services.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <PageIntro label="Page unavailable" title="We couldn’t find that page" actions={<Action href="/">Return home</Action>}>Head back to the homepage to explore our services and products.</PageIntro>;
}
