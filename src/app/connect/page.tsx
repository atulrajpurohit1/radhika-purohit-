import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/sections/page-placeholder";

export const metadata: Metadata = {
  title: "Connect — Radhika Purohit",
};

export default function ConnectPage() {
  return (
    <PagePlaceholder
      eyebrow="Connect"
      heading="Let's talk"
      description="This page is coming soon."
    />
  );
}
