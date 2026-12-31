import { SITE } from "@/components/vehicle-inspections/sections/site"
import { AREA_SERVED } from "@/lib/areas"
import { SERVICE_AREA } from "@/lib/areas/service-area"

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  "@id": "https://www.provehicleinspections.com/#business",
  name: "Pro Vehicle Inspections",
  url: "https://www.provehicleinspections.com",
  // The same business on Google: its profile, where the reviews are.
  sameAs: [SITE.googleReviews],
  logo: "https://www.provehicleinspections.com/images/pvi-logo-512.png",
  telephone: "+441992245660",
  image: "https://www.provehicleinspections.com/images/share-inspection.jpg",
  // The EV battery check is named with its own area while it is not offered everywhere the inspections are.
  description:
    SERVICE_AREA.evLong === SERVICE_AREA.long
      ? `Independent mobile pre-purchase vehicle inspections and EV battery State of Health checks across ${SERVICE_AREA.long}.`
      : `Independent mobile pre-purchase vehicle inspections across ${SERVICE_AREA.long}. EV battery State of Health checks across ${SERVICE_AREA.evLong}.`,
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Waltham Abbey",
    addressRegion: "Essex",
    addressCountry: "GB",
  },
  areaServed: AREA_SERVED,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "10:00",
      closes: "16:00",
    },
  ],
  makesOffer: [
    {
      "@type": "Offer",
      url: "https://www.provehicleinspections.com/",
      itemOffered: {
        "@type": "Service",
        name: "Standard Pre-Purchase Vehicle Inspection",
        serviceType: "Pre-purchase vehicle inspection",
        description: "In-depth 160-point mechanical and condition inspection with diagnostics, road test, history check, video review, photo evidence, same-day report and buying guidance.",
      },
      price: "249.99",
      priceCurrency: "GBP",
    },
    {
      "@type": "Offer",
      url: "https://www.provehicleinspections.com/",
      itemOffered: {
        "@type": "Service",
        name: "Premium Pre-Purchase Vehicle Inspection",
        serviceType: "Pre-purchase vehicle inspection",
        description: "Everything in Standard, including video review, evidence and buying guidance, plus a deeper 260-point assessment, extended road test and additional vehicle and seller provenance searches subject to available records and cooperation.",
      },
      price: "299.99",
      priceCurrency: "GBP",
    },
    {
      "@type": "Offer",
      url: "https://www.provehicleinspections.com/ev-battery-health-check",
      itemOffered: {
        "@type": "Service",
        name: "EV Battery Health Check",
        serviceType: "EV traction battery State of Health assessment",
        description: "The CARA Approved Autel EV Battery Health Test and end-customer battery health report on their own, without a vehicle inspection, on compatible electric and plug-in hybrid vehicles.",
      },
      price: "149.99",
      priceCurrency: "GBP",
    },
    {
      "@type": "Offer",
      url: "https://www.provehicleinspections.com/ev-battery-health-check",
      itemOffered: {
        "@type": "Service",
        name: "EV Battery State of Health Report",
        serviceType: "EV traction battery State of Health assessment",
        description: "Optional EV battery SOH assessment using a Battery Health Check CARA Approved Autel EV Battery Health Test, with an end-customer battery health report on compatible electric and plug-in hybrid vehicles.",
      },
      price: "49.99",
      priceCurrency: "GBP",
    },
    {
      "@type": "Offer",
      url: "https://www.provehicleinspections.com/mechanical-inspection",
      itemOffered: {
        "@type": "Service",
        name: "Mechanical Inspection",
        serviceType: "Independent vehicle fault inspection",
        description: "Independent, unbiased inspection of a fault after garage work or after buying from a dealer: full diagnostic scan with live data, photos and video, a written report on the findings and likely cause, and a signed statement of truth for a Small Claims case.",
      },
      price: "499.99",
      priceCurrency: "GBP",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Vehicle Inspection Services",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Standard Pre-Purchase Vehicle Inspection",
        price: "249.99",
        priceCurrency: "GBP",
      },
      {
        "@type": "Offer",
        name: "Premium Pre-Purchase Vehicle Inspection",
        price: "299.99",
        priceCurrency: "GBP",
      },
      {
        "@type": "Offer",
        name: "EV Battery Health Check",
        price: "149.99",
        priceCurrency: "GBP",
      },
      {
        "@type": "Offer",
        name: "EV Battery State of Health Report Add-on",
        price: "49.99",
        priceCurrency: "GBP",
      },
      {
        "@type": "Offer",
        name: "Mechanical Inspection",
        price: "499.99",
        priceCurrency: "GBP",
      },
    ],
  },
}

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.provehicleinspections.com/#website",
  name: "Pro Vehicle Inspections",
  url: "https://www.provehicleinspections.com",
  inLanguage: "en-GB",
  publisher: { "@id": "https://www.provehicleinspections.com/#business" },
}

export function LocalBusinessSchema() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
    </>
  )
}
