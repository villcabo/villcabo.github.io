import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/profile";
import { PATHS } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { es: `${SITE_URL}${PATHS.es}`, en: `${SITE_URL}${PATHS.en}` };
  return Object.values(languages).map((url) => ({ url, lastModified: new Date(), alternates: { languages } }));
}
