import BreadcrumbSection from "@/components/shared/BreadcrumbSection";
import GetAllPostData from "@/lib/GetPostData";
import React from "react";
import BlogPage from "@/components/blog/BlogPage";
import Testimonials from "@/components/testimonials/Testimonials";
import Expect from "@/components/home/Expect";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Read 5-Star Reviews From the Tampa Bay Clients We Helped",
  description:
    "See why Tampa Bay clients rate McCulloch Law, P.A. 5 out of 5 stars. Read real reviews on criminal defense, DUI and traffic cases, then call (813) 444-2817.",
  alternates: {
    canonical: "/testimonials",
  },
};

const page = async () => {
  return (
    <div>
      <BreadcrumbSection
        title="Testimonial"
        subtitle="We’ve had the privilege of helping many clients through their legal matters, and here is what they have to say about their experience. Hear from our clients."
      />
      <Testimonials />
      <div className="bg-[#F9F9F9]">
        <Expect />
      </div>
    </div>
  );
};

export default page;
