import Link from "next/link";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import type { ServiceCard as ServiceCardType } from "@/types";

type ServiceCardProps = {
  service: ServiceCardType;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={service.href}
      className="group relative block aspect-[3/4] overflow-hidden rounded-2xl"
    >
      <ImagePlaceholder
        label={service.title}
        className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <span className="absolute bottom-4 left-4 right-4 font-serif text-lg text-white">
        {service.title}
      </span>
    </Link>
  );
}
