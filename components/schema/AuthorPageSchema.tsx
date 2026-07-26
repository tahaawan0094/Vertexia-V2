import React from "react";
import { SITE_DESCRIPTION, SITE_LOGO, SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/components/schema/schemaConfig";

export type AuthorPageSchemaProps = {
  title?: string;
  description?: string;
  url?: string;
};

export default function AuthorPageSchema({
  title = "Vertexia Team",
  description =
    "Meet the Vertexia Team—web developers, SEO specialists, and digital experts sharing practical insights, guides, and industry best practices.",
  url = `${SITE_URL}/author/vertexia-team`,
}: AuthorPageSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": url,
    name: title,
    url,
    description,
    logo: {
      "@type": "ImageObject",
      url: SITE_LOGO,
    },
    sameAs: SOCIAL_LINKS,
    parentOrganization: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}
