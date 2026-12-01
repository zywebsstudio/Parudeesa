import type { MetadataRoute } from "next";
import { SITE_URL, siteData } from "@/data/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${SITE_URL}${siteData.hero.desktopImage}`,
        `${SITE_URL}/imgs/parudeesa-private-infinity-pool-deck-resort-wayanad.jpeg`,
      ],
    },
    {
      url: `${SITE_URL}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [`${SITE_URL}${siteData.pageBanners.about.image}`],
    },
    {
      url: `${SITE_URL}/rooms`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${SITE_URL}${siteData.pageBanners.rooms.image}`],
    },
    {
      url: `${SITE_URL}/facilities`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}${siteData.pageBanners.facilities.image}`],
    },
    {
      url: `${SITE_URL}/gallery`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
      images: siteData.gallery.items.map((item) => `${SITE_URL}${item.image}`),
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}${siteData.pageBanners.contact.image}`],
    },
  ];
}
