import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/sections/page-placeholder";

export const metadata: Metadata = {
  title: "Writing — Radhika Purohit",
};

export default function WritingPage() {
  return (
    <PagePlaceholder
      eyebrow="Writing"
      heading="Notes & essays"
      description="This page is coming soon."
    />
  );
}
