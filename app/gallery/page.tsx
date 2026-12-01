import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import Gallery from "@/components/Gallery";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Photo Gallery | Parudeesa Plantation Pool Villa Wayanad",
  description:
    "View real photos of Parudeesa Plantation Pool Villa in Vaduvanchal, Wayanad — private infinity plunge pools, aesthetic suites, sky deck sunset views, plantation steps, and indoor games.",
  keywords: [
    "Parudeesa Gallery",
    "Parudeesa Plantation Pool Villa Photos",
    "Wayanad Pool Villa Photos",
    "Vaduvanchal Pool Resort Images",
    "Aesthetic Villa Wayanad Gallery",
  ],
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Photo Gallery | Parudeesa Plantation Pool Villa Wayanad",
    description:
      "Real photos of Parudeesa's private infinity pools, forest-green suites, and Vaduvanchal tea slopes.",
    images: [siteData.pageBanners.gallery.image],
  },
};

export default function GalleryPage() {
  const banner = siteData.pageBanners.gallery;

  return (
    <>
      <PageBanner
        title={banner.title}
        image={banner.image}
        alt={banner.alt}
      />
      <Gallery showAll={true} />
    </>
  );
}
