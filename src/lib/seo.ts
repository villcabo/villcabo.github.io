import type { Metadata } from "next";
import { CONTENT } from "@/content";
import { PROFILE, SITE_URL, STACK_ITEMS } from "@/content/profile";
import type { Lang } from "@/content/types";

export const PATHS: Record<Lang, string> = { es: "/", en: "/en/" };
const LOCALES: Record<Lang, string> = { es: "es_BO", en: "en_US" };

export function buildMetadata(lang: Lang): Metadata {
  const { title, description } = CONTENT[lang].meta;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [{ name: PROFILE.name, url: SITE_URL }],
    alternates: {
      canonical: PATHS[lang],
      languages: { es: PATHS.es, en: PATHS.en, "x-default": PATHS.es },
    },
    openGraph: {
      type: "profile",
      firstName: "Bismarck",
      lastName: "Villca",
      username: "villcabo",
      siteName: PROFILE.name,
      title,
      description,
      url: PATHS[lang],
      locale: LOCALES[lang],
      alternateLocale: LOCALES[lang === "es" ? "en" : "es"],
      images: [{ url: `/og-${lang}.jpg`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", creator: "@BismarckVillcaS" },
  };
}

export function buildStructuredData(lang: Lang) {
  const { meta } = CONTENT[lang];
  const url = `${SITE_URL}${PATHS[lang]}`;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    inLanguage: lang,
    name: meta.title,
    description: meta.description,
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      alternateName: "villcabo",
      url: SITE_URL,
      image: `${SITE_URL}/avatar.jpg`,
      jobTitle: meta.jobTitle,
      worksFor: { "@type": "Organization", name: "Síntesis" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Autónoma Gabriel René Moreno" },
      homeLocation: { "@type": "Country", name: "Bolivia" },
      knowsAbout: [...Object.values(STACK_ITEMS).flat(), "Cross-border payments", "AI agents"],
      sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.x],
    },
  };
}
