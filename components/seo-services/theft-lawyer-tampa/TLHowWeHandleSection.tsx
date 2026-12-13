"use client";

import React from "react";
import Link from "next/link";
import {
  FaFileAlt,
  FaKey,
  FaCalculator,
  FaVideo,
  FaShieldAlt,
  FaBalanceScale,
  FaGavel,
} from "react-icons/fa";

const steps = [
  {
    id: "reviewing-allegation",
    stepNumber: "01",
    title: "Reviewing the Theft Allegation and Charging Documents",
    icon: <FaFileAlt className="w-4 h-4" />,
    paragraphs: [
      "We begin by examining the arrest report, notice to appear, charging documents, and other available records.",
      "We identify the specific theft statute involved, the degree of the charge, the alleged property, and the facts the prosecution must establish.",
      "If the case is still under investigation, we assess whether early communication with the Hillsborough County State Attorney's Office may be appropriate.",
    ],
  },
  {
    id: "examining-ownership",
    stepNumber: "02",
    title: "Examining Ownership, Permission, and Intent",
    icon: <FaKey className="w-4 h-4" />,
    paragraphs: [
      "We review the circumstances surrounding the property and the alleged taking or use.",
      "This may include purchase records, ownership documents, messages, agreements, and witness accounts. We look for evidence that challenges the claim that you knowingly intended to deprive someone of property.",
    ],
  },
  {
    id: "reviewing-property-value",
    stepNumber: "03",
    title: "Reviewing Property Value and Theft Classification",
    icon: <FaCalculator className="w-4 h-4" />,
    paragraphs: [
      "We examine how investigators or the property owner calculated the alleged value.",
      "For example, a grand theft charge may depend on whether the property actually meets the statutory value threshold. We review invoices, receipts, valuation documents, and other relevant evidence to determine whether the classification is supported.",
    ],
  },
  {
    id: "examining-surveillance",
    stepNumber: "04",
    title: "Examining Surveillance and Other Evidence",
    icon: <FaVideo className="w-4 h-4" />,
    paragraphs: [
      "We review available surveillance recordings, photographs, police reports, transaction records, witness statements, and electronic communications.",
      "In retail theft cases, this may involve examining store security footage, loss-prevention reports, point-of-sale records, and the circumstances of any detention or identification.",
    ],
  },
  {
    id: "identifying-defenses",
    stepNumber: "05",
    title: "Identifying Legal and Evidentiary Defenses",
    icon: <FaShieldAlt className="w-4 h-4" />,
    paragraphs: [
      "We assess whether the evidence supports the required elements of the offense and whether any constitutional or procedural issues may affect the case.",
      "Depending on the circumstances, this may include challenging intent, identification, property valuation, witness credibility, or the legality of a search.",
    ],
  },
  {
    id: "reviewing-resolutions",
    stepNumber: "06",
    title: "Reviewing Possible Case Resolutions",
    icon: <FaBalanceScale className="w-4 h-4" />,
    paragraphs: [
      "We evaluate the available options based on the evidence, the charge, your criminal history, and the applicable law.",
      "Possible resolutions may include dismissal, a reduction in charges, a diversion program when eligible, a negotiated plea, or trial.",
      "We also explain whether a withhold of adjudication or another outcome may affect future eligibility for record sealing or expungement. Eligibility is governed by Florida law and depends on the specific case history and disposition.",
    ],
  },
  {
    id: "preparing-court-trial",
    stepNumber: "07",
    title: "Preparing for Court or Trial",
    icon: <FaGavel className="w-4 h-4" />,
    paragraphs: [
      "If the case proceeds through litigation, we prepare the relevant evidence, witnesses, legal arguments, and motions.",
      "Our goal is to challenge unsupported allegations and present the defense through the appropriate legal process. We explain important developments and discuss the decisions you may need to make.",
    ],
  },
];

export default function TLHowWeHandleSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight">
            How Our Tampa Theft Lawyer Handles Your Case
          </h2>
          <div className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            <Link
              href="/"
              className="font-semibold text-[#8A6516] underline hover:text-[#6D4E0D] transition-colors"
            >
              McCulloch Law
            </Link>{" "}
            reviews the circumstances of a theft accusation, examines the
            prosecution&apos;s evidence, and evaluates the legal options
            available to the accused person.
          </div>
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
              <div className="space-y-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
                {step.paragraphs.map((p) => (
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
