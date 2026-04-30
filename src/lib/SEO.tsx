import React from "react";
import { Helmet } from "react-helmet-async";

type SEOProps = {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  jsonLd?: Record<string, unknown> | null;
};

const SITE_NAME = "MediPackages";
const SITE_URL = (import.meta.env.VITE_SITE_URL as string) || "https://medipackages.example";
const DEFAULT_IMAGE = `${SITE_URL}/icons/icon-192.png`;

export default function SEO({
  title,
  description,
  keywords,
  image,
  url,
  jsonLd,
}: SEOProps) {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : SITE_NAME;
  const canonical = url || SITE_URL;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || "MediPackages: AI-powered medical package finder for PMJAY & MAA Yojana."} />
      <meta name="keywords" content={keywords || "Medi, medical packages, surgical packages, PMJAY, MAA Yojana, healthcare packages"} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || "MediPackages: AI-powered medical package finder for PMJAY & MAA Yojana."} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image || DEFAULT_IMAGE} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description || "MediPackages: AI-powered medical package finder for PMJAY & MAA Yojana."} />
      <meta name="twitter:image" content={image || DEFAULT_IMAGE} />

      {/* Basic mobile/SEO hints */}
      <meta name="theme-color" content="#0ea5e9" />

      {jsonLd ? (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      ) : (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
          })}
        </script>
      )}
    </Helmet>
  );
}
