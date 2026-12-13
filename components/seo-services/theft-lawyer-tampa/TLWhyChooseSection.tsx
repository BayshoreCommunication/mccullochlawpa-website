"use client";

import React from "react";
import Image from "next/image";
import {
  FaSearch,
  FaShieldAlt,
  FaFileAlt,
  FaBalanceScale,
  FaComments,
} from "react-icons/fa";

const reasons = [
  {
    id: "examine-evidence",
    title: "Examine the Evidence Behind the Accusation",
    icon: <FaSearch className="w-4 h-4" />,
    description:
      "A theft allegation may rely on surveillance footage, witness statements, transaction records, or a property's reported value. We examine the available evidence to identify inconsistencies, missing information, and weaknesses in the prosecution's case.",
  },
  {
    id: "challenge-intent",
    title: "Challenge the Intent Behind the Allegation",
    icon: <FaShieldAlt className="w-4 h-4" />,
    description:
      "Florida theft charges require proof of specific intent. A misunderstanding about ownership, permission to use property, or the circumstances of an alleged incident may raise questions about whether that intent existed. We examine these details when evaluating your defense.",
  },
  {
    id: "review-charge-consequences",
    title: "Review the Charge and Its Potential Consequences",
    icon: <FaFileAlt className="w-4 h-4" />,
    description:
      "The value of the property, the type of alleged conduct, and your prior record can affect the severity of a theft charge. We review the charging documents and applicable law to determine whether the allegation is properly classified and whether the evidence supports it.",
  },
  {
    id: "explain-legal-options",
    title: "Explain Your Legal Options",
    icon: <FaBalanceScale className="w-4 h-4" />,
    description:
      "You should understand the possible paths your case may take before making important decisions. We discuss potential defenses, available case resolutions, and the consequences associated with each option. If the case proceeds to trial, we prepare to challenge the prosecution's evidence in court.",
  },
  {
    id: "keep-you-informed",
    title: "Keep You Informed About Your Case",
    icon: <FaComments className="w-4 h-4" />,
    description:
      "A criminal case can involve important decisions at different stages. We explain legal developments, discuss the issues that require your attention, and answer questions about your available options. You should have a clear understanding of where your case stands.",
  },
];

export default function TLWhyChooseSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight">
            Why Choose McCulloch Law for Theft Defense in Tampa?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            A theft accusation can raise questions about your freedom, criminal
            record, employment, and future opportunities. You need a skilled
            theft lawyer tampa who understands criminal prosecution and can
            explain the available defense options.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-900">
              <Image
                src="/images/seo-services/theft-lawyer-tampa/experienced-tampa-theft-defense-lawyer-mcculloch-fl.webp"
                alt="Experienced Tampa theft defense lawyer Drew McCulloch fighting misdemeanor and felony theft charges"
                title="Experienced Tampa Theft Defense Lawyer McCulloch FL"
                data-description="Former Hillsborough County Assistant State Attorney Drew McCulloch brings over 100 jury trials to defending petit theft and grand theft cases in Tampa."
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {reasons.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm group"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516] shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#8A6516] transition-colors mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
