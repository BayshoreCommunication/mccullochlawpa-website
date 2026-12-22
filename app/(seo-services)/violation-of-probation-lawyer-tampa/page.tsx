import { Metadata } from "next";
import React from "react";
import ServiceCtaBanner from "@/components/seo-services/shared/ServiceCtaBanner";
import {
  VOPHero,
  VOPContactFormSection,
  VOPWhatIsSection,
  VOPTypesSection,
  VOPPenaltiesSection,
  VOPEvidenceSection,
  VOPDefensesSection,
  VOPProcessSection,
  VOPMistakesSection,
  VOPHowWeHandleSection,
  VOPWhyChooseSection,
  VOPApartSection,
  VOPPracticeAreasSection,
  VOPCourtsCitiesSection,
  VOPTestimonialsSection,
  VOPFinalContactSection,
  VOPFAQSection,
} from "@/components/seo-services/violation-of-probation-lawyer-tampa";

export const metadata: Metadata = {
  title: "Tampa Violation of Probation Lawyer | Free Consultation",
  description:
    "Facing a probation violation in Tampa? McCulloch Law, P.A. defends technical and new-law violations. Call (813) 444-2817 for a free consultation.",
  alternates: {
    canonical: "https://www.mcfloridalaw.com/violation-of-probation-lawyer-tampa",
  },
  openGraph: {
    title: "Tampa Violation of Probation Lawyer | Free Consultation",
    description:
      "Facing a probation violation in Tampa? McCulloch Law, P.A. defends technical and new-law violations. Call (813) 444-2817 for a free consultation.",
    url: "https://www.mcfloridalaw.com/violation-of-probation-lawyer-tampa",
    siteName: "McCulloch Law P.A.",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/seo-services/violation-of-probation-lawyer-tampa/tampa-violation-of-probation-defense-attorney-hero.webp",
        width: 1000,
        height: 590,
        alt: "Tampa violation of probation defense attorney protecting client rights in Hillsborough County courtroom",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tampa Violation of Probation Lawyer | Free Consultation",
    description:
      "Facing a probation violation in Tampa? McCulloch Law, P.A. defends technical and new-law violations. Call (813) 444-2817 for a free consultation.",
    images: [
      "/images/seo-services/violation-of-probation-lawyer-tampa/tampa-violation-of-probation-defense-attorney-hero.webp",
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
        "https://www.mcfloridalaw.com/violation-of-probation-lawyer-tampa/#legalService",
      name: "McCulloch Law, P.A. - Tampa Violation of Probation Lawyer",
      description:
        "Facing a probation violation in Tampa? McCulloch Law, P.A. defends technical and new-law violations. Call (813) 444-2817 for a free consultation.",
      url: "https://www.mcfloridalaw.com/violation-of-probation-lawyer-tampa",
      telephone: "(813) 444-2817",
      email: "office@mcfloridalaw.com",
      priceRange: "$$",
      image: {
        "@type": "ImageObject",
        url: "https://www.mcfloridalaw.com/images/seo-services/violation-of-probation-lawyer-tampa/tampa-violation-of-probation-defense-attorney-hero.webp",
        caption: "Tampa Violation of Probation Defense Attorney Hero FL",
        description:
          "McCulloch Law, P.A. defends clients facing technical probation violations, new-law violations, absconding allegations, and VOP warrants across Tampa and Tampa Bay, FL.",
        width: 1000,
        height: 590,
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
        { "@type": "City", name: "Tampa" },
        { "@type": "AdministrativeArea", name: "Hillsborough County" },
        { "@type": "AdministrativeArea", name: "Tampa Bay" },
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
          name: "Tampa Violation of Probation Lawyer",
          item: "https://www.mcfloridalaw.com/violation-of-probation-lawyer-tampa",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Can a Probation Violation Be Dismissed in Florida?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. A judge may dismiss a probation violation allegation if the state does not establish the alleged violation or if the evidence does not support the required legal findings. Your attorney can examine the violation affidavit, probation conditions, and supporting evidence to identify possible grounds for challenging the allegation.",
          },
        },
        {
          "@type": "Question",
          name: "What Happens If I Violate Probation for the First Time in Florida?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A first violation does not automatically mean you will go to jail. Depending on the circumstances, the court may continue probation, modify its conditions, or impose another lawful sanction. Certain eligible technical violations may qualify for Florida's alternative sanctioning program under Florida Statute § 948.06.",
          },
        },
        {
          "@type": "Question",
          name: "Can I Go to Jail for Missing a Probation Appointment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, missing a required probation appointment can lead to a violation allegation. However, incarceration is not automatic. The court considers the circumstances, including whether the failure to report was willful and substantial when that standard applies.",
          },
        },
        {
          "@type": "Question",
          name: "Can I Be Arrested for a Probation Violation Without a Warrant?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Florida Statute § 948.06 authorizes probation officers and certain law enforcement officers to make a warrantless arrest when the legal requirements for that arrest are met. A judge may also issue a VOP warrant based on the required information presented to the court.",
          },
        },
        {
          "@type": "Question",
          name: "Can My Probation Be Extended After a Violation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A judge may modify probation or impose another lawful term of supervision following a violation, subject to statutory requirements and sentencing limits. The court must consider the original sentence and applicable legal restrictions when deciding what action to take.",
          },
        },
        {
          "@type": "Question",
          name: "Do I Have to Attend a Probation Violation Hearing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "If the court schedules a hearing, you must follow the applicable court appearance requirements. Your attorney can explain what to expect and represent you during the proceeding. Ignoring a hearing notice or court order can create additional legal problems.",
          },
        },
        {
          "@type": "Question",
          name: "What Happens If I Cannot Afford My Probation Payments?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "If you cannot afford court costs, fines, or restitution, your financial circumstances may be relevant to the violation proceeding. Florida law distinguishes an inability to pay from a willful refusal to pay. Keep records of your income, expenses, employment status, and payment history.",
          },
        },
        {
          "@type": "Question",
          name: "Can I Travel While on Probation in Florida?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Standard Florida probation conditions generally require prior permission from a probation officer or the court before leaving the county or approved geographic area, unless the probation order provides otherwise.",
          },
        },
        {
          "@type": "Question",
          name: "Can a New Criminal Charge Cause My Probation to Be Revoked?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. A new criminal charge can lead to a separate probation violation allegation, and a court can revoke probation even without a conviction on the new charge including if the charge is pending, dismissed, or results in an acquittal. Because VOP hearings use a lower burden of proof than criminal trials. However, an arrest or charge alone does not automatically establish that you committed the alleged offense or violated probation.",
          },
        },
      ],
    },
  ],
};

export default function ViolationOfProbationLawyerTampaPage() {
  return (
    <>
      <script
        id="violation-of-probation-lawyer-tampa-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="w-full">
        <VOPHero />
        <VOPContactFormSection />
        <VOPWhatIsSection />
        <ServiceCtaBanner />
        <VOPTypesSection />
        <VOPPenaltiesSection />
        <VOPEvidenceSection />
        <ServiceCtaBanner />
        <VOPDefensesSection />
        <VOPProcessSection />
        <VOPMistakesSection />
        <ServiceCtaBanner />
        <VOPHowWeHandleSection />
        <VOPWhyChooseSection />
        <VOPApartSection />
        <ServiceCtaBanner />
        <VOPPracticeAreasSection />
        <VOPCourtsCitiesSection />
        <VOPTestimonialsSection />
        <ServiceCtaBanner />
        <VOPFinalContactSection />
        <VOPFAQSection />
      </div>
    </>
  );
}
