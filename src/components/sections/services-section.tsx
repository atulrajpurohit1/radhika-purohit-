import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import { serviceCards } from "@/data/home";

export function ServicesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Three Threads, One Practice"
        title={
          <>
            Ways we can <span className="italic">work</span> together —{" "}
            <br className="hidden sm:block" />
            and what I make
          </>
        }
        className="mb-12"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {serviceCards.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
