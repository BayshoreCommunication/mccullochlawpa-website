"use client";

import React from "react";
import { FaGavel, FaExclamationTriangle } from "react-icons/fa";

const penaltyRows = [
  {
    charge: "First-degree burglary",
    classification: "First-degree felony, punishable by a term not exceeding life",
    maxPrison: "Up to life",
  },
  {
    charge: "Second-degree burglary",
    classification: "Second-degree felony",
    maxPrison: "Up to 15 years",
  },
  {
    charge: "Third-degree burglary",
    classification: "Third-degree felony",
    maxPrison: "Up to 5 years",
  },
];

const otherConsequences = [
  {
    label: "Fines:",
    detail:
      "Florida law allows fines for felony convictions. You may have to pay these in addition to other penalties.",
  },
  {
    label: "Probation:",
    detail:
      "The court may put you on probation when the law allows it and when it fits the case.",
  },
  {
    label: "Restitution:",
    detail:
      "The court may order you to pay for certain financial losses that the offense caused.",
  },
  {
    label: "A permanent criminal record:",
    detail:
      "A felony conviction can affect your ability to get a job, find housing, get a professional license, and take part in other opportunities.",
  },
  {
    label: "Loss of certain rights:",
    detail:
      "A felony conviction can affect your right to own a firearm and other legal rights under the law that applies.",
  },
];

const aggravatingFactors = [
  'Carrying a gun or another dangerous weapon can lead to mandatory prison time. This is true even for a first-time offender under Florida\'s "10-20-Life" firearm law.',
  "Hitting or hurting someone during the burglary that is alleged.",
  "Going into a home or building where someone is living or staying.",
  "Causing a lot of damage to property.",
  "Having earlier felony convictions.",
  "Committing the burglary with a partner in crime, targeting a protected building (such as an emergency vehicle or a place of worship), or doing so during a declared state of emergency.",
];

export default function BGPenaltiesSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight">
            What Penalties Does a Burglary Conviction Carry in Tampa?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            A burglary conviction in Florida can lead to prison time, probation,
            fines, and a permanent felony record. The exact penalty depends on
            the degree of burglary, the facts of the case, and the
            defendant&apos;s criminal history. A felony is a serious crime.
          </p>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-3xl">
            Florida law sets the following maximum prison terms for the three
            main burglary classifications:
          </p>
        </div>

        <div className="max-w-5xl mx-auto overflow-x-auto mb-12">
          <table className="w-full min-w-[600px] text-left border-collapse bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <thead>
              <tr className="bg-[#081524] text-white">
                <th className="py-4 px-5 text-xs sm:text-sm font-bold uppercase tracking-wider">
                  Burglary charge
                </th>
                <th className="py-4 px-5 text-xs sm:text-sm font-bold uppercase tracking-wider">
                  Felony classification
                </th>
                <th className="py-4 px-5 text-xs sm:text-sm font-bold uppercase tracking-wider text-primary">
                  Maximum prison term
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm sm:text-base">
              {penaltyRows.map((row, idx) => (
                <tr
                  key={row.charge}
                  className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}
                >
                  <td className="py-4 px-5 font-bold text-slate-900">
                    {row.charge}
                  </td>
                  <td className="py-4 px-5 text-slate-700">
                    {row.classification}
                  </td>
                  <td className="py-4 px-5 font-bold text-[#8A6516]">
                    {row.maxPrison}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516]">
              <FaGavel className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Other Possible Consequences
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              A burglary conviction may also result in:
            </p>
            <ul className="space-y-3 text-slate-700 text-sm sm:text-base">
              {otherConsequences.map((item) => (
                <li key={item.label} className="leading-relaxed">
                  <strong className="font-bold text-slate-900">
                    {item.label}
                  </strong>{" "}
                  {item.detail}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516]">
              <FaExclamationTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              What Can Increase the Penalty?
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Several things can make a burglary charge more serious:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-700 text-sm sm:text-base">
              {aggravatingFactors.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
            <div className="space-y-2.5 pt-2 border-t border-slate-100 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                For example, Florida&apos;s Prison Releasee Reoffender law can
                require mandatory prison time for some burglary crimes. This
                happens when the legal conditions are met.
              </p>
              <p>
                A charge about an empty business building may have different
                penalties than a charge about an occupied home and a weapon. We
                look at the exact charge and the facts before we talk about
                possible sentences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
