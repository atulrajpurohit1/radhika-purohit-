import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { SocialIconsRow } from "@/components/shared/social-icons-row";
import { ContactForm } from "@/components/sections/contact-form";
import { socialLinks } from "@/data/home";

export function ContactSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <ImagePlaceholder
          label="Radhika on a call"
          className="aspect-[4/5] w-full rounded-2xl lg:aspect-auto lg:h-full"
        />

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-terracotta">
              <span className="h-px w-6 bg-terracotta" aria-hidden />
              Say Hello
            </span>
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
              Let&apos;s Contact <span className="italic">With Me</span>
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
