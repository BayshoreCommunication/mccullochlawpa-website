import type { Metadata } from "next";
import dynamic from "next/dynamic";
import About from "@/components/home/About";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Expect from "@/components/home/Expect";
import Video from "@/components/home/Video";
import Blog from "@/components/shared/Blog";

const Testimonials = dynamic(() => import("@/components/shared/Testimonials"), {
  ssr: true,
});
const CaseSection = dynamic(() => import("@/components/home/CaseSection"), {
  ssr: true,
});

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "McCulloch Law, P.A. | Tampa Personal Injury & Criminal Defense Attorney",
  description:
    "McCulloch Law, P.A. offers trusted personal injury and criminal defense representation across Tampa Bay. Former state prosecutor Drew McCulloch available 24/7.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <CaseSection />
      <Expect />
      <Video />
      <Blog />
    </>
  );
}
