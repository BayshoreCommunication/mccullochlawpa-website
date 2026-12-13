import { Metadata } from "next";
import React from "react";
import ServiceCtaBanner from "@/components/seo-services/shared/ServiceCtaBanner";
import {
  TLHero,
  TLContactFormSection,
  TLWhatCountsSection,
  TLTypesSection,
  TLPenaltiesSection,
  TLEvidenceSection,
  TLDefensesSection,
  TLWhatHappensAfterArrestSection,
  TLCommonMistakesSection,
  TLHowWeHandleSection,
  TLWhyChooseSection,
  TLApartSection,
  TLServesSection,
  TLCourtsCitiesSection,
  TLTestimonialsSection,
  TLFreeCaseReviewSection,
  TLFAQSection,
} from "@/components/seo-services/theft-lawyer-tampa";

export const metadata: Metadata = {
  title: "Theft Lawyer in Tampa | Free Initial Consultation",
  description:
    "Facing theft charges in Tampa? Our theft lawyer at McCulloch Law defends petit theft, grand theft and shoplifting cases. Call (813) 444-2817 for case review.",
  alternates: {
    canonical: "/theft-lawyer-tampa",
  },
  openGraph: {
    title: "Theft Lawyer in Tampa | Free Initial Consultation",
    description:
      "Facing theft charges in Tampa? Our theft lawyer at McCulloch Law defends petit theft, grand theft and shoplifting cases. Call (813) 444-2817 for case review.",
    url: "https://www.mcfloridalaw.com/theft-lawyer-tampa",
    siteName: "McCulloch Law P.A.",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/seo-services/theft-lawyer-tampa/tampa-theft-defense-lawyer-criminal-charges-hero-fl.webp",
        width: 1200,
        height: 708,
        alt: "Tampa theft defense lawyer building fact-based representation against misdemeanor and felony theft charges",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Theft Lawyer in Tampa | Free Initial Consultation",
    description:
      "Facing theft charges in Tampa? Our theft lawyer at McCulloch Law defends petit theft, grand theft and shoplifting cases. Call (813) 444-2817 for case review.",
    images: [
      "/images/seo-services/theft-lawyer-tampa/tampa-theft-defense-lawyer-criminal-charges-hero-fl.webp",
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
      "@id": "https://www.mcfloridalaw.com/theft-lawyer-tampa/#legalService",
      name: "McCulloch Law, P.A. - Theft Lawyer in Tampa",
      description:
        "Facing theft charges in Tampa? Our theft lawyer at McCulloch Law defends petit theft, grand theft and shoplifting cases. Call (813) 444-2817 for case review.",
      url: "https://www.mcfloridalaw.com/theft-lawyer-tampa",
      telephone: "(813) 444-2817",
      email: "office@mcfloridalaw.com",
      priceRange: "$$",
      image: {
        "@type": "ImageObject",
        url: "https://www.mcfloridalaw.com/images/seo-services/theft-lawyer-tampa/tampa-theft-defense-lawyer-criminal-charges-hero-fl.webp",
        caption: "Tampa Theft Defense Lawyer Criminal Charges Hero FL",
        description:
          "McCulloch Law, P.A. defends clients accused of petit theft, grand theft, shoplifting, employee theft, and dealing in stolen property across Tampa and Hillsborough County.",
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
          name: "Theft Lawyer in Tampa",
          item: "https://www.mcfloridalaw.com/theft-lawyer-tampa",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is theft a felony in Florida?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not every theft offense is a felony. Petit theft is generally a misdemeanor, while grand theft is a felony. The classification depends on the property's value, the type of property, prior theft convictions, and other statutory circumstances.",
          },
        },
        {
          "@type": "Question",
          name: "Can shoplifting lead to a felony charge in Tampa?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Shoplifting may result in a felony charge when the circumstances meet specific statutory requirements. Coordinated retail theft, certain repeated theft patterns, and qualifying property values can lead to felony prosecution.",
          },
        },
        {
          "@type": "Question",
          name: "Can I be arrested for shoplifting even if I did not leave the store?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Florida's retail theft law covers more than carrying merchandise out of a store. Certain conduct involving possession, concealment, price tags, merchandise containers, and intent to deprive a merchant may support an investigation or charge. The facts and statutory requirements determine whether an offense occurred.",
          },
        },
        {
          "@type": "Question",
          name: "Can a first-time theft charge be dismissed?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A first-time theft charge may qualify for dismissal or another favorable resolution in some circumstances. However, dismissal is not automatic. The evidence, legal issues, prosecutorial decision, and eligibility for diversion or other programs all matter.",
          },
        },
        {
          "@type": "Question",
          name: "Can I go to jail for a first-time shoplifting offense?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A first-time shoplifting offense can carry criminal penalties, including possible incarceration. The potential sentence depends on the charge classification, property value, and applicable law. Some eligible defendants may have other resolution options.",
          },
        },
        {
          "@type": "Question",
          name: "Can a theft charge be sealed or expunged in Florida?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Under Florida law (Fla. Stat. §§ 943.0585 and 943.059), a formal theft conviction (adjudication of guilt) generally bars both record sealing and expungement. Expungement usually requires the charges to be dropped, dismissed, or acquitted, while sealing is generally available only if you receive a withhold of adjudication (where the court does not formally convict you). Even with a dismissal or withhold, eligibility is not automatic and depends on your criminal history and other legal requirements.",
          },
        },
        {
          "@type": "Question",
          name: "What should I do if police contact me about a theft investigation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Take the inquiry seriously by contacting a defense attorney right away. Do not call investigators back or answer questions on your own, destroy evidence, or make unnecessary statements. Preserve any relevant documents and messages, and let your lawyer guide your next steps.",
          },
        },
      ],
    },
  ],
};

export default function TheftLawyerTampaPage() {
  return (
    <>
      <script
        id="theft-lawyer-tampa-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="w-full">
        <TLHero />
        <TLContactFormSection />
        <TLWhatCountsSection />
        <TLTypesSection />
        <ServiceCtaBanner />
        <TLPenaltiesSection />
        <TLEvidenceSection />
        <TLDefensesSection />
        <ServiceCtaBanner />
        <TLWhatHappensAfterArrestSection />
        <TLCommonMistakesSection />
        <TLHowWeHandleSection />
        <ServiceCtaBanner />
        <TLWhyChooseSection />
        <TLApartSection />
        <TLServesSection />
        <ServiceCtaBanner />
        <TLCourtsCitiesSection />
        <TLTestimonialsSection />
        <TLFreeCaseReviewSection />
        <ServiceCtaBanner />
        <TLFAQSection />
      </div>
    </>
  );
}
