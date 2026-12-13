"use client";

import React from "react";
import {
  FaShieldAlt,
  FaKey,
  FaUserSecret,
  FaCalculator,
  FaSearch,
  FaBalanceScale,
  FaUserCheck,
} from "react-icons/fa";

const defenseItems = [
  {
    id: "lack-of-intent",
    title: "Lack of Intent to Steal",
    icon: <FaShieldAlt className="w-5 h-5" />,
    paragraphs: [
      "Florida theft law requires specific intent. An accidental failure to pay, a genuine belief that an item was purchased, or an honest misunderstanding about permission may raise questions about whether the required intent existed.",
      "The surrounding circumstances and available evidence determine whether this argument applies.",
    ],
  },
  {
    id: "claim-of-right",
    title: "Claim of Right or Disputed Ownership",
    icon: <FaKey className="w-5 h-5" />,
    paragraphs: [
      "A genuine dispute over who owns property or whether someone had permission to use it may affect the prosecution's ability to prove theft.",
      "For example, a disagreement involving shared property, borrowed equipment, or a family-owned vehicle may require a closer examination of ownership documents and communications.",
    ],
  },
  {
    id: "mistaken-identity",
    title: "Mistaken Identity",
    icon: <FaUserSecret className="w-5 h-5" />,
    paragraphs: [
      "Retail surveillance footage, witness descriptions, and identification procedures can contain errors. If the prosecution identifies the wrong person, the defense may challenge the reliability of that identification.",
    ],
  },
  {
    id: "incorrect-property-valuation",
    title: "Incorrect Property Valuation",
    icon: <FaCalculator className="w-5 h-5" />,
    paragraphs: [
      "While challenging property value rarely dismisses a theft charge completely, it can lower the offense level (such as dropping a felony grand theft to a misdemeanor).",
      "Florida generally bases value on fair market value at the time of the offense rather than original retail price (§ 812.012(10)). Though this does not reduce charges for items that are felonies regardless of price, like firearms or vehicles.",
      "We can examine purchase records, invoices, appraisals, and depreciation information to challenge inflated estimates since original purchase price alone cannot prove fair market value. And properly raise those objections at trial so the issue is preserved for appeal.",
    ],
  },
  {
    id: "insufficient-evidence",
    title: "Insufficient Evidence",
    icon: <FaSearch className="w-5 h-5" />,
    paragraphs: [
      "The prosecution must establish the required elements of theft beyond a reasonable doubt. Missing surveillance footage, inconsistent witness statements, incomplete transaction records, or unreliable identification may create weaknesses in its case.",
    ],
  },
  {
    id: "unlawful-search-seizure",
    title: "Unlawful Search or Seizure",
    icon: <FaBalanceScale className="w-5 h-5" />,
    paragraphs: [
      "If law enforcement obtained evidence through an unlawful search or seizure, the defense may challenge whether that evidence can be used in court.",
      "The legality of the search depends on the circumstances, applicable exceptions, and constitutional requirements.",
    ],
  },
  {
    id: "lack-of-participation",
    title: "Lack of Participation or Knowledge",
    icon: <FaUserCheck className="w-5 h-5" />,
    paragraphs: [
      "A person may be accused because of their presence at a store, workplace, vehicle, or transaction involving allegedly stolen property. Presence alone does not establish criminal participation or the required knowledge and intent.",
      "The defense can examine communications, witness accounts, transaction records, and other evidence to determine what the accused person actually knew or did.",
    ],
  },
];

export default function TLDefensesSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight">
            What Defenses Are Available Against Theft Charges?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            A theft defense depends on the prosecution&apos;s evidence, the
            alleged intent, property ownership, identification, and the
            circumstances of the investigation.
          </p>
          <p className="text-slate-700 font-medium text-sm sm:text-base max-w-3xl">
            A person accused of theft is presumed innocent unless the
            prosecution proves every required element beyond a reasonable doubt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {defenseItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 hover:border-primary/60 transition-all duration-300 shadow-md group flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516] mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#8A6516] transition-colors mb-3">
                {item.title}
              </h3>
              <div className="space-y-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
                {item.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
