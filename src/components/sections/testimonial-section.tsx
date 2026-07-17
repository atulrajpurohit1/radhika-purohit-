import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { AvatarGroup } from "@/components/shared/avatar-group";
import type { Testimonial } from "@/types";

type TestimonialSectionProps = {
  eyebrow: string;
  heading: string;
  testimonial: Testimonial;
};

export function TestimonialSection({
  eyebrow,
  heading,
  testimonial,
}: TestimonialSectionProps) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading eyebrow={eyebrow} heading={heading} className="mb-8" />

      <AvatarGroup avatars={testimonial.avatars} className="mb-6 justify-center" />

      <Quote className="mx-auto mb-4 size-8 text-brand-purple" aria-hidden />

      <blockquote className="font-serif text-xl leading-relaxed sm:text-2xl">
        “{testimonial.quote}”
      </blockquote>

      <p className="mt-6 text-sm text-muted-foreground">
        {testimonial.author} · {testimonial.role}
      </p>
    </section>
  );
}
