"use client";

import React from "react";
import Link from "next/link";
import {
  FaFileAlt,
  FaCalculator,
  FaBalanceScale,
  FaSearch,
  FaShieldAlt,
  FaHandshake,
  FaClipboardList,
} from "react-icons/fa";

const steps = [
  {
    id: "reviewing-charge-circumstances",
    stepNumber: "01",
    title: "Reviewing the Charge and Circumstances",
    icon: <FaFileAlt className="w-4 h-4" />,
    description:
      "We review the police reports, witness statements, available evidence and circumstances surrounding the incident. When the facts support early intervention, we may contact the Hillsborough County State Attorney’s Office before prosecutors make a formal charging decision. We assess whether the evidence supports the allegations and whether the proposed charge accurately reflects what happened.",
  },
  {
    id: "examining-damage-valuation",
    stepNumber: "02",
    title: "Examining the Damage Valuation",
    icon: <FaCalculator className="w-4 h-4" />,
    description:
      "The alleged damage value can determine whether criminal mischief is charged as a misdemeanor or felony. We examine repair estimates, invoices, photographs and other supporting records to assess how the claimed amount was calculated. We also look for pre-existing damage, ordinary wear and tear or unrelated repairs that may have been included in the estimate. If the valuation does not accurately reflect the damage attributed to the incident, that may affect the charge level and the prosecution’s case.",
  },
  {
    id: "reviewing-possible-resolutions-1",
    stepNumber: "03",
    title: "Reviewing Possible Case Resolutions",
    icon: <FaBalanceScale className="w-4 h-4" />,
    description:
      "We evaluate potential outcomes based on the evidence, the circumstances and your criminal history. Depending on the case, possible resolutions may include dismissal, a negotiated plea or a withhold of adjudication. We also consider the long-term consequences of each option. A dismissal or qualifying withhold of adjudication may preserve eligibility to seal or expunge the record, although eligibility depends on Florida law and the person's full criminal history.",
  },
  {
    id: "evaluating-the-evidence",
    stepNumber: "04",
    title: "Evaluating the Evidence",
    icon: <FaSearch className="w-4 h-4" />,
    description:
      "We assess witness statements, surveillance footage, photographs, communications and other evidence. We look for inconsistencies, missing information and issues that may affect the prosecution's case.",
  },
  {
    id: "identifying-available-defenses",
    stepNumber: "05",
    title: "Identifying Available Legal Defenses",
    icon: <FaShieldAlt className="w-4 h-4" />,
    description:
      "We consider whether the prosecution can establish the required elements and whether the facts support defenses or legal challenges.",
  },
  {
    id: "reviewing-possible-resolutions-2",
    stepNumber: "06",
    title: "Reviewing Possible Case Resolutions",
    icon: <FaHandshake className="w-4 h-4" />,
    description:
      "Depending on the circumstances, available options may include negotiations, appropriate pretrial motions, diversion or intervention programs when eligible or trial.",
  },
  {
    id: "explaining-next-steps",
    stepNumber: "07",
    title: "Explaining the Next Steps",
    icon: <FaClipboardList className="w-4 h-4" />,
    description:
      "We discuss the legal process, important deadlines, potential consequences and decisions that may arise as the case moves forward.",
  },
];

export default function CMHowWeHandleSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight">
            How Our Tampa Criminal Mischief Lawyer Handles Your Case
          </h2>
          <div className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            At{" "}
            <Link
              href="/"
              className="font-semibold text-[#8A6516] underline hover:text-[#6D4E0D] transition-colors"
            >
              McCulloch Law, P.A.
            </Link>
            , we approach criminal defense cases by examining the allegations,
            reviewing the available evidence and identifying the legal issues
            that may affect the outcome.
          </div>
          <p className="text-slate-800 font-semibold text-sm sm:text-base">
            Our approach to a criminal mischief case may involve:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {steps.map((step) => (
            <div
              key={step.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 hover:border-primary/60 transition-all duration-300 shadow-md group flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-[#8A6516] tracking-widest uppercase py-1 px-2.5 rounded-md bg-primary/10 border border-primary/30">
                  {step.stepNumber}
                </span>
                <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516] group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#8A6516] transition-colors leading-snug mb-3">
                {step.title}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
