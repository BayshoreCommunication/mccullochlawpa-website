"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { IoIosCall } from "react-icons/io";
import { FaCalendarAlt } from "react-icons/fa";

export interface BGHeroProps {
  bgImagePath?: string;
  personImagePath?: string;
  h1Title?: string;
  paragraph?: string;
  phoneNumber?: string;
  phoneCallHref?: string;
  consultationHref?: string;
  consultationText?: string;
}

export default function BGHero({
  bgImagePath = "/images/seo-services/burglary-lawyer-tampa/tampa-burglary-defense-attorney-felony-charges-hero.webp",
  personImagePath = "/images/hero/Attorney.png",
  h1Title = "Tampa Burglary Lawyer: Protecting Your Rights Against Serious Criminal Charges",
  paragraph = "If you are under investigation or have been arrested for burglary in Tampa, you need to know what the State must prove and what options you may have. A mistake about whether you had permission to enter, a dispute over who owns the property, mistaken identity, or a lack of evidence about criminal intent can affect your case. Our burglary lawyer tampa defends people facing burglary and other criminal charges throughout the Greater Tampa Bay Area.",
  phoneNumber = "(813) 444-2817",
  phoneCallHref = "tel:8134442817",
  consultationHref = "/contact",
  consultationText = "Free Initial Consultation",
}: BGHeroProps) {
  return (
    <section className="relative w-full bg-slate-900 overflow-hidden text-slate-800">
      <div className="absolute inset-0 z-0">
        <Image
          src={bgImagePath}
          alt="Tampa burglary defense attorney protecting client rights against serious felony unlawful entry charges"
          title="Tampa Burglary Defense Attorney Felony Charges Hero"
          data-description="McCulloch Law, P.A. defends clients accused of first-degree, second-degree, third-degree, and attempted burglary charges across Tampa and Hillsborough County."
          fill
          priority
          className="object-cover object-center opacity-40 lg:opacity-100"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/95 lg:to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/95 to-white z-10 lg:hidden" />
      </div>

      <div className="relative z-20 max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10 pt-6 md:pt-10 pb-0">
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch gap-6 lg:gap-8">
          <div className="w-full lg:w-1/2 order-1 lg:order-2 flex flex-col items-center justify-end relative min-h-[380px] sm:min-h-[460px] md:min-h-[520px] lg:min-h-[580px]">
            <div className="relative w-full h-[380px] sm:h-[460px] md:h-[520px] lg:h-[580px] flex items-end justify-center lg:justify-start lg:pl-2 xl:pl-6">
              <Image
                src={personImagePath}
                alt="Drew McCulloch former Hillsborough County Assistant State Attorney and Tampa burglary defense lawyer"
                title="Tampa Burglary Defense Lawyer Drew McCulloch Law PA"
                data-description="Former Tampa prosecutor Drew McCulloch defends clients facing felony burglary of a dwelling, structure, or conveyance across Greater Tampa Bay."
                fill
                priority
                className="object-contain object-bottom drop-shadow-2xl hover:scale-[1.01] transition-transform duration-300 lg:max-w-[82%] xl:max-w-[80%]"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
              />
            </div>
          </div>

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
