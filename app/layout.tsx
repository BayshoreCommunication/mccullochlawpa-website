import type { Metadata } from "next";

import "./globals.css";
import { Providers } from "./providers";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import ScrollToTop from "@/components/shared/ScrollToTop";
import { Merriweather } from "next/font/google";

const merriweather = Merriweather({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "700", "900"], // Merriweather available weights
});

export const metadata: Metadata = {
  title: "McCulloch Law, P.A. | Tampa Personal Injury & Criminal Defense Attorney",
  description:
    "McCulloch Law, P.A. provides experienced personal injury and criminal defense representation across Tampa Bay. Led by former prosecutor Drew McCulloch. Free 24/7 consultation.",
  metadataBase: new URL("https://www.mcfloridalaw.com"),
  alternates: {
    canonical: "/",
  },

  openGraph: {
    images: "/opengraph-image.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={merriweather.className}>
      <body className="bg-white text-[#0B0C0E]">
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
