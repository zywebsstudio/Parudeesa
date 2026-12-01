import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import Rooms from "@/components/Rooms";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Private Pool Villas & Tariff (₹8,500 CP) | Parudeesa Wayanad",
  description:
    "Book Parudeesa private infinity pool villas in Vaduvanchal, Wayanad at ₹8,500 per night for 2 adults (CP — breakfast, welcome drink, evening tea & snacks, Wi-Fi, parking & indoor games included).",
  keywords: [
    "Parudeesa Rooms",
    "Parudeesa Pool Villa Price",
    "Private Pool Cottage Wayanad",
    "₹8500 Pool Villa Wayanad",
    "Couple Pool Villa Vaduvanchal",
    "Parudeesa Plantation Rooms Tariff",
  ],
  alternates: {
    canonical: "/rooms",
  },
  openGraph: {
    title: "Private Pool Villas & Tariff | Parudeesa Wayanad",
    description:
      "Intimate couple-friendly private pool villas in Vaduvanchal, Wayanad at ₹8,500/night (CP Breakfast Included).",
    images: [siteData.pageBanners.rooms.image],
  },
};

export default function RoomsPage() {
  const banner = siteData.pageBanners.rooms;

  return (
    <>
      <PageBanner
        title={banner.title}
        image={banner.image}
        alt={banner.alt}
      />
      <Rooms isStandalonePage={true} />
    </>
  );
}
