import Image from "next/image";
import { SocialIconsRow } from "@/components/shared/social-icons-row";
import { RichText } from "@/components/shared/rich-text";
import { ContactForm } from "@/components/sections/contact-form";
import type { ImageField, SocialLink } from "@/types";

type ContactSectionProps = {
  eyebrow: string;
  heading: string;
  image: ImageField;
  socialLinks: SocialLink[];
};

export function ContactSection({
  eyebrow,
  heading,
  image,
  socialLinks,
}: ContactSectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl lg:aspect-auto lg:h-full lg:min-h-[420px]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-terracotta">
              <span className="h-px w-6 bg-terracotta" aria-hidden />
              {eyebrow}
            </span>
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
              <RichText text={heading} />
            </h2>
          </div>

          <ContactForm />

          <div className="flex items-center gap-3 pt-2">
            <span className="text-sm text-muted-foreground">Follow me</span>
            <SocialIconsRow links={socialLinks} />
          </div>
        </div>
      </div>
    </section>
  );
}
