"use client";

import React from "react";
import Link from "next/link";
import { FaBalanceScale } from "react-icons/fa";

const credentialRows = [
  {
    matter: "Understanding how prosecutors build cases",
    detail:
      "Attorney Drew previously served as an Assistant State Attorney in Tampa.",
  },
  {
    matter: "Jury trial experience",
    detail:
      "Selected more than 75 juries and tried more than 100 cases to verdict during his prosecutorial career.",
  },
  {
    matter: "Criminal law experience",
    detail:
      "Attorney Drew handled thousands of criminal matters and hundreds of trials across Florida since 2010.",
  },
  {
    matter: "Understanding local criminal proceedings",
    detail:
      "Drew was born and raised in Tampa and has worked within the local criminal justice system.",
  },
  {
    matter: "Reviewing the evidence",
    detail:
      "We examine police reports, witness accounts, surveillance footage, physical evidence, and the circumstances of the alleged entry.",
  },
  {
    matter: "Initial case review",
    detail: "We offer a free, confidential initial consultation.",
  },
  {
    matter: "Availability",
    detail: "Our office is available 24/7 to receive calls.",
  },
];

export default function BGApartSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight mb-3">
            Key Credentials and Defense Approach at McCulloch Law, P.A.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            Choosing a{" "}
            <Link
              href="/criminal-defense-lawyer-tampa-fl"
              className="font-semibold text-[#8A6516] underline hover:text-[#6D4E0D] transition-colors"
            >
              criminal defense attorney
            </Link>{" "}
            means looking beyond the name of the firm. You need to understand
            the attorney&apos;s background, courtroom experience, and approach
            to criminal cases.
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
                  What matters in a burglary defense case
                </th>
                <th className="py-4 px-6 text-sm sm:text-base font-bold uppercase tracking-wider text-primary w-2/3">
                  McCulloch Law, P.A.
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {credentialRows.map((row, idx) => (
                <tr
                  key={row.matter}
                  className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/40"}
                >
                  <td className="py-4 px-6 text-sm sm:text-base font-bold text-slate-900 align-top">
                    {row.matter}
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
