"use client";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// Hotel Organization Schema
export function HotelJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Hotel",
        name: "BayView Luxury Resort",
        description:
          "Experience world-class luxury at BayView Resort, Cox's Bazar. Premium beachfront accommodations, fine dining, spa, and unforgettable ocean views.",
        url: "https://bayview-resort.vercel.app",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=630&fit=crop",
        telephone: "+880-1XXX-XXXXXX",
        email: "info@bayview.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Laboni Beach",
          addressLocality: "Cox's Bazar",
          addressCountry: "BD",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 21.4272,
          longitude: 92.0058,
        },
        starRating: { "@type": "Rating", ratingValue: 5 },
        priceRange: "৳15,000 - ৳45,000",
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Swimming Pool", value: true },
          { "@type": "LocationFeatureSpecification", name: "Spa", value: true },
          { "@type": "LocationFeatureSpecification", name: "Restaurant", value: true },
          { "@type": "LocationFeatureSpecification", name: "Conference Hall", value: true },
          { "@type": "LocationFeatureSpecification", name: "Beach Access", value: true },
          { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
        ],
        sameAs: [],
      }}
    />
  );
}

// BreadcrumbList Schema
export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: `https://bayview-resort.vercel.app${item.url}`,
        })),
      }}
    />
  );
}

// Room/HotelRoom Schema
export function RoomJsonLd({
  name,
  description,
  price,
  image,
  slug,
}: {
  name: string;
  description: string;
  price: number;
  image: string;
  slug: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: `${name} - BayView Luxury Resort`,
        description,
        image,
        url: `https://bayview-resort.vercel.app/rooms/${slug}`,
        brand: { "@type": "Brand", name: "BayView Luxury Resort" },
        offers: {
          "@type": "Offer",
          priceCurrency: "BDT",
          price: price,
          availability: "https://schema.org/InStock",
          url: `https://bayview-resort.vercel.app/rooms/${slug}`,
        },
      }}
    />
  );
}

// FAQ Page Schema
export function FaqJsonLd({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }}
    />
  );
}
