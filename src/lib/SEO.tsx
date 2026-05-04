import React, { useEffect } from "react";

type SEOProps = {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  jsonLd?: Record<string, unknown> | null;
};

const SITE_NAME = "MediPackages";
const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string) || "https://medipackages.example";
const DEFAULT_IMAGE = `${SITE_URL}/icon.png`;

function upsertMeta(selector: string, attr: string, value: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    if (selector.startsWith("meta[name")) {
      const name = selector.match(/meta\[name=\"(.*)\"\]/)?.[1];
      if (name) el.setAttribute("name", name);
    } else if (selector.startsWith("meta[property")) {
      const prop = selector.match(/meta\[property=\"(.*)\"\]/)?.[1];
      if (prop) el.setAttribute("property", prop);
    }
    document.head.appendChild(el);
  }
  el!.setAttribute(attr, value);
}

function setOrCreateLinkRel(rel: string, href: string) {
  let link = document.querySelector(
    `link[rel=\"${rel}\"]`,
  ) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", rel);
    document.head.appendChild(link);
  }
  link.href = href;
}

export default function SEO({
  title,
  description,
  keywords,
  image,
  url,
  jsonLd,
}: SEOProps) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${SITE_NAME}` : SITE_NAME;
    document.title = fullTitle;

    upsertMeta(
      'meta[name="description"]',
      "content",
      description ||
        "MediPackages: AI-powered medical package finder for PMJAY & MAA Yojana.",
    );
    upsertMeta(
      'meta[name="keywords"]',
      "content",
      keywords ||
        "Medi, medical packages, surgical packages, PMJAY, MAA Yojana, Maa Yojana, healthcare packages",
    );
    upsertMeta(
      'meta[name="viewport"]',
      "content",
      "width=device-width, initial-scale=1",
    );
    setOrCreateLinkRel("canonical", url || SITE_URL);

    // Open Graph
    upsertMeta('meta[property="og:type"]', "content", "website");
    upsertMeta('meta[property="og:site_name"]', "content", SITE_NAME);
    upsertMeta('meta[property="og:title"]', "content", fullTitle);
    upsertMeta(
      'meta[property="og:description"]',
      "content",
      description ||
        "MediPackages: AI-powered medical package finder for PMJAY & MAA Yojana.",
    );
    upsertMeta('meta[property="og:url"]', "content", url || SITE_URL);
    upsertMeta('meta[property="og:image"]', "content", image || DEFAULT_IMAGE);

    // Twitter
    upsertMeta('meta[name="twitter:card"]', "content", "summary_large_image");
    upsertMeta('meta[name="twitter:title"]', "content", fullTitle);
    upsertMeta(
      'meta[name="twitter:description"]',
      "content",
      description ||
        "MediPackages: AI-powered medical package finder for PMJAY & MAA Yojana.",
    );
    upsertMeta('meta[name="twitter:image"]', "content", image || DEFAULT_IMAGE);

    upsertMeta('meta[name="theme-color"]', "content", "#0ea5e9");

    // JSON-LD
    const id = "mp-jsonld";
    let script = document.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = id;
      document.head.appendChild(script);
    }
    const json = jsonLd || {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    };
    script.textContent = JSON.stringify(json);

    return () => {};
  }, [title, description, keywords, image, url, jsonLd]);

  return null;
}
