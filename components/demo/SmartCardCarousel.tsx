"use client";

import useEmblaCarousel from "embla-carousel-react";

import { SmartCard } from "./SmartCard";

export default function SmartCardCarousel({ templates = [] }: { templates: any[] }) {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "center" });

  const cards =
    templates?.map((t) =>
      t.fields
        ? {
            ...t.fields,
            name: t.fields.full_name || t.name,
            profile: t.fields.profile_image_url || t.previewImage || t.profile,
            logo: t.logo,
          }
        : t
    ) || [];

  return (
    <div className="max-w-4xl mx-auto py-10">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {cards.map((card, i) => (
            <div className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.33%] px-3" key={i}>
              <SmartCard data={card} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
