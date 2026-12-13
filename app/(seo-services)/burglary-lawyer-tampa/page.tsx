import { Metadata } from "next";
import React from "react";
import ServiceCtaBanner from "@/components/seo-services/shared/ServiceCtaBanner";
import {
  BGHero,
  BGContactFormSection,
  BGWhatCountsSection,
  BGTypesSection,
  BGPenaltiesSection,
  BGEvidenceSection,
  BGDefensesSection,
  BGWhatHappensAfterArrestSection,
  BGCommonMistakesSection,
  BGHowWeHandleSection,
  BGWhyChooseSection,
  BGApartSection,
  BGServesSection,
  BGCourtsCitiesSection,
  BGTestimonialsSection,
  BGFreeCaseReviewSection,
  BGFAQSection,
} from "@/components/seo-services/burglary-lawyer-tampa";

export const metadata: Metadata = {
  title: "Tampa Burglary Defense Attorney | McCulloch Law, P.A.",
  description:
    "Don’t wait during the first 24 hours after a burglary charge. Call us to start building your defense against burglary, unlawful entry, and related felony charges.",
  alternates: {
    canonical: "/burglary-lawyer-tampa",
  },
  openGraph: {
    title: "Tampa Burglary Defense Attorney | McCulloch Law, P.A.",
    description:
      "Don’t wait during the first 24 hours after a burglary charge. Call us to start building your defense against burglary, unlawful entry, and related felony charges.",
    url: "https://www.mcfloridalaw.com/burglary-lawyer-tampa",
    siteName: "McCulloch Law P.A.",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/seo-services/burglary-lawyer-tampa/tampa-burglary-defense-attorney-felony-charges-hero.webp",
        width: 1200,
        height: 708,
        alt: "Tampa burglary defense attorney protecting client rights against serious felony unlawful entry charges",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tampa Burglary Defense Attorney | McCulloch Law, P.A.",
    description:
      "Don’t wait during the first 24 hours after a burglary charge. Call us to start building your defense against burglary, unlawful entry, and related felony charges.",
    images: [
      "/images/seo-services/burglary-lawyer-tampa/tampa-burglary-defense-attorney-felony-charges-hero.webp",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
};

const jsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LegalService", "Attorney"],
      "@id": "https://www.mcfloridalaw.com/burglary-lawyer-tampa/#legalService",
      name: "McCulloch Law, P.A. - Tampa Burglary Defense Attorney",
      description:
        "Don’t wait during the first 24 hours after a burglary charge. Call us to start building your defense against burglary, unlawful entry, and related felony charges.",
      url: "https://www.mcfloridalaw.com/burglary-lawyer-tampa",
      telephone: "(813) 444-2817",
      email: "office@mcfloridalaw.com",
      priceRange: "$$",
      image: {
        "@type": "ImageObject",
        url: "https://www.mcfloridalaw.com/images/seo-services/burglary-lawyer-tampa/tampa-burglary-defense-attorney-felony-charges-hero.webp",
        caption: "Tampa Burglary Defense Attorney Felony Charges Hero",
        description:
          "McCulloch Law, P.A. defends clients accused of first-degree, second-degree, third-degree, and attempted burglary charges across Tampa and Hillsborough County.",
        width: 1200,
        height: 708,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "238 East Davis Boulevard, Ste 202",
        addressLocality: "Tampa",
        addressRegion: "FL",
        postalCode: "33606",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 27.9333,
        longitude: -82.4578,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
      areaServed: [
        {
          "@type": "City",
          name: "Tampa",
        },
        {
          "@type": "AdministrativeArea",
          name: "Hillsborough County",
        },
        {
          "@type": "AdministrativeArea",
          name: "Tampa Bay",
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.mcfloridalaw.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Tampa Burglary Defense Attorney",
          item: "https://www.mcfloridalaw.com/burglary-lawyer-tampa",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you be charged with burglary if nothing was stolen?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Florida burglary law does not require the State to prove that the accused stole property. The charge may still apply if prosecutors believe the person entered or remained inside with the intent to commit another offense.",
          },
        },
        {
          "@type": "Question",
          name: "Can you leave Florida while facing a burglary charge?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on the release conditions set by the court. A judge may limit where you can travel. A judge may also require the court's permission before you leave the area.. Review your release order with your attorney before you make travel plans.",
          },
        },
        {
          "@type": "Question",
          name: "Can a burglary charge be expunged in Florida?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Some burglary-related records may qualify for relief. This depends on the case outcome, your criminal history, and the specific offense. But a formal conviction (an adjudication of guilt) cannot be expunged or sealed in Florida. Generally, expungement means destroying the record. It only applies if charges were dropped, dismissed, or never filed. Record sealing means hiding the record from public view. It may be an option for certain eligible cases with a withhold of adjudication. However, Florida law excludes some offenses from sealing, even if adjudication is withheld. One example is burglary of a dwelling. Also, eligible records are never cleared automatically. You must file a formal application.",
          },
        },
        {
          "@type": "Question",
          name: "Can a property owner sue someone accused of burglary?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. A property owner can file a separate civil claim. This is a case to get money back for financial losses or property damage. This can happen even when a criminal case is also open. The civil case uses a different legal process than the criminal case.",
          },
        },
      ],
    },
  ],
};

export default function BurglaryLawyerTampaPage() {
  return (
    <>
      <script
        id="burglary-lawyer-tampa-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="w-full">
        <BGHero />
        <BGContactFormSection />
        <BGWhatCountsSection />
        <BGTypesSection />
        <ServiceCtaBanner />
        <BGPenaltiesSection />
        <BGEvidenceSection />
        <BGDefensesSection />
        <ServiceCtaBanner />
        <BGWhatHappensAfterArrestSection />
        <BGCommonMistakesSection />
        <BGHowWeHandleSection />
        <ServiceCtaBanner />
        <BGWhyChooseSection />
        <BGApartSection />
        <BGServesSection />
        <ServiceCtaBanner />
        <BGCourtsCitiesSection />
        <BGTestimonialsSection />
        <BGFreeCaseReviewSection />
        <ServiceCtaBanner />
        <BGFAQSection />
      </div>
    </>
  );
}
