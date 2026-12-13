"use client";

import React from "react";
import { IoIosCall } from "react-icons/io";

export default function CMFreeCaseReviewSection() {
  return (
    <section className="w-full bg-[#081524] py-12 md:py-20 text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10 text-center space-y-5">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight tracking-tight">
          Charged With Criminal Mischief in Tampa? Contact McCulloch Law Now
        </h2>

        <div className="w-20 h-[3px] bg-primary rounded-full mx-auto" />

        <div className="space-y-4 text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-4xl mx-auto">
          <p>
            A criminal mischief charge can affect your record, finances and
            future opportunities. The amount of alleged damage, evidence of
            intent and circumstances of the incident may all affect how the case
            proceeds.
          </p>
          <p>
            McCulloch Law, P.A. accepts criminal mischief cases throughout the
            Greater Tampa Bay Area. Drew McCulloch brings experience as a former
            Tampa prosecutor and criminal defense attorney to his work
            representing people accused of crimes.
          </p>
          <p>
            Contact our office for a{" "}
            <strong className="font-bold text-white">
              free initial consultation
            </strong>
            . We can discuss the accusation, explain the possible penalties and
            review the legal options available in your situation.
          </p>
          <p className="text-lg sm:text-xl font-bold text-primary pt-1">
            <a href="tel:8134442817" className="hover:underline">
              Call (813) 444-2817. Our office is available 24/7.
            </a>
          </p>
          <p className="text-slate-200 text-sm sm:text-base">
            You can also email{" "}
            <a
              href="mailto:office@mcfloridalaw.com"
              className="font-bold text-primary underline hover:text-[#d4a843]"
            >
              office@mcfloridalaw.com
            </a>{" "}
            or visit our Tampa office at 238 East Davis Boulevard, Suite 202,
            Tampa, FL 33606.
          </p>
        </div>

        <div className="pt-3 flex justify-center">
          <a
            href="tel:8134442817"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-primary text-slate-950 font-bold text-base hover:bg-[#d4a843] transition-colors shadow-xl"
          >
            <IoIosCall className="w-5 h-5" />
            <span>(813) 444-2817</span>
          </a>
        </div>
      </div>
    </section>
  );
}
