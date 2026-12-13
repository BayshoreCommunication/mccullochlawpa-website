"use client";

import React from "react";
import Link from "next/link";
import { FaBalanceScale, FaCheckCircle } from "react-icons/fa";

const essentialPoints = [
  "The accused knowingly obtained, used, or attempted to obtain or use property belonging to another person.",
  "The accused intended to deprive the owner of the property or its benefits, either temporarily or permanently, or appropriate it for unauthorized use.",
];

const comparisonRows = [
  {
    element: "Involves taking or using property",
    theft: "Yes",
    retailTheft: "Yes",
    robbery: "Yes",
    burglary: "Not required",
  },
  {
    element: "Involves retail merchandise",
    theft: "No",
    retailTheft: "Yes",
    robbery: "No",
    burglary: "No",
  },
  {
    element: "Requires intent to deprive someone of property or its benefits",
    theft: "Yes",
    retailTheft: "Yes",
    robbery: "Yes",
    burglary: "Not required (requires intent to commit any offense inside)",
  },
  {
    element: "Involves force, violence, or fear of violence",
    theft: "No",
    retailTheft: "No",
    robbery: "Yes",
    burglary: "Not required",
  },
  {
    element: "Involves entering or remaining in a structure or conveyance",
    theft: "Not required",
    retailTheft: "Not required",
    robbery: "No",
    burglary: "Yes",
  },
  {
    element:
      "Requires intent to commit an offense inside a structure or conveyance",
    theft: "No",
    retailTheft: "No",
    robbery: "No",
    burglary: "Yes",
  },
];

const INLINE_LINK_CLASS =
  "font-semibold text-primary underline hover:text-[#d4a843] transition-colors";

export default function TLWhatCountsSection() {
  return (
    <section className="w-full bg-slate-900 py-12 md:py-20 text-white relative overflow-hidden">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        {/* HEADER */}
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight tracking-tight mb-4">
            What Counts as Theft Under Florida Law?
          </h2>

          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 sm:w-16 h-[2px] bg-primary/50 rounded-full" />
            <div className="w-8 h-8 rounded-full border border-primary/60 bg-primary/10 flex items-center justify-center text-primary shadow-sm">
              <FaBalanceScale className="w-4 h-4" />
            </div>
            <div className="w-12 sm:w-16 h-[2px] bg-primary/40 rounded-full" />
          </div>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed text-left sm:text-center">
            <p>
              Theft occurs when someone knowingly obtains, uses, or tries to
              obtain or use another person&apos;s property with the intent to
              deprive the owner of their rights or use it without permission.
            </p>
            <p>
              Under Florida law, simply trying to take the property counts as
              the completed crime of theft itself. There is no separate, lesser
              charge for &quot;attempted theft.&quot;
            </p>
            <p>
              Florida Statute § 812.014 establishes the elements of theft. The
              prosecution generally must prove two essential points:
            </p>
          </div>
        </div>

        {/* TWO ESSENTIAL POINTS */}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto mb-8">
          {essentialPoints.map((point) => (
            <li
              key={point}
              className="bg-[#0c1a29] rounded-2xl p-6 border border-slate-800 shadow-lg flex items-start gap-3"
            >
              <FaCheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="text-slate-200 text-sm sm:text-base leading-relaxed">
                {point}
              </span>
            </li>
          ))}
        </ul>

        <div className="max-w-4xl mx-auto space-y-4 text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed mb-14">
          <p>
            The intent requirement matters. A disagreement about ownership, an
            accidental failure to pay, or a misunderstanding about permission
            does not automatically establish criminal theft.
          </p>
          <p>
            For example, someone who walks out of a store with an unpaid item
            may face a theft investigation. However, the circumstances matter.
            Investigators may examine whether the person intended to take the
            item without paying, whether a transaction was completed, and what
            the available evidence actually shows.
          </p>
        </div>

        {/* COMPARISON H3 & TABLE */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-center mb-4">
            What Is the Difference Between Theft, Shoplifting, Robbery &amp;
            Burglary?
          </h3>
          <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-4xl mx-auto text-center mb-8">
            A theft allegation does not automatically become{" "}
            <Link
              href="/robbery-defense-attorney-tampa"
              className={INLINE_LINK_CLASS}
            >
              robbery
            </Link>{" "}
            or{" "}
            <Link href="/burglary-lawyer-tampa" className={INLINE_LINK_CLASS}>
              burglary
            </Link>
            . However, if the taking involves force, violence,{" "}
            <Link href="/assault-lawyer-tampa" className={INLINE_LINK_CLASS}>
              assault
            </Link>
            , or putting in fear, the allegation may be elevated to robbery
            under Florida Statute § 812.13. The prosecution must establish the
            separate legal elements of the offense charged.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-slate-700 shadow-2xl">
            <table className="w-full min-w-[720px] text-left border-collapse bg-[#0c1a29]">
              <thead>
                <tr className="bg-[#081524] text-white border-b border-slate-700">
                  <th className="py-4 px-5 text-xs sm:text-sm font-bold uppercase tracking-wider">
                    Legal element
                  </th>
                  <th className="py-4 px-5 text-xs sm:text-sm font-bold uppercase tracking-wider text-primary">
                    Theft (§ 812.014)
                  </th>
                  <th className="py-4 px-5 text-xs sm:text-sm font-bold uppercase tracking-wider text-primary">
                    Retail theft / Shoplifting (§ 812.015)
                  </th>
                  <th className="py-4 px-5 text-xs sm:text-sm font-bold uppercase tracking-wider text-primary">
                    Robbery (§ 812.13)
                  </th>
                  <th className="py-4 px-5 text-xs sm:text-sm font-bold uppercase tracking-wider text-primary">
                    Burglary (§ 810.02)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-sm text-slate-200">
                {comparisonRows.map((row) => (
                  <tr key={row.element} className="hover:bg-slate-800/40">
                    <td className="py-4 px-5 font-semibold text-white align-top">
                      {row.element}
                    </td>
                    <td className="py-4 px-5 align-top">{row.theft}</td>
                    <td className="py-4 px-5 align-top">{row.retailTheft}</td>
                    <td className="py-4 px-5 align-top">{row.robbery}</td>
                    <td className="py-4 px-5 align-top">{row.burglary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
