import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactPageClient from "@/components/ContactPageClient";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Parudeesa Plantation Pool Villa in Vaduvanchal, Wayanad — WhatsApp, Instagram, phone (+91 70251 91179), email, booking enquiry form, and location map.",
};

export default function ContactPage() {
  const banner = siteData.pageBanners.contact;

  return (
    <>
      <PageBanner
        title={banner.title}
        subtitle={banner.subtitle}
        breadcrumb={banner.breadcrumb}
        image={banner.image}
        alt={banner.alt}
      />
      <ContactPageClient />
    </>
  );
}
