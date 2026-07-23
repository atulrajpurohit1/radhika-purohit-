import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/sections/page-placeholder";

export const metadata: Metadata = {
  title: "About — Radhika Purohit",
};

export default function AboutPage() {
  return (
    <PagePlaceholder
      eyebrow="About"
      heading="Getting to know Radhika"
      description="This page is coming soon."
    />
  );
}
