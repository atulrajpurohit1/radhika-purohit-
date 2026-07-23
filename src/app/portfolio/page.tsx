import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/sections/page-placeholder";

export const metadata: Metadata = {
  title: "Portfolio — Radhika Purohit",
};

export default function PortfolioPage() {
  return (
    <PagePlaceholder
      eyebrow="Portfolio"
      heading="Selected work"
      description="This page is coming soon."
    />
  );
}
