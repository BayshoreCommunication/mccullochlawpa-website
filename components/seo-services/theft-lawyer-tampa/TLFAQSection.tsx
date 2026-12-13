"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaChevronDown } from "react-icons/fa";

const defaultFAQs = [
  {
    question: "Is theft a felony in Florida?",
    answer:
      "Not every theft offense is a felony. Petit theft is generally a misdemeanor, while grand theft is a felony. The classification depends on the property's value, the type of property, prior theft convictions, and other statutory circumstances.",
  },
  {
    question: "Can shoplifting lead to a felony charge in Tampa?",
    answer:
      "Yes. Shoplifting may result in a felony charge when the circumstances meet specific statutory requirements. Coordinated retail theft, certain repeated theft patterns, and qualifying property values can lead to felony prosecution.",
  },
  {
    question:
      "Can I be arrested for shoplifting even if I did not leave the store?",
    answer:
      "Florida's retail theft law covers more than carrying merchandise out of a store. Certain conduct involving possession, concealment, price tags, merchandise containers, and intent to deprive a merchant may support an investigation or charge. The facts and statutory requirements determine whether an offense occurred.",
  },
  {
    question: "Can a first-time theft charge be dismissed?",
    answer:
      "A first-time theft charge may qualify for dismissal or another favorable resolution in some circumstances. However, dismissal is not automatic. The evidence, legal issues, prosecutorial decision, and eligibility for diversion or other programs all matter.",
  },
  {
    question: "Can I go to jail for a first-time shoplifting offense?",
    answer:
      "A first-time shoplifting offense can carry criminal penalties, including possible incarceration. The potential sentence depends on the charge classification, property value, and applicable law. Some eligible defendants may have other resolution options.",
  },
  {
    question: "Can a theft charge be sealed or expunged in Florida?",
    answer:
      "Under Florida law (Fla. Stat. §§ 943.0585 and 943.059), a formal theft conviction (adjudication of guilt) generally bars both record sealing and expungement. Expungement usually requires the charges to be dropped, dismissed, or acquitted, while sealing is generally available only if you receive a withhold of adjudication (where the court does not formally convict you). Even with a dismissal or withhold, eligibility is not automatic and depends on your criminal history and other legal requirements.",
  },
  {
    question:
      "What should I do if police contact me about a theft investigation?",
    answer:
      "Take the inquiry seriously by contacting a defense attorney right away. Do not call investigators back or answer questions on your own, destroy evidence, or make unnecessary statements. Preserve any relevant documents and messages, and let your lawyer guide your next steps.",
  },
];

export default function TLFAQSection() {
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
              Frequently Asked Questions About Theft Charges in Tampa
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full" />

            <div className="relative w-full h-[260px] sm:h-[320px] rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900">
              <Image
                src="/images/seo-services/theft-lawyer-tampa/frequently-asked-questions-tampa-theft-charges-fl-pa.webp"
                alt="Frequently asked questions about Florida petit theft, grand theft, shoplifting, and record sealing in Tampa"
                title="Frequently Asked Questions Tampa Theft Charges FL PA"
                data-description="Answers to common questions about felony theft thresholds, shoplifting arrests, first-time dismissals, record sealing, and police inquiries in Tampa, Florida."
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
