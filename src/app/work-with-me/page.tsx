import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/sections/page-placeholder";

export const metadata: Metadata = {
  title: "Work With Me — Radhika Purohit",
};

export default function WorkWithMePage() {
  return (
    <PagePlaceholder
      eyebrow="Work With Me"
      heading="Ways to work together"
      description="This page is coming soon."
    />
  );
}
