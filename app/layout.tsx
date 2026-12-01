import type { Metadata } from "next";
import SmoothScroll from "@/components/smooth-scroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import FloatingSocialButtons from "@/components/FloatingSocialButtons";
import BookingModal from "@/components/BookingModal";
import { SITE_URL, siteData } from "@/data/siteData";
import "lenis/dist/lenis.css";
import "aos/dist/aos.css";
import "./globals.css";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Parudeesa | Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad",
    template: "%s | Parudeesa Plantation Pool Villa Wayanad",
  },
  description:
    "Parudeesa Plantation Pool Villa in Vaduvanchal, Wayanad — an intimate couple-friendly resort with private infinity plunge pools, scenic tea estate views, complimentary breakfast (CP), evening tea & snacks, sky deck, and indoor games at ₹8,500 per night.",
  keywords: [
    "Parudeesa",
    "Parudeesa Plantation",
    "Parudeesa Plantation Pool Villa",
    "Parudeesa Pool Villas",
    "Parudeesa Wayanad",
    "Parudeesa Vaduvanchal",
    "Parudeesa Resort Wayanad",
    "parudeesaplantation",
    "parudeesaplantation.com",
    "Parudeesa pool villa booking",
    "Resort in Wayanad",
    "Best Resort in Vaduvanchal",
    "Pool Villa in Wayanad",
    "Private Pool Villa Wayanad",
    "Infinity Pool Villa Wayanad",
    "Aesthetic Pool Villa Wayanad",
    "Private Plunge Pool Cottage Wayanad",
    "Couple Friendly Resort Wayanad",
    "Best Couple Friendly Stay in Wayanad",
    "Honeymoon Pool Villa Wayanad",
    "Honeymoon Resort in Vaduvanchal",
    "Romantic Private Pool Villa Kerala",
    "Tea Plantation Pool Villa Wayanad",
    "Plantation Stay in Wayanad",
    "Luxury Boutique Resort Wayanad",
    "Wayanad Cottages with Private Pool",
    "Vaduvanchal Resorts",
    "Vaduvanchal Private Pool Villa",
    "Wayanad Resorts under 10000",
    "Wayanad CP Plan Pool Villa",
    "Sky Deck Resort Wayanad",
    "Couple Sanctuary Pool Villa Wayanad",
  ],
  authors: [{ name: "Parudeesa Plantation Pool Villa" }],
  creator: "Zywebs",
  alternates: {
    canonical: "/",
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  openGraph: {
    title:
      "Parudeesa | Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad",
    description:
      "Parudeesa — an intimate, couple-friendly plantation pool villa retreat in Vaduvanchal, Wayanad with private infinity plunge pools, tea slope vistas, and breakfast included (CP).",
    url: SITE_URL,
    siteName: "Parudeesa Plantation Pool Villa",
    images: [
      {
        url: "/imgs/parudeesa-plantation-pool-villa-vaduvanchal-resort-wayanad.jpeg",
        width: 1280,
        height: 960,
        alt: "Parudeesa Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Parudeesa | Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad",
    description:
      "Parudeesa couple-friendly plantation pool villas in Vaduvanchal, Wayanad — ₹8,500/night (CP) with private infinity pool & breakfast.",
    images: [
      "/imgs/parudeesa-plantation-pool-villa-vaduvanchal-resort-wayanad.jpeg",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Parudeesa",
    alternateName: [
      "Parudeesa Plantation",
      "Parudeesa Plantation Pool Villa",
      "Parudeesa Pool Villas",
      "Parudeesa Wayanad",
    ],
    inLanguage: "en-IN",
  };

  const resortJsonLd = {
    "@context": "https://schema.org",
    "@type": ["LodgingBusiness", "Resort"],
    "@id": `${SITE_URL}/#resort`,
    url: SITE_URL,
    name: siteData.brand.fullName,
    alternateName: ["Parudeesa", "Parudeesa Wayanad", "Parudeesa Vaduvanchal"],
    description: siteData.brand.shortDescription,
    telephone: siteData.brand.phone.number,
    email: siteData.brand.email,
    logo: `${SITE_URL}${siteData.brand.logo}`,
    image: [
      `${SITE_URL}/imgs/parudeesa-plantation-pool-villa-vaduvanchal-resort-wayanad.jpeg`,
      `${SITE_URL}/imgs/parudeesa-aesthetic-plantation-pool-villa-resort-wayanad.jpeg`,
      `${SITE_URL}/imgs/parudeesa-private-infinity-pool-deck-resort-wayanad.jpeg`,
    ],
    priceRange: "₹8,500 / night",
    currenciesAccepted: "INR",
    checkinTime: "14:00",
    checkoutTime: "11:00",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteData.location.address.line1,
      addressLocality: siteData.location.address.locality,
      addressRegion: siteData.location.address.district,
      addressCountry: "IN",
    },
    hasMap: siteData.brand.googleMapsUrl,
    sameAs: [siteData.brand.instagram],
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Private Infinity Pool",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Complimentary Breakfast (CP)",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Welcome Drink & Evening Tea & Snacks",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Free Wi-Fi",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Private Parking",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Indoor Games",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Couple Friendly Property",
        value: true,
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([websiteJsonLd, resortJsonLd]).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
      </head>
      <body className="bg-[#fefff2] text-[#212121] antialiased selection:bg-[#245748] selection:text-white">
        <SmoothScroll>
          <div className="relative min-h-screen flex flex-col bg-[#fefff2] text-[#212121]">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <MobileBottomNav />
            <FloatingSocialButtons />
            <BookingModal />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
