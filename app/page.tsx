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
  title: "Injured or Charged in Tampa? Call a Former Prosecutor Now",
  description:
    "McCulloch Law, P.A. defends Tampa Bay clients in personal injury and criminal cases. Led by former state prosecutor Drew McCulloch. Call (813) 444-2817 24/7.",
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
