"use client";

import React from "react";
import { FaDollarSign, FaHistory } from "react-icons/fa";

const penaltyRows = [
  {
    classification: "Petit theft, second degree",
    value: "Below $100",
    level: "Second-degree misdemeanor",
    maxIncarceration: "60 days",
  },
  {
    classification: "Petit theft, first degree",
    value: "$100 to below $750",
    level: "First-degree misdemeanor",
    maxIncarceration: "1 year",
  },
  {
    classification: "Grand theft, third degree",
    value: "$750 to below $20,000",
    level: "Third-degree felony",
    maxIncarceration: "5 years",
  },
  {
    classification: "Grand theft, second degree",
    value: "$20,000 to below $100,000",
    level: "Second-degree felony",
    maxIncarceration: "15 years",
  },
  {
    classification: "Grand theft, first degree",
    value: "$100,000 or more",
    level: "First-degree felony",
    maxIncarceration: "30 years",
  },
];

const additionalConsequences = [
  "Criminal fines.",
  "Restitution to the property owner or merchant.",
  "Court costs and other financial obligations.",
  "Probation and court-ordered conditions.",
  "A permanent criminal record.",
  "Employment and professional licensing difficulties.",
  "Problems with certain housing or educational applications.",
];

export default function TLPenaltiesSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight">
            What Penalties Can a Theft Conviction Carry in Tampa?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            The penalties for theft in Florida depend on the degree of the
            offense, the property&apos;s value, the type of property, prior
            convictions, and other circumstances.
          </p>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-3xl">
            The following table summarizes the ordinary value-based
            classifications under Florida Statute § 812.014.
          </p>
        </div>

        {/* PENALTY TABLE */}
        <div className="max-w-5xl mx-auto overflow-x-auto mb-8">
          <table className="w-full min-w-[640px] text-left border-collapse bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <thead>
              <tr className="bg-[#081524] text-white">
                <th className="py-4 px-5 text-xs sm:text-sm font-bold uppercase tracking-wider">
                  Theft classification
                </th>
                <th className="py-4 px-5 text-xs sm:text-sm font-bold uppercase tracking-wider text-primary">
                  General property value
                </th>
                <th className="py-4 px-5 text-xs sm:text-sm font-bold uppercase tracking-wider">
                  Offense level
                </th>
                <th className="py-4 px-5 text-xs sm:text-sm font-bold uppercase tracking-wider text-primary">
                  Maximum ordinary incarceration
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm sm:text-base">
              {penaltyRows.map((row, idx) => (
                <tr
                  key={row.classification}
                  className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}
                >
                  <td className="py-4 px-5 font-bold text-slate-900">
                    {row.classification}
                  </td>
                  <td className="py-4 px-5 text-slate-700">{row.value}</td>
                  <td className="py-4 px-5 text-slate-700">{row.level}</td>
                  <td className="py-4 px-5 font-bold text-[#8A6516]">
                    {row.maxIncarceration}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="max-w-5xl mx-auto text-slate-700 text-sm sm:text-base leading-relaxed mb-12 text-center">
          These are statutory maximum incarceration terms, not automatic
          sentences. The actual classification and possible punishment may
          change based on special property categories, prior convictions,
          statutory exceptions, and other facts.
        </p>

        {/* 2 H3 CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516]">
              <FaDollarSign className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Additional Financial and Criminal Consequences
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              A theft conviction may involve consequences beyond incarceration.
            </p>
            <p className="text-slate-700 font-semibold text-sm sm:text-base">
              Depending on the offense, a person may face:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-700 text-sm sm:text-base">
              {additionalConsequences.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed pt-2 border-t border-slate-100">
              Florida&apos;s ordinary maximum fines are generally $500 for a
              second-degree misdemeanor, $1,000 for a first-degree misdemeanor,
              $5,000 for a third-degree felony, and $10,000 for a first- or
              second-degree felony. Other statutory provisions may authorize
              different amounts.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516]">
              <FaHistory className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Prior Theft Convictions Affect Penalties
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              A previous theft conviction can change the classification of a
              later theft offense.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              For example, Florida law generally elevates a second-degree
              misdemeanor petit theft to a first-degree misdemeanor after one
              prior theft conviction. Two or more prior theft convictions can
              elevate a subsequent petit theft to a third-degree felony, subject
              to the applicable statutory requirements.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              A theft case involving a prior record therefore requires a review
              of the earlier convictions, the current allegation, and the
              statute under which the prosecution files the charge.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
