import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import About from "@/components/About";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "About Parudeesa Plantation Pool Villa | Vaduvanchal, Wayanad",
  description:
    "Discover Parudeesa Plantation Pool Villa in Vaduvanchal, Wayanad — our story, couple-friendly private pool cottages, complimentary breakfast (CP), evening tea & snacks, and tranquil tea estate hospitality.",
  keywords: [
    "About Parudeesa",
    "Parudeesa Plantation Pool Villa Wayanad",
    "Couple Friendly Villa Vaduvanchal",
    "Plantation Resort in Wayanad",
    "Parudeesa Hospitality Wayanad",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Parudeesa Plantation Pool Villa | Vaduvanchal, Wayanad",
    description:
      "Discover Parudeesa in Vaduvanchal, Wayanad — intimate couple-friendly plantation pool villas amidst emerald tea estates.",
    images: [siteData.pageBanners.about.image],
  },
};

export default function AboutPage() {
  const banner = siteData.pageBanners.about;

  return (
    <>
      <PageBanner
        title={banner.title}
        image={banner.image}
        alt={banner.alt}
      />
      <About />
    </>
  );
}
