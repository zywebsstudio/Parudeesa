import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import About from "@/components/About";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Parudeesa — an aesthetic, couple-friendly plantation pool villa in Vaduvanchal, Wayanad with private infinity pools and warm hospitality.",
};

export default function AboutPage() {
  const banner = siteData.pageBanners.about;

  return (
    <>
      <PageBanner
        title={banner.title}
        subtitle={banner.subtitle}
        breadcrumb={banner.breadcrumb}
        image={banner.image}
        alt={banner.alt}
      />
      <About />
    </>
  );
}
