"use client";

import React from "react";
import Link from "next/link";
import {
  FaShieldAlt,
  FaUserSecret,
  FaSearch,
  FaCalculator,
  FaKey,
  FaExclamationCircle,
} from "react-icons/fa";

const INLINE_LINK_CLASS =
  "font-semibold text-[#8A6516] underline hover:text-[#6D4E0D] transition-colors";

const defenseItems = [
  {
    id: "lack-of-intent",
    title: "Lack of Intent",
    icon: <FaShieldAlt className="w-5 h-5" />,
    description: (
      <>
        Florida&apos;s criminal mischief statute requires willful and malicious
        conduct. An accident or unintentional incident such as ordinary
        carelessness or accidental property damage (often happen due to{" "}
        <Link
          href="/drunk-driving-accident-lawyer-florida"
          className={INLINE_LINK_CLASS}
        >
          drunk driving
        </Link>
        ) may raise questions about whether the prosecution can establish the
        required intent.
      </>
    ),
  },
  {
    id: "mistaken-identity",
    title: "Mistaken Identity",
    icon: <FaUserSecret className="w-5 h-5" />,
    description:
      "The prosecution must establish that the accused was the person who damaged the property. Witness identification, surveillance footage and other evidence may be examined for inconsistencies.",
  },
  {
    id: "insufficient-evidence",
    title: "Insufficient Evidence",
    icon: <FaSearch className="w-5 h-5" />,
    description:
      "The available evidence may not reliably establish who caused the damage, how it happened or whether the conduct meets the legal definition of criminal mischief.",
  },
  {
    id: "disputed-damage-value",
    title: "Disputed Damage Value",
    icon: <FaCalculator className="w-5 h-5" />,
    description:
      "The value of the alleged damage is an essential element that the prosecution must prove beyond a reasonable doubt with admissible evidence to support a first-degree misdemeanor ($200+) or third-degree felony ($1,000+) charge. Reviewing repair estimates, invoices, photographs and property records to exclude hearsay or pre-existing wear and tear can reduce a felony or higher misdemeanor charge to a lesser misdemeanor tier.",
  },
  {
    id: "ownership-or-permission",
    title: "Ownership or Permission",
    icon: <FaKey className="w-5 h-5" />,
    description:
      "The statute concerns damage to property belonging to another person. Evidence about ownership, authorization, consent or the circumstances of the property damage may be relevant to the defense.",
  },
  {
    id: "false-or-inconsistent-accusations",
    title: "False or Inconsistent Accusations",
    icon: <FaExclamationCircle className="w-5 h-5" />,
    description:
      "Disputes, misunderstandings and conflicting accounts can affect the reliability of an accusation. A lawyer can review witness statements and other evidence for inconsistencies.",
  },
];

export default function CMDefensesSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        {/* HEADER */}
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight">
            Possible Defenses Against Criminal Mischief Charges
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            A criminal mischief defense must address the facts and evidence in
            the individual case. The prosecution has to prove the elements of
            the charged offense. A defense lawyer can examine whether the
            evidence supports those allegations.
          </p>
          <p className="text-slate-800 font-semibold text-sm sm:text-base">
            Depending on the circumstances, possible defense issues may include:
          </p>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {defenseItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 hover:border-primary/60 transition-all duration-300 shadow-md group flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516] mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#8A6516] transition-colors mb-2.5">
                {item.title}
              </h3>
              <div className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
