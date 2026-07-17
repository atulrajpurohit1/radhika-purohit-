import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import type { ServiceCard as ServiceCardType } from "@/types";

type ServicesSectionProps = {
  eyebrow: string;
  heading: string;
  services: ServiceCardType[];
};

export function ServicesSection({ eyebrow, heading, services }: ServicesSectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading eyebrow={eyebrow} heading={heading} className="mb-12" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
