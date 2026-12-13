import { Metadata } from "next";
import React from "react";
import ServiceCtaBanner from "@/components/seo-services/shared/ServiceCtaBanner";
import {
  CMHero,
  CMContactFormSection,
  CMWhatCountsSection,
  CMTypesSection,
  CMPenaltiesSection,
  CMEvidenceSection,
  CMDefensesSection,
  CMWhatHappensAfterArrestSection,
  CMCommonMistakesSection,
  CMHowWeHandleSection,
  CMWhyChooseSection,
  CMApartSection,
  CMServesSection,
  CMCourtsCitiesSection,
  CMTestimonialsSection,
  CMFreeCaseReviewSection,
  CMFAQSection,
} from "@/components/seo-services/criminal-mischief-lawyer-tampa";

export const metadata: Metadata = {
  title: "Tampa Criminal Mischief Lawyer | Free Initial Consultation",
  description:
    "Need a Tampa criminal mischief lawyer? McCulloch Law, P.A. defends vandalism and property damage charges across Tampa Bay. Call (813) 444-2817 for free review.",
  alternates: {
    canonical: "/criminal-mischief-lawyer-tampa",
  },
  openGraph: {
    title: "Tampa Criminal Mischief Lawyer | Free Initial Consultation",
    description:
      "Need a Tampa criminal mischief lawyer? McCulloch Law, P.A. defends vandalism and property damage charges across Tampa Bay. Call (813) 444-2817 for free review.",
    url: "https://www.mcfloridalaw.com/criminal-mischief-lawyer-tampa",
    siteName: "McCulloch Law P.A.",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/seo-services/criminal-mischief-lawyer-tampa/tampa-criminal-mischief-lawyer-property-damage-hero.webp",
        width: 1200,
        height: 708,
        alt: "Tampa criminal mischief lawyer building fast legal defense against property damage and vandalism charges",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tampa Criminal Mischief Lawyer | Free Initial Consultation",
    description:
      "Need a Tampa criminal mischief lawyer? McCulloch Law, P.A. defends vandalism and property damage charges across Tampa Bay. Call (813) 444-2817 for free review.",
    images: [
      "/images/seo-services/criminal-mischief-lawyer-tampa/tampa-criminal-mischief-lawyer-property-damage-hero.webp",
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
      "@id":
        "https://www.mcfloridalaw.com/criminal-mischief-lawyer-tampa/#legalService",
      name: "McCulloch Law, P.A. - Tampa Criminal Mischief Lawyer",
      description:
        "Need a Tampa criminal mischief lawyer? McCulloch Law, P.A. defends vandalism and property damage charges across Tampa Bay. Call (813) 444-2817 for free review.",
      url: "https://www.mcfloridalaw.com/criminal-mischief-lawyer-tampa",
      telephone: "(813) 444-2817",
      email: "office@mcfloridalaw.com",
      priceRange: "$$",
      image: {
        "@type": "ImageObject",
        url: "https://www.mcfloridalaw.com/images/seo-services/criminal-mischief-lawyer-tampa/tampa-criminal-mischief-lawyer-property-damage-hero.webp",
        caption: "Tampa Criminal Mischief Lawyer Property Damage Hero",
        description:
          "McCulloch Law, P.A. defends clients accused of criminal mischief, graffiti, vandalism, and felony property damage charges across Tampa and Hillsborough County.",
        width: 1200,
        height: 708,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "238 East Davis Boulevard, Suite 202",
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
          name: "Tampa Criminal Mischief Lawyer",
          item: "https://www.mcfloridalaw.com/criminal-mischief-lawyer-tampa",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Can criminal mischief charges be dropped in Florida?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A criminal mischief charge may be dismissed in some circumstances, but dismissal is not guaranteed. The evidence, legal issues, charging decisions and developments in the case can affect whether dismissal is possible. A defense lawyer can review the facts and explain the available options.",
          },
        },
        {
          "@type": "Question",
          name: "Can I enter a diversion program for criminal mischief in Hillsborough County?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Some defendants in Hillsborough County may qualify for a local diversion or intervention program administered through the Thirteenth Judicial Circuit State Attorney's Office, such as the Misdemeanor Intervention Program (MIP) for qualifying misdemeanors or Pre-Trial Intervention (PTI) under Florida Statute § 948.08 for qualifying third-degree felonies. Eligibility depends on the charge, criminal history, victim restitution requirements, program rules and prosecutor approval and acceptance is not automatic.",
          },
        },
        {
          "@type": "Question",
          name: "Should I speak to a lawyer before talking to the police?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It is generally wise to speak with a criminal defense lawyer before answering questions about an alleged offense. Statements you make may become evidence in the case. A lawyer can explain your rights and help you understand how to respond.",
          },
        },
        {
          "@type": "Question",
          name: "How much does a criminal mischief lawyer cost in Tampa?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Legal fees depend on the charge, the complexity of the case, the evidence involved and the work required. McCulloch Law, P.A. offers a free initial consultation where we can review your situation and explain the fee structure for your case.",
          },
        },
      ],
    },
  ],
};

export default function CriminalMischiefLawyerTampaPage() {
  return (
    <>
      <script
        id="criminal-mischief-lawyer-tampa-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="w-full">
        <CMHero />
        <CMContactFormSection />
        <CMWhatCountsSection />
        <CMTypesSection />
        <ServiceCtaBanner />
        <CMPenaltiesSection />
        <CMEvidenceSection />
        <CMDefensesSection />
        <ServiceCtaBanner />
        <CMWhatHappensAfterArrestSection />
        <CMCommonMistakesSection />
        <CMHowWeHandleSection />
        <ServiceCtaBanner />
        <CMWhyChooseSection />
        <CMApartSection />
        <CMServesSection />
        <ServiceCtaBanner />
        <CMCourtsCitiesSection />
        <CMTestimonialsSection />
        <CMFreeCaseReviewSection />
        <ServiceCtaBanner />
        <CMFAQSection />
      </div>
    </>
  );
}
