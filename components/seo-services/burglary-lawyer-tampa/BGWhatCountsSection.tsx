"use client";

import React from "react";
import Link from "next/link";
import { FaBalanceScale } from "react-icons/fa";

const burglaryTypeRows = [
  {
    type: "Burglary of a Dwelling",
    meaning:
      "Going into or staying in a home, apartment, or any roofed building or vehicle built for people to sleep in at night. This applies whether or not anyone lives there right now. It also includes enclosed areas around these places, like an attached porch or a fenced yard. You must do this without permission, and with a plan to commit a crime inside.",
  },
  {
    type: "Burglary of a Structure",
    meaning:
      "Going into, or staying unlawfully in, a building that is not used as a home. This includes a store, an office, a warehouse, or other business property. The person must have the required criminal intent.",
  },
  {
    type: "Burglary of a Conveyance",
    meaning:
      "Going into a vehicle, or staying in a vehicle without permission, with the plan to commit a crime inside. A vehicle is a car, ship, vessel, railroad vehicle or car, trailer, aircraft, or sleeping car, boat.",
  },
  {
    type: "Burglary Involving Remaining Without Permission",
    meaning:
      "Staying inside a place after permission to be there has been taken back. The person does this on purpose, meaning to commit a crime inside. Staying hidden there with a plan to commit a crime. Or staying there to commit, or try to commit, a forcible felony (a serious crime that uses force or threats).",
  },
];

export default function BGWhatCountsSection() {
  return (
    <section className="w-full bg-slate-900 py-12 md:py-20 text-white relative overflow-hidden">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight tracking-tight mb-4">
            What Counts as Burglary Under Florida Law?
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
              Florida law defines burglary as entering or staying in a dwelling,
              structure, or conveyance. The person must intend to commit a crime
              inside. There are some exceptions, such as when a property is open
              to the public or when a person has valid permission to enter or
              stay, though these are treated as defenses that must be raised
              before the State is required to disprove them, and they do not
              cover restricted areas or permission obtained by trick or fraud.
            </p>
            <p>
              A burglary charge does not always mean a window was broken or a
              door was forced open. It also does not always mean something was
              taken. A person can be charged with burglary even if the entry
              caused no physical damage.
            </p>
            <p>
              Florida law also treats the following as burglary. A person may
              first have permission to enter. Later, the person may stay in
              secret with the intent to commit a crime inside. Or the person may
              stay after permission has been taken back, and the required intent
              is present. Or the person may stay to commit or try to commit a
              forcible felony. (A forcible felony is a serious crime that
              involves force or a threat of force, such as{" "}
              <Link
                href="/robbery-defense-attorney-tampa"
                className="font-semibold text-primary underline hover:text-[#d4a843] transition-colors"
              >
                robbery
              </Link>
              .)
            </p>
            <p className="font-semibold text-white">
              Here is how Florida law treats the main types of property and
              unlawful remaining:
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto overflow-x-auto rounded-2xl border border-slate-700 shadow-2xl">
          <table className="w-full min-w-[600px] text-left border-collapse bg-[#0c1a29]">
            <thead>
              <tr className="bg-[#081524] text-white border-b border-slate-700">
                <th className="py-4 px-6 text-sm sm:text-base font-bold uppercase tracking-wider w-1/3">
                  Type of Burglary
                </th>
                <th className="py-4 px-6 text-sm sm:text-base font-bold uppercase tracking-wider text-primary w-2/3">
                  What It Means
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm sm:text-base text-slate-200">
              {burglaryTypeRows.map((row) => (
                <tr key={row.type} className="hover:bg-slate-800/40">
                  <td className="py-4 px-6 font-bold text-white align-top">
                    {row.type}
                  </td>
                  <td className="py-4 px-6 leading-relaxed align-top">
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
