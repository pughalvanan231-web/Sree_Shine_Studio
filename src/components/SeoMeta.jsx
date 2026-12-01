import { useEffect } from "react";
import { COMPANY_PROFILE } from "../content/company";

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export default function SeoMeta({ title, description, canonicalPath }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Sunshine Corporate`
      : "Sunshine Corporate | IT Services & Event Management";
    document.title = fullTitle;

    if (description) {
      upsertMeta("name", "description", description);
      upsertMeta("property", "og:description", description);
    }

    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:type", "website");

    if (typeof window !== "undefined") {
      const path = canonicalPath || window.location.pathname;
      const canonicalUrl = `${window.location.origin}${path}`;

      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      link.setAttribute("href", canonicalUrl);
      upsertMeta("property", "og:url", canonicalUrl);

      // Factually supported Organization structured data
      let ld = document.getElementById("sunshine-org-jsonld");
      if (!ld) {
        ld = document.createElement("script");
        ld.id = "sunshine-org-jsonld";
        ld.type = "application/ld+json";
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: COMPANY_PROFILE.brandName,
        url: window.location.origin,
        telephone: COMPANY_PROFILE.contact.phone,
        areaServed: ["Coimbatore", "Tiruppur", "Erode", "Tamil Nadu"],
        sameAs: COMPANY_PROFILE.socials.map((s) => s.url),
      });
    }
  }, [title, description, canonicalPath]);

  return null;
}
