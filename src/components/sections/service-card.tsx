import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ServiceCard as ServiceCardType } from "@/types";

const overlayByColorToken: Record<ServiceCardType["colorToken"], string> = {
  orange: "from-service-warm/95 via-service-warm/55 to-service-warm/20",
  olive: "from-service-olive/95 via-service-olive/55 to-service-olive/20",
  blueGrey: "from-service-slate/95 via-service-slate/55 to-service-slate/20",
};

type ServiceCardProps = {
  service: ServiceCardType;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={service.href}
      className="group relative block aspect-[6/7] w-full overflow-hidden rounded-2xl"
    >
      <Image
        src={service.image.src}
        alt={service.image.alt}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover"
      />
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-t",
          overlayByColorToken[service.colorToken],
        )}
      />
      <div className="absolute inset-x-0 bottom-6 flex flex-col items-center gap-0.5 px-4 text-center">
        <span className="font-serif text-xl font-bold text-white sm:text-2xl">
          {service.title}
        </span>
        <span className="font-serif text-xl italic text-white sm:text-2xl">
          {service.subtitle}
        </span>
      </div>
    </Link>
  );
}
