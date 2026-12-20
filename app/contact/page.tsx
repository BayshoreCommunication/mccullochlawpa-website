import ContactForm from "@/components/contact/ContactForm";
import ContactVideo from "@/components/contact/ContactVideo";
import BreadcrumbSection from "@/components/shared/BreadcrumbSection";
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact a Tampa Attorney 24/7 for Your Free Consultation",
  description:
    "Hurt or facing charges? Contact McCulloch Law, P.A. in Tampa for a free consultation, day or night. Call (813) 444-2817 or send a message to get started.",
  alternates: {
    canonical: "/contact",
  },
};

const page = () => {
  return (
    <>
      <BreadcrumbSection
        title="Contact Us"
        subtitle="Connect with an attorney who’s ready to guide you, answer your questions, and help you understand the best path forward."
      />
      <ContactForm />
      <ContactVideo />
    </>
  );
};

export default page;
