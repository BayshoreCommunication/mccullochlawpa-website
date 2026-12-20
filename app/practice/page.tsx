import BreadcrumbSection from "@/components/shared/BreadcrumbSection";
import PersonalInjury from "@/components/practice/PersonalInjury";
import CriminalDefense from "@/components/practice/CriminalDefense";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personal Injury and Criminal Defense Help Across Tampa Bay",
  description:
    "Explore McCulloch Law's personal injury and criminal defense services in Tampa Bay, from car crashes to DUI and drug charges. Free consultation, open 24/7.",
  alternates: {
    canonical: "/practice",
  },
};

export default function Page() {
  return (
    <>
      <BreadcrumbSection
        title="Explore the Services We Offer in Personal Injury and Criminal Defense"
        subtitle="McCulloch Law, P.A. offers a focused range of services designed to support clients during some of the most challenging moments of their lives."
      />
      <PersonalInjury  />
      <CriminalDefense />
    </>
  );
}
