"use client";

import React from "react";
import { FaGavel, FaDollarSign, FaExclamationTriangle } from "react-icons/fa";

const classificationRows = [
  {
    allegedDamage: "Damage of $200 or less",
    classification: "Second-degree misdemeanor",
  },
  {
    allegedDamage: "Damage greater than $200 but less than $1,000",
    classification: "First-degree misdemeanor",
  },
  {
    allegedDamage: "Damage of $1,000 or more",
    classification: "Third-degree felony",
  },
  {
    allegedDamage:
      "Certain interruptions or impairments of business operations or public services requiring at least $1,000 in restoration labor and supplies",
    classification: "Third-degree felony",
  },
  {
    allegedDamage:
      "A new qualifying offense after one or more previous convictions under the statute",
    classification: "Third-degree felony",
  },
];

const incarcerationTerms = [
  {
    label: "Second-degree misdemeanor:",
    detail: "Up to 60 days in jail.",
  },
  {
    label: "First-degree misdemeanor:",
    detail: "Up to one year in jail.",
  },
  {
    label: "Third-degree felony:",
    detail: "Up to five years in prison.",
  },
  {
    label: "Second-degree felony:",
    detail: "Up to 15 years in prison.",
  },
];

const fineLimits = [
  "Up to $500 for a second-degree misdemeanor.",
  "Up to $1,000 for a first-degree misdemeanor.",
  "Up to $5,000 for a third-degree felony.",
  "Up to $10,000 for a second-degree felony.",
];

const otherConsequences = [
  "A court is generally required by statute to order restitution for the financial damage caused by the offense unless clear and compelling reasons exist not to. The amount of restitution depends on the proven loss and applicable legal requirements.",
  "Graffiti-related convictions carry mandatory minimum statutory fines ($250 for a first conviction, $500 for a second and $1,000 for a third or subsequent conviction), mandatory community service requirements (at least 40 hours or at least 100 hours of graffiti removal if possible) and up to a one-year driver's license suspension or withholding for minors.",
  "A criminal mischief conviction can also affect employment opportunities, professional plans, education and future background checks.",
];

export default function CMPenaltiesSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        {/* HEADER */}
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight mb-3">
            What Penalties Does a Criminal Mischief Conviction Carry in Tampa?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            The penalties for criminal mischief in Florida depend on the amount
            of damage and the circumstances of the alleged offense. Under
            Florida Statute § 806.13, the standard classifications are:
          </p>
        </div>

        {/* STATUTE TABLE */}
        <div className="max-w-5xl mx-auto overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <thead>
              <tr className="bg-[#081524] text-white">
                <th className="py-4 px-6 text-sm sm:text-base font-bold uppercase tracking-wider w-2/3">
                  Alleged damage or circumstance
                </th>
                <th className="py-4 px-6 text-sm sm:text-base font-bold uppercase tracking-wider text-primary w-1/3">
                  Offense classification
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {classificationRows.map((row, idx) => (
                <tr
                  key={row.allegedDamage}
                  className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}
                >
                  <td className="py-4 px-6 text-sm sm:text-base text-slate-800 align-top">
                    {row.allegedDamage}
                  </td>
                  <td className="py-4 px-6 text-sm sm:text-base font-bold text-slate-900 align-top">
                    {row.classification}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="max-w-5xl mx-auto text-slate-700 text-sm sm:text-base leading-relaxed mb-12">
          Certain circumstances carry separate classifications. For example,
          qualifying damage greater than $200 to a place of worship, religious
          article, memorial or historic property can be charged as a
          third-degree felony and willfully destroying or pulling down a
          memorial or historic property is a second-degree felony regardless of
          the damage amount. A person who unlawfully occupies or trespasses upon
          residential or commercial property and intentionally causes at least
          $1,000 in damage may face a second-degree felony.
        </p>

        {/* 3 H3 PENALTY CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Possible Jail or Prison Time */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg flex flex-col space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516]">
              <FaGavel className="w-5 h-5" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#8A6516] transition-colors">
              Possible Jail or Prison Time
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Florida&apos;s general sentencing statutes provide the following
              maximum incarceration terms:
            </p>
            <ul className="space-y-2 text-slate-700 text-sm sm:text-base">
              {incarcerationTerms.map((term) => (
                <li key={term.label} className="leading-relaxed">
                  <strong className="font-bold text-slate-900">
                    {term.label}
                  </strong>{" "}
                  {term.detail}
                </li>
              ))}
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed pt-2 border-t border-slate-100">
              These are maximum statutory terms, not automatic sentences. The
              actual outcome depends on the charge, the evidence, the
              defendant&apos;s criminal history, applicable sentencing rules and
              the court&apos;s decision.
            </p>
          </div>

          {/* Fines and Restitution */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg flex flex-col space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516]">
              <FaDollarSign className="w-5 h-5" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#8A6516] transition-colors">
              Fines and Restitution
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Florida&apos;s general fine limits include:
            </p>
            <ul className="space-y-2.5 text-slate-700 text-sm sm:text-base list-disc pl-5">
              {fineLimits.map((limit) => (
                <li key={limit} className="leading-relaxed">
                  {limit}
                </li>
              ))}
            </ul>
          </div>

          {/* Other Consequences */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg flex flex-col space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516]">
              <FaExclamationTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#8A6516] transition-colors">
              Other Consequences
            </h3>
            <ul className="space-y-3 text-slate-700 text-sm sm:text-base list-disc pl-5">
              {otherConsequences.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
