"use client";

import React from "react";
import Link from "next/link";
import { IoIosCall } from "react-icons/io";

export default function BGFreeCaseReviewSection() {
  return (
    <section className="w-full bg-[#081524] py-12 md:py-20 text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10 text-center space-y-5">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight tracking-tight">
          Charged With Burglary in Tampa? Contact McCulloch Law Now
        </h2>

        <div className="w-20 h-[3px] bg-primary rounded-full mx-auto" />

        <div className="space-y-4 text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-4xl mx-auto">
          <p>
            A burglary accusation can put your freedom and future at risk. Do
            not assume that an arrest means the State has enough evidence to
            convict you. An arrest is not proof of guilt. At McCulloch Law,
            P.A., we review the facts of the alleged entry. We look at the
            evidence police collected. We check whether the prosecution can
            prove each required part of the burglary charge.
          </p>
          <p>
            <Link
              href="/about"
              className="font-semibold text-primary underline hover:text-[#d4a843] transition-colors"
            >
              Attorney Drew McCulloch
            </Link>{" "}
            has worked as a prosecutor in Tampa. He has experience defending
            people in criminal cases. Call us today at{" "}
            <a
              href="tel:8134442817"
              className="font-bold text-primary hover:underline"
            >
              (813) 444-2817
            </a>{" "}
            or fill out our online contact form. We will schedule your free,
            confidential consultation. We can talk about the charge, explain the
            legal process, and review your possible next steps.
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
