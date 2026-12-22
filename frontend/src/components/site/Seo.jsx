import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_URL } from "@/lib/site";

// Updates the default tags from public/index.html in place, so crawlers without JS still get sensible defaults.
function upsert(tag, keyAttr, key, valueAttr, value) {
  let el = document.head.querySelector(`${tag}[${keyAttr}="${key}"]`);
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(keyAttr, key);
    document.head.appendChild(el);
  }
  el.setAttribute(valueAttr, value);
}

function upsertFaqSchema(faqItems) {
  const existing = document.head.querySelector('script[type="application/ld+json"][data-schema="faq"]');
  if (!faqItems || faqItems.length === 0) {
    if (existing) existing.remove();
    return;
  }

  // Deduplicate questions so structured data matches unique visible FAQs on the page.
  const seen = new Set();
  const mainEntity = [];
  for (const item of faqItems) {
    if (!item?.q || !item?.a || seen.has(item.q)) continue;
    seen.add(item.q);
    mainEntity.push({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    });
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  };

  let script = existing;
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-schema", "faq");
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

export default function Seo({ title, description, faqItems }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const url = `${SITE_URL}${pathname === "/" ? "" : pathname}`;
    document.title = title;
    upsert("meta", "name", "description", "content", description);
    upsert("meta", "property", "og:title", "content", title);
    upsert("meta", "property", "og:description", "content", description);
    upsert("meta", "property", "og:url", "content", url);
    upsert("link", "rel", "canonical", "href", url);
    upsertFaqSchema(faqItems);
  }, [title, description, pathname, faqItems]);

  return null;
}
