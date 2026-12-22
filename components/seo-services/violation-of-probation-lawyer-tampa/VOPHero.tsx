"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { IoIosCall } from "react-icons/io";
import { FaCalendarAlt } from "react-icons/fa";

export default function VOPHero() {
  return (
    <section className="relative w-full bg-slate-900 overflow-hidden text-slate-800">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/seo-services/violation-of-probation-lawyer-tampa/tampa-violation-of-probation-defense-attorney-hero.webp"
          alt="Tampa violation of probation defense attorney protecting client rights in Hillsborough County courtroom"
          title="Tampa Violation of Probation Defense Attorney Hero FL"
          data-description="McCulloch Law, P.A. defends clients facing technical probation violations, new-law violations, absconding allegations, and VOP warrants across Tampa and Tampa Bay, FL."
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
                src="/images/optimized/attorney.webp"
                alt="Attorney Drew McCulloch former Tampa Assistant State Attorney defending Florida VOP cases in courtrooms"
                title="Tampa Probation Violation Lawyer Drew McCulloch Law PA"
                data-description="Former Tampa Assistant State Attorney Drew McCulloch brings extensive criminal trial experience to defending violation of probation cases across Greater Tampa Bay."
                fill
                priority
                className="object-contain object-bottom drop-shadow-2xl hover:scale-[1.01] transition-transform duration-300 lg:max-w-[82%] xl:max-w-[80%]"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
              />
            </div>
          </div>

          <div className="w-full lg:w-1/2 order-2 lg:order-1 flex flex-col justify-center space-y-5 pb-10 lg:pb-14">
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              Tampa Violation of Probation Lawyer
            </h1>

            <div className="w-20 h-[3px] bg-primary rounded-full" />

            <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-2xl">
              A probation violation can put your freedom at risk. You may face
              an arrest warrant, a court hearing, additional probation
              conditions, or incarceration if the judge revokes your probation.
              At McCulloch Law, P.A., we review the allegations, examine the
              evidence, and explain your legal options before you make important
              decisions about your case. If you have received a violation notice
              or believe there may be a warrant for your arrest, speak with our
              violation of probation lawyer tampa about your situation.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href="tel:+18134442817"
                className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-[#0B1B2D] text-white font-bold text-base hover:bg-[#06121E] transition-all shadow-lg border border-slate-800"
              >
                <IoIosCall
                  className="w-5 h-5 text-primary shrink-0"
                  aria-hidden="true"
                />
                <span>(813) 444-2817</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-primary text-slate-950 font-bold text-base hover:bg-[#d4a843] transition-all shadow-lg"
              >
                <FaCalendarAlt className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Free Initial Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
