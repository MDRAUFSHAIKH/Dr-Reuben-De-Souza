import { Helmet } from 'react-helmet-async';
import { DOCTOR_DETAILS } from '../constants';

interface SEOProps {
  title?: string;
  description?: string;
  slug?: string;
}

export function SEO({ title, description, slug }: SEOProps) {
  const fullTitle = title ? `${title} | ${DOCTOR_DETAILS.name}` : `${DOCTOR_DETAILS.name} - ${DOCTOR_DETAILS.title}`;
  const fullDescription = description || DOCTOR_DETAILS.tagline;
  const url = `${process.env.APP_URL}${slug || ''}`;

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": DOCTOR_DETAILS.name,
    "description": DOCTOR_DETAILS.tagline,
    "image": "https://images.unsplash.com/photo-1559839734-2b71f1536783",
    "@id": url,
    "url": url,
    "telephone": DOCTOR_DETAILS.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "CMM Hospital, Off Fr. Agnelo Road, Altinho",
      "addressLocality": "Panaji",
      "addressRegion": "Goa",
      "postalCode": "403001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 15.497446,
      "longitude": 73.818843
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "10:00",
      "closes": "18:00"
    },
    "medicalSpecialty": "PlasticSurgery",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "21"
    }
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <link rel="canonical" href={url} />
      
      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />

      <script type="application/ld+json">
        {JSON.stringify(schemaMarkup)}
      </script>
    </Helmet>
  );
}
