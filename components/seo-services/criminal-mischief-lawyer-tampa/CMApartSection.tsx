"use client";

import React from "react";
import { FaBalanceScale } from "react-icons/fa";

const advantageRows = [
  {
    keyAdvantage: "Former Tampa Prosecutor",
    meaning: (
      <>
        Served as an{" "}
        <strong className="font-bold text-slate-900">
          Assistant State Attorney in Hillsborough County (2010–2014)
        </strong>
        , providing insight into how local prosecutors build and negotiate
        cases.
      </>
    ),
  },
  {
    keyAdvantage: "Proven Trial Record",
    meaning: (
      <>
        Selected <strong className="font-bold text-slate-900">75+ juries</strong>
        , tried{" "}
        <strong className="font-bold text-slate-900">
          100+ cases to verdict
        </strong>{" "}
        and handled{" "}
        <strong className="font-bold text-slate-900">
          thousands of criminal matters
        </strong>{" "}
        across Florida since 2010.
      </>
    ),
  },
  {
    keyAdvantage: "Deep Tampa Roots",
    meaning:
      "Born and raised in Tampa (Tampa Prep alumnus) with active leadership in the Hillsborough County Bar Association's Young Lawyers Division (2016–2020).",
  },
  {
    keyAdvantage: "Education & Bar Admissions",
    meaning: (
      <>
        J.D. from the{" "}
        <strong className="font-bold text-slate-900">
          University of Florida Levin College of Law
        </strong>{" "}
        (2010); admitted to practice in all Florida state courts and the U.S.
        District Court for the Middle District of Florida.
      </>
    ),
  },
  {
    keyAdvantage: "24/7 Direct Access",
    meaning: (
      <>
        Free initial consultations and live call answering around the clock at{" "}
        <strong className="font-bold text-slate-900">(813) 444-2817.</strong>
      </>
    ),
  },
];

export default function CMApartSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight mb-3">
            What Sets McCulloch Law Apart From Other Firms?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            Choosing the right criminal defense lawyer comes down to courtroom
            experience, local insight and accessibility when you need answers
            fast.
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
                  Key Advantage
                </th>
                <th className="py-4 px-6 text-sm sm:text-base font-bold uppercase tracking-wider text-primary w-2/3">
                  What It Means for Your Case
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {advantageRows.map((row, idx) => (
                <tr
                  key={row.keyAdvantage}
                  className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/40"}
                >
                  <td className="py-4 px-6 text-sm sm:text-base font-bold text-slate-900 align-top">
                    {row.keyAdvantage}
                  </td>
                  <td className="py-4 px-6 text-sm sm:text-base text-slate-700 align-top leading-relaxed">
                    {row.meaning}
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
