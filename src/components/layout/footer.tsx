import { Mail, MapPin, Phone } from "lucide-react";
import { contactInfo, socialLinks } from "@/data/home";
import { SocialIconsRow } from "@/components/shared/social-icons-row";
import { NewsletterForm } from "@/components/shared/newsletter-form";

export function Footer() {
  return (
    <footer className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2">
          <div className="flex flex-col gap-4">
            <span className="font-serif text-lg">
              Radhika <span className="italic">Purohit</span>
            </span>
            <ul className="flex flex-col gap-3 text-sm text-foreground/80">
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0" aria-hidden />
                {contactInfo.phone}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" aria-hidden />
                {contactInfo.email}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" aria-hidden />
                {contactInfo.location}
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4 sm:items-end">
            <span className="text-sm font-medium">Stay in touch</span>
            <NewsletterForm className="w-full max-w-xs" />
            <SocialIconsRow links={socialLinks} />
          </div>
        </div>

        <p className="mt-10 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Radhika Purohit. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
