import type { Metadata } from "next";
import { SystemsView } from "@/components/SystemsView";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Production Systems | ${site.logoName}`,
  description: `How ${site.logoName} takes AI systems from research to production.`,
};

export default function SystemsPage() {
  return <SystemsView />;
}
