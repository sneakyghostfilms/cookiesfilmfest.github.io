export function buildFestivalListSchema({ name, description, url, festivals }) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: festivals.length,
      itemListElement: festivals.map((festival, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Organization",
          name: festival.name,
          url: festival.website,
          address: {
            "@type": "PostalAddress",
            addressLocality: festival.city,
            ...(festival.state && { addressRegion: festival.state }),
            addressCountry: festival.country,
          },
        },
      })),
    },
  };
}
