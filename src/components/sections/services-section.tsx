import { EyebrowBadge } from "@/components/shared/eyebrow-badge";
import { RichText } from "@/components/shared/rich-text";
import { ServiceCard } from "@/components/sections/service-card";
import type { ServiceCard as ServiceCardType } from "@/types";

type ServicesSectionProps = {
  eyebrow: string;
  heading: string;
  services: ServiceCardType[];
};

export function ServicesSection({ eyebrow, heading, services }: ServicesSectionProps) {
  return (
    <section className="bg-hero-bg">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col items-center gap-6 text-center">
          <EyebrowBadge text={eyebrow} />
          <h2 className="text-balance font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            <RichText text={heading} />
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
