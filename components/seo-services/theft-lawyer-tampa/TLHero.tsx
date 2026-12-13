"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { IoIosCall } from "react-icons/io";
import { FaCalendarAlt } from "react-icons/fa";

export interface TLHeroProps {
  bgImagePath?: string;
  personImagePath?: string;
  h1Title?: string;
  paragraph?: string;
  phoneNumber?: string;
  phoneCallHref?: string;
  consultationHref?: string;
  consultationText?: string;
}

export default function TLHero({
  bgImagePath = "/images/seo-services/theft-lawyer-tampa/tampa-theft-defense-lawyer-criminal-charges-hero-fl.webp",
  personImagePath = "/images/hero/Attorney.png",
  h1Title = "Tampa Theft Lawyer For Charges That Require a Defense Built Around the Facts",
  paragraph = "After you receive a court order for theft charges, you panic about what happens next, what the evidence means, or whether you have a way to challenge the accusation. The outcome of a theft case depends on its specific facts, the available evidence, and how the law applies. If you are under investigation, have been arrested, or are facing a theft charge, speak with our theft lawyer tampa. We review the allegations, examine the prosecution's evidence, and evaluate possible defenses and case resolutions.",
  phoneNumber = "(813) 444-2817",
  phoneCallHref = "tel:8134442817",
  consultationHref = "/contact",
  consultationText = "Free Initial Consultation",
}: TLHeroProps) {
  return (
    <section className="relative w-full bg-slate-900 overflow-hidden text-slate-800">
      {/* BACKGROUND IMAGE WITH OVERLAY */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bgImagePath}
          alt="Tampa theft defense lawyer building fact-based representation against misdemeanor and felony theft charges"
          title="Tampa Theft Defense Lawyer Criminal Charges Hero FL"
          data-description="McCulloch Law, P.A. defends clients accused of petit theft, grand theft, shoplifting, employee theft, and dealing in stolen property across Tampa and Hillsborough County."
          fill
          priority
          className="object-cover object-center opacity-40 lg:opacity-100"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/95 lg:to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/95 to-white z-10 lg:hidden" />
      </div>

      {/* MAIN CONTAINER */}
      <div className="relative z-20 max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10 pt-6 md:pt-10 pb-0">
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch gap-6 lg:gap-8">
          {/* RIGHT COLUMN: ATTORNEY PORTRAIT */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 flex flex-col items-center justify-end relative min-h-[380px] sm:min-h-[460px] md:min-h-[520px] lg:min-h-[580px]">
            <div className="relative w-full h-[380px] sm:h-[460px] md:h-[520px] lg:h-[580px] flex items-end justify-center lg:justify-start lg:pl-2 xl:pl-6">
              <Image
                src={personImagePath}
                alt="Drew McCulloch former Hillsborough County Assistant State Attorney and Tampa theft defense lawyer"
                title="Tampa Theft Defense Attorney Drew McCulloch Law PA"
                data-description="Former Assistant State Attorney Drew McCulloch represents clients facing petit theft, grand theft, and retail theft charges in Tampa Bay courts."
                fill
                priority
                className="object-contain object-bottom drop-shadow-2xl hover:scale-[1.01] transition-transform duration-300 lg:max-w-[82%] xl:max-w-[80%]"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
              />
            </div>
          </div>

          {/* LEFT COLUMN: H1 + DOC INTRO */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1 flex flex-col justify-center space-y-5 pb-10 lg:pb-14">
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              {h1Title}
            </h1>

            <div className="w-20 h-[3px] bg-primary rounded-full" />

            <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-2xl">
              {paragraph}
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href={phoneCallHref}
                className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-[#0B1B2D] text-white font-bold text-base hover:bg-[#06121E] transition-all shadow-lg border border-slate-800"
              >
                <IoIosCall className="w-5 h-5 text-primary shrink-0" />
                <span>{phoneNumber}</span>
              </a>

              <Link
                href={consultationHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-primary text-slate-950 font-bold text-base hover:bg-[#d4a843] transition-all shadow-lg"
              >
                <FaCalendarAlt className="w-4 h-4 shrink-0" />
                <span>{consultationText}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
