"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaChevronDown } from "react-icons/fa";

const defaultFAQs = [
  {
    question: "Can criminal mischief charges be dropped in Florida?",
    answer:
      "A criminal mischief charge may be dismissed in some circumstances, but dismissal is not guaranteed. The evidence, legal issues, charging decisions and developments in the case can affect whether dismissal is possible. A defense lawyer can review the facts and explain the available options.",
  },
  {
    question:
      "Can I enter a diversion program for criminal mischief in Hillsborough County?",
    answer:
      "Some defendants in Hillsborough County may qualify for a local diversion or intervention program administered through the Thirteenth Judicial Circuit State Attorney's Office, such as the Misdemeanor Intervention Program (MIP) for qualifying misdemeanors or Pre-Trial Intervention (PTI) under Florida Statute § 948.08 for qualifying third-degree felonies. Eligibility depends on the charge, criminal history, victim restitution requirements, program rules and prosecutor approval and acceptance is not automatic.",
  },
  {
    question: "Should I speak to a lawyer before talking to the police?",
    answer:
      "It is generally wise to speak with a criminal defense lawyer before answering questions about an alleged offense. Statements you make may become evidence in the case. A lawyer can explain your rights and help you understand how to respond.",
  },
  {
    question: "How much does a criminal mischief lawyer cost in Tampa?",
    answer:
      "Legal fees depend on the charge, the complexity of the case, the evidence involved and the work required. McCulloch Law, P.A. offers a free initial consultation where we can review your situation and explain the fee structure for your case.",
  },
];

export default function CMFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full bg-slate-50 py-12 md:py-20">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
          {/* LEFT: TITLE & IMAGE */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight tracking-tight">
              Frequently Asked Questions About Criminal Mischief Charges in
              Tampa
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full" />

            <div className="relative w-full h-[260px] sm:h-[320px] rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900">
              <Image
                src="/images/seo-services/criminal-mischief-lawyer-tampa/frequently-asked-questions-tampa-criminal-mischief-fl.webp"
                alt="Frequently asked questions about Florida criminal mischief charges, diversion programs, and defense in Tampa"
                title="Frequently Asked Questions Tampa Criminal Mischief FL"
                data-description="Answers to common questions about dropping criminal mischief charges, Hillsborough County diversion programs, police questioning, and legal fees in Tampa."
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>

          {/* RIGHT: ACCORDION */}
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
