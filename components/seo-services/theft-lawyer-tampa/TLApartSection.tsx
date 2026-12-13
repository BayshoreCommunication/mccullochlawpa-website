"use client";

import React from "react";
import Link from "next/link";
import { FaBalanceScale } from "react-icons/fa";

const factorRows = [
  {
    factor: "Former prosecutor",
    detail:
      "Drew McCulloch previously served as an Assistant State Attorney in Tampa.",
  },
  {
    factor: "Documented jury trial experience",
    detail:
      "Selected more than 75 juries and tried over 100 cases to verdict during his prosecutorial tenure.",
  },
  {
    factor: "Established Tampa practice",
    detail: "Opened McCulloch Law, P.A. in Tampa in 2014.",
  },
  {
    factor: "Legal experience",
    detail: "More than 15 years of legal experience.",
  },
  {
    factor: "Local roots",
    detail:
      "Drew was born and raised in Tampa and attended Tampa Preparatory High School.",
  },
  {
    factor: "Professional education",
    detail:
      "Graduate of New College of Florida and the University of Florida Levin College of Law.",
  },
  {
    factor: "Access to legal guidance",
    detail: "Free initial consultations and 24/7 availability.",
  },
];

export default function TLApartSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight mb-3">
            What Sets McCulloch Law Apart From Other Firms?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            Choosing a{" "}
            <Link
              href="/criminal-defense-lawyer-tampa-fl"
              className="font-semibold text-[#8A6516] underline hover:text-[#6D4E0D] transition-colors"
            >
              criminal defense attorney
            </Link>{" "}
            involves more than comparing law firm websites. You should
            understand the attorney&apos;s background, courtroom experience,
            communication approach, and willingness to examine the evidence in
            your case.
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-12 sm:w-16 h-[2px] bg-primary/50 rounded-full" />
            <div className="w-8 h-8 rounded-full border border-primary/60 bg-primary/10 flex items-center justify-center text-[#8A6516] shadow-sm">
              <FaBalanceScale className="w-4 h-4" />
            </div>
            <div className="w-12 sm:w-16 h-[2px] bg-primary/40 rounded-full" />
          </div>
        </div>

        <div className="max-w-5xl mx-auto overflow-x-auto">
          <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <thead>
              <tr className="bg-[#081524] text-white">
                <th className="py-4 px-6 text-sm sm:text-base font-bold uppercase tracking-wider w-1/3">
                  Factor
                </th>
                <th className="py-4 px-6 text-sm sm:text-base font-bold uppercase tracking-wider text-primary w-2/3">
                  McCulloch Law, P.A.
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {factorRows.map((row, idx) => (
                <tr
                  key={row.factor}
                  className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/40"}
                >
                  <td className="py-4 px-6 text-sm sm:text-base font-bold text-slate-900 align-top">
                    {row.factor}
                  </td>
                  <td className="py-4 px-6 text-sm sm:text-base text-slate-700 align-top leading-relaxed">
                    {row.detail}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
