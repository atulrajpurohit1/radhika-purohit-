import { SectionHeading } from "@/components/shared/section-heading";

type PagePlaceholderProps = {
  eyebrow: string;
  heading: string;
  description: string;
};

export function PagePlaceholder({ eyebrow, heading, description }: PagePlaceholderProps) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8 lg:py-32">
      <SectionHeading eyebrow={eyebrow} heading={heading} level="h1" className="mb-4" />
      <p className="text-muted-foreground">{description}</p>
    </section>
  );
}
