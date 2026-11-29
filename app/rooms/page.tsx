import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import Rooms from "@/components/Rooms";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Rooms & Pool Villas",
  description:
    "Explore private infinity pool villas at Parudeesa, Vaduvanchal, Wayanad — ₹8,500/- per night for 2 adults (CP — Breakfast Included).",
};

export default function RoomsPage() {
  const banner = siteData.pageBanners.rooms;

  return (
    <>
      <PageBanner
        title={banner.title}
        subtitle={banner.subtitle}
        breadcrumb={banner.breadcrumb}
        image={banner.image}
        alt={banner.alt}
      />
      <Rooms isStandalonePage={true} />
    </>
  );
}
