import type { Metadata } from "next";
import type { Lang } from "./copy";
import { languages, profiles, siteUrl } from "./site";

const descriptions = {
  en: {
    title: "Reza Yaghoubi | Software Engineer & Full-Stack Developer",
    description: "Explore how Reza Yaghoubi built UniApp and MineWear, from user interfaces to APIs, PostgreSQL and deployment. Available for remote software engineering roles.",
    locale: "en_US",
  },
  fa: {
    title: "رضا یعقوبی | مهندس نرم‌افزار و توسعه‌دهندهٔ فول‌استک",
    description: "پروژه‌ها و سوابق رضا یعقوبی، از ساخت پلتفرم دانشجویی یونی‌اپ تا توسعهٔ فروشگاه ماین‌ور. دربارهٔ طراحی رابط کاربری، پایگاه داده و پرداخت در این دو محصول بخوانید.",
    locale: "fa_IR",
  },
};

export function metadataFor(lang: Lang): Metadata {
  const { title, description, locale } = descriptions[lang];
  const url = languages[lang];
  const image = {
    url: siteUrl + "opengraph-image",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: lang === "fa" ? "رضا یعقوبی، مهندس نرم‌افزار و توسعه‌دهندهٔ فول‌استک" : descriptions.en.title,
  };
  return {
    metadataBase: new URL(siteUrl),
    title, description,
    alternates: { canonical: url, languages },
    manifest: "/site.webmanifest",
    openGraph: {
      type: "website", title, description, url, locale,
      alternateLocale: descriptions[lang === "fa" ? "en" : "fa"].locale,
      images: [image],
      siteName: "Reza Yaghoubi",
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : undefined,
  };
}

export function structuredData(lang: Lang) {
  const person = siteUrl + "#person";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": person,
        name: "Reza Yaghoubi",
        alternateName: "رضا یعقوبی",
        jobTitle: "Software Engineer",
        url: siteUrl,
        sameAs: [profiles.github, profiles.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": siteUrl + "#website",
        url: siteUrl,
        name: "Reza Yaghoubi",
        inLanguage: ["en", "fa"],
        author: { "@id": person },
      },
      {
        "@type": "ProfilePage",
        url: languages[lang],
        name: descriptions[lang].title,
        inLanguage: lang,
        isPartOf: { "@id": siteUrl + "#website" },
        mainEntity: { "@id": person },
      },
    ],
  };
}
