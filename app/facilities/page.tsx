import type { Metadata } from "next";
import Image from "next/image";
import PageBanner from "@/components/PageBanner";
import Facilities from "@/components/Facilities";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Resort Facilities, Sky Deck & Infinity Pools | Parudeesa Wayanad",
  description:
    "Explore facilities at Parudeesa Plantation Pool Villa, Vaduvanchal — private infinity plunge pools, elevated sky deck, indoor games, complimentary breakfast, evening tea & snacks, Wi-Fi, and estate parking.",
  keywords: [
    "Parudeesa Facilities",
    "Private Infinity Pool Villa Wayanad",
    "Sky Deck Resort Vaduvanchal",
    "Wayanad Villa with Indoor Games",
    "Couple Resort Amenities Wayanad",
  ],
  alternates: {
    canonical: "/facilities",
  },
  openGraph: {
    title: "Facilities & Sky Deck | Parudeesa Plantation Pool Villa Wayanad",
    description:
      "Private infinity pools, elevated sky deck, indoor games, complimentary breakfast, and warm plantation comforts in Wayanad.",
    images: [siteData.pageBanners.facilities.image],
  },
};

export default function FacilitiesPage() {
  const banner = siteData.pageBanners.facilities;
  const { items } = siteData.facilities;

  return (
    <>
      <PageBanner
        title={banner.title}
        image={banner.image}
        alt={banner.alt}
      />

      {/* Detailed Alternating Editorial Facility Rows */}
      <section className="bg-[#fefff2] pt-14 sm:pt-20 pb-8">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
          {items.map((facility, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={facility.id}
                data-aos="fade-up"
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-2xl border border-[#dbdcd3] bg-white p-5 sm:p-8 shadow-sm"
              >
                <div
                  className={`lg:col-span-6 relative aspect-[4/3] w-full rounded-xl overflow-hidden shadow-md ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Image
                    src={facility.image}
                    alt={facility.alt}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                </div>

                <div
                  className={`lg:col-span-6 space-y-3 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#245748]">
                    0{idx + 1} • {facility.subtitle}
                  </span>
                  <h2 className="font-display text-2xl sm:text-4xl uppercase tracking-wide text-[#1e3f40]">
                    {facility.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#212121]/85 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Facilities />
    </>
  );
}
