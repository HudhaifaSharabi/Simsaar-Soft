type SchemaArgs = {
  url: string;
  title: string;
  description: string;
};

export const buildSchema = ({ url, title, description }: SchemaArgs) => {
  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: url.replace(/\/white-label$/, ""),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "White-Label Execution",
        item: url,
      },
    ],
  };

  const webPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en",
  };

  const service = {
    "@type": "Service",
    name: "White-Label Execution",
    description,
    provider: {
      "@type": "Organization",
      name: "SimSaar",
      url: url.replace(/\/white-label$/, ""),
    },
    areaServed: {
      "@type": "GeoCircle",
      name: "Global",
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [webPage, breadcrumb, service],
  };
};
