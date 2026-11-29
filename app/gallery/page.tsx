import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import Gallery from "@/components/Gallery";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View real photos of Parudeesa Plantation Pool Villa in Vaduvanchal, Wayanad — private infinity pools, aesthetic suites, sky deck, and indoor games.",
};

export default function GalleryPage() {
  const banner = siteData.pageBanners.gallery;

  return (
    <>
      <PageBanner
        title={banner.title}
        subtitle={banner.subtitle}
        breadcrumb={banner.breadcrumb}
        image={banner.image}
        alt={banner.alt}
      />
      <Gallery showAll={true} />
    </>
  );
}
