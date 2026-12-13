"use client";

import React from "react";
import { IoIosCall } from "react-icons/io";

export default function TLFreeCaseReviewSection() {
  return (
    <section className="w-full bg-[#081524] py-12 md:py-20 text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10 text-center space-y-5">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight tracking-tight">
          Accused of Theft in Tampa? Contact McCulloch Law Today
        </h2>

        <div className="w-20 h-[3px] bg-primary rounded-full mx-auto" />

        <div className="space-y-4 text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-4xl mx-auto">
          <p>
            A theft accusation can have consequences that extend beyond the
            immediate criminal case. The charge may affect your criminal record,
            employment opportunities, professional licensing, and future plans.
          </p>
          <p>
            You should understand what the prosecution must prove and what
            evidence may support your defense before making important decisions
            about your case.
          </p>
          <p>
            McCulloch Law, P.A. represents people facing theft charges
            throughout Tampa and the Greater Tampa Bay Area. Drew
            McCulloch&apos;s background as a former Assistant State Attorney
            provides experience with criminal investigations, prosecution, and
            jury trials.
          </p>
          <p className="text-lg sm:text-xl text-white pt-1">
            Call{" "}
            <a
              href="tel:8134442817"
              className="font-bold text-primary hover:underline"
            >
              (813) 444-2817
            </a>{" "}
            today to request a free, confidential consultation. Our office is
            available 24/7.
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
