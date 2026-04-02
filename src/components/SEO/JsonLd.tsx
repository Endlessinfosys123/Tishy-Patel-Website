import React from "react";

export const JsonLd = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Tishy Patel",
    "jobTitle": "Founder & CEO",
    "affiliation": [
      {
        "@type": "Organization",
        "name": "QUANTIFYRE LLP",
        "url": "https://quantifyre.vercel.app"
      },
      {
        "@type": "Organization",
        "name": "ENDLESSINFOSYS",
        "url": "https://endlessinfosys.com"
      }
    ],
    "url": "https://tishypatel.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Gandhinagar",
      "addressRegion": "Gujarat",
      "addressCountry": "India"
    },
    "sameAs": [
      "https://www.instagram.com/tishypatel3112",
      "https://in.linkedin.com/in/tishypatelofficial"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
