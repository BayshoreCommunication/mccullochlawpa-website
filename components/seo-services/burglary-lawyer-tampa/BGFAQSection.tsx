"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaChevronDown } from "react-icons/fa";

const defaultFAQs = [
  {
    question: "Can you be charged with burglary if nothing was stolen?",
    answer:
      "Yes. Florida burglary law does not require the State to prove that the accused stole property. The charge may still apply if prosecutors believe the person entered or remained inside with the intent to commit another offense.",
  },
  {
    question: "Can you leave Florida while facing a burglary charge?",
    answer:
      "It depends on the release conditions set by the court. A judge may limit where you can travel. A judge may also require the court's permission before you leave the area.. Review your release order with your attorney before you make travel plans.",
  },
  {
    question: "Can a burglary charge be expunged in Florida?",
    answer:
      "Some burglary-related records may qualify for relief. This depends on the case outcome, your criminal history, and the specific offense. But a formal conviction (an adjudication of guilt) cannot be expunged or sealed in Florida. Generally, expungement means destroying the record. It only applies if charges were dropped, dismissed, or never filed. Record sealing means hiding the record from public view. It may be an option for certain eligible cases with a withhold of adjudication. However, Florida law excludes some offenses from sealing, even if adjudication is withheld. One example is burglary of a dwelling. Also, eligible records are never cleared automatically. You must file a formal application.",
  },
  {
    question: "Can a property owner sue someone accused of burglary?",
    answer:
      "Yes. A property owner can file a separate civil claim. This is a case to get money back for financial losses or property damage. This can happen even when a criminal case is also open. The civil case uses a different legal process than the criminal case.",
  },
];

export default function BGFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full bg-slate-50 py-12 md:py-20">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight tracking-tight">
              Frequently Asked Questions About Burglary Charges in Tampa
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full" />

            <div className="relative w-full h-[260px] sm:h-[320px] rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900">
              <Image
                src="/images/seo-services/burglary-lawyer-tampa/frequently-asked-questions-tampa-burglary-charges-fl.webp"
                alt="Frequently asked questions about Florida felony burglary charges, travel limits, and expungement in Tampa"
                title="Frequently Asked Questions Tampa Burglary Charges FL"
                data-description="Answers to common questions about burglary charges without theft, Florida travel restrictions, record expungement eligibility, and civil lawsuits in Tampa."
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {defaultFAQs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      onClick={() => toggleFAQ(index)}
                      className="w-full py-5 px-6 sm:px-8 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6516] focus-visible:ring-inset"
                      aria-expanded={isOpen}
                    >
                      <span className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? "bg-primary border-primary text-slate-950 rotate-180"
                            : "border-slate-300 text-slate-500"
                        }`}
                      >
                        <FaChevronDown className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div className="px-6 sm:px-8 pb-6 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
