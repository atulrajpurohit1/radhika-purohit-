import Link from "next/link";
import Image from "next/image";
import type { ServiceCard as ServiceCardType } from "@/types";

type ServiceCardProps = {
  service: ServiceCardType;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={service.href}
      className="group relative block aspect-[3/4] overflow-hidden rounded-2xl shadow-sm transition-shadow hover:shadow-lg"
    >
      <Image
        src={service.image.src}
        alt={service.image.alt}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <span className="absolute bottom-4 left-4 right-4 font-serif text-lg text-white">
        {service.title}
      </span>
    </Link>
  );
}
