"use client";

import React from "react";
import {
  FaShieldAlt,
  FaKey,
  FaUserSecret,
  FaMapMarkerAlt,
  FaSearch,
  FaBalanceScale,
  FaExclamationCircle,
} from "react-icons/fa";

const defenseItems = [
  {
    id: "lack-of-criminal-intent",
    title: "Lack of Criminal Intent",
    icon: <FaShieldAlt className="w-5 h-5" />,
    description:
      "The State must generally prove that you meant to commit a crime inside the property when you entered or stayed there without permission. Being inside a building or vehicle does not automatically prove intent. However, entering secretly and without permission can let prosecutors argue that a person had criminal intent under Florida law. For example, someone who enters a property because they believe they have permission may have a different legal situation from someone who enters planning to commit a crime.",
  },
  {
    id: "permission-or-consent",
    title: "Permission or Consent to Enter",
    icon: <FaKey className="w-5 h-5" />,
    description:
      "Permission from the owner, tenant, or another authorized person may be important to a burglary defense. This issue often comes up when people share a home, run a business together, or know each other personally. Messages, visitor records, witness statements, and access records may help show whether permission existed.",
  },
  {
    id: "mistaken-identity",
    title: "Mistaken Identity",
    icon: <FaUserSecret className="w-5 h-5" />,
    description:
      "The prosecution may use surveillance footage, eyewitness accounts, or other identification evidence. Poor lighting, unclear camera footage, and limited viewing conditions can raise doubts. These doubts can make people ask whether the accused was identified correctly.",
  },
  {
    id: "alibi-defense",
    title: "Alibi Defense",
    icon: <FaMapMarkerAlt className="w-5 h-5" />,
    description:
      "An alibi may show that you were somewhere else when the alleged burglary happened. Phone records, GPS data, receipts, work schedules, and witness accounts may support this defense.",
  },
  {
    id: "insufficient-evidence",
    title: "Insufficient or Unreliable Evidence",
    icon: <FaSearch className="w-5 h-5" />,
    description:
      "The State may have trouble proving its case if the evidence is incomplete, inconsistent, or unreliable. For example, fingerprints or DNA at a property do not automatically show when or why a person was there. The surrounding circumstances matter.",
  },
  {
    id: "unlawful-search-seizure",
    title: "Unlawful Search or Seizure",
    icon: <FaBalanceScale className="w-5 h-5" />,
    description:
      "If police got evidence through an illegal search, your lawyer may look at whether the evidence can be challenged under the Fourth Amendment. The Fourth Amendment is the part of the U.S. Constitution that protects people from unreasonable searches. Whether a search was legal depends on the facts. It matters whether officers had a warrant, valid consent, or another recognized legal basis.",
  },
  {
    id: "false-accusation",
    title: "False Accusation or Disputed Circumstances",
    icon: <FaExclamationCircle className="w-5 h-5" />,
    description:
      "A burglary accusation may come from a personal disagreement. It may come from a property dispute or a work conflict. It may also come from a misunderstanding about who had permission to enter a place. We check whether the accusation matches the evidence that is available.",
  },
];

export default function BGDefensesSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight">
            What Defenses Can You Use Against Burglary Charges in Florida?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            A burglary defense depends on what the State can prove. It also
            depends on whether the evidence supports the accusation. Florida law
            requires the prosecution to prove the required elements beyond a
            reasonable doubt. The required elements are the parts of the crime
            that must be shown.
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
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
