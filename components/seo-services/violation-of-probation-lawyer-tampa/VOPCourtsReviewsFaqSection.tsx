"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaChevronDown,
} from "react-icons/fa";

const testimonials = [
  {
    name: "Angela",
    text: "While I was ignorant of the criminal process, Drew guided me thoroughly through the entire DUI process making sure that I was fully aware of all my options. He took all of my wishes into consideration as well. I am completely satisfied with the outcome and feel as if I came out of the process “on top”! Drew is highly recommended and trusted by me! “Charges dismissed” and I feel as if I came out with a new friend as well! #winwin",
  },
  {
    name: "Tracy G.",
    text: "If you are looking for an attorney who truly cares about you and the outcome of your case, than you need to hire Attorney Drew McCulloch. He works incredibly hard for you and makes sure you feel comfortable and prepared for your case. I highly recommend Mr. McCulloch to anyone in need of a criminal defense attorney. He really is a 5 star attorney.",
  },
  {
    name: "Ariel J.",
    text: "They were honest from the beginning, did their best and got the job done. I didn’t have to appear to court and take a day off for it. Continued working while they handled it all. Great work and would recommend to anyone in need of their services.",
  },
  {
    name: "Erica T.",
    text: "This was the absolute best experience I have had under unfortunate circumstances. Drew is the best at what he does and he is very personable. He lead me through the process and the outcome was far greater than I anticipated. I would recommend Drew to anyone in need of his expertise",
  },
];

const faqs = [
  {
    question: "Can a Probation Violation Be Dismissed in Florida?",
    answer:
      "Yes. A judge may dismiss a probation violation allegation if the state does not establish the alleged violation or if the evidence does not support the required legal findings. Your attorney can examine the violation affidavit, probation conditions, and supporting evidence to identify possible grounds for challenging the allegation.",
  },
  {
    question: "What Happens If I Violate Probation for the First Time in Florida?",
    answer:
      "A first violation does not automatically mean you will go to jail. Depending on the circumstances, the court may continue probation, modify its conditions, or impose another lawful sanction. Certain eligible technical violations may qualify for Florida's alternative sanctioning program under Florida Statute § 948.06.",
  },
  {
    question: "Can I Go to Jail for Missing a Probation Appointment?",
    answer:
      "Yes, missing a required probation appointment can lead to a violation allegation. However, incarceration is not automatic. The court considers the circumstances, including whether the failure to report was willful and substantial when that standard applies.",
  },
  {
    question: "Can I Be Arrested for a Probation Violation Without a Warrant?",
    answer:
      "Yes. Florida Statute § 948.06 authorizes probation officers and certain law enforcement officers to make a warrantless arrest when the legal requirements for that arrest are met. A judge may also issue a VOP warrant based on the required information presented to the court.",
  },
  {
    question: "Can My Probation Be Extended After a Violation?",
    answer:
      "A judge may modify probation or impose another lawful term of supervision following a violation, subject to statutory requirements and sentencing limits. The court must consider the original sentence and applicable legal restrictions when deciding what action to take.",
  },
  {
    question: "Do I Have to Attend a Probation Violation Hearing?",
    answer:
      "If the court schedules a hearing, you must follow the applicable court appearance requirements. Your attorney can explain what to expect and represent you during the proceeding. Ignoring a hearing notice or court order can create additional legal problems.",
  },
  {
    question: "What Happens If I Cannot Afford My Probation Payments?",
    answer:
      "If you cannot afford court costs, fines, or restitution, your financial circumstances may be relevant to the violation proceeding. Florida law distinguishes an inability to pay from a willful refusal to pay. Keep records of your income, expenses, employment status, and payment history.",
  },
  {
    question: "Can I Travel While on Probation in Florida?",
    answer:
      "Standard Florida probation conditions generally require prior permission from a probation officer or the court before leaving the county or approved geographic area, unless the probation order provides otherwise.",
  },
  {
    question: "Can a New Criminal Charge Cause My Probation to Be Revoked?",
    answer:
      "Yes. A new criminal charge can lead to a separate probation violation allegation, and a court can revoke probation even without a conviction on the new charge including if the charge is pending, dismissed, or results in an acquittal. Because VOP hearings use a lower burden of proof than criminal trials. However, an arrest or charge alone does not automatically establish that you committed the alleged offense or violated probation.",
  },
];

export function VOPCourtsCitiesSection() {
  return (
    <section className="w-full bg-slate-50/70 py-12 md:py-16 text-slate-800 relative overflow-hidden border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md mb-6 overflow-hidden relative max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 flex flex-col space-y-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Courts and Cities McCulloch Law Serve Across Tampa
              </h2>
              <div className="w-20 h-[3px] bg-primary rounded-full" />
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                McCulloch Law, P.A. handles criminal cases and probation
                violation cases across Hillsborough County and the greater Tampa
                Bay area. The firm regularly appears in the Thirteenth Judicial
                Circuit courthouses in downtown Tampa and Plant City. It also
                appears in other county and circuit courts nearby.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Probation violation cases are generally handled by the court
                responsible for the original probation order, although certain
                proceedings may take place in the county where an arrest occurs
                under Florida law.
              </p>
            </div>

            <div className="lg:col-span-6 relative w-full h-[220px] sm:h-[260px] lg:h-[290px] rounded-2xl overflow-hidden shadow-lg border border-slate-200/80">
              <Image
                src="/images/seo-services/violation-of-probation-lawyer-tampa/hillsborough-county-probation-violation-court-tampa.webp"
                alt="Thirteenth Judicial Circuit courthouse in downtown Tampa serving Hillsborough County VOP defense cases"
                title="Hillsborough County Probation Violation Court Tampa FL"
                data-description="McCulloch Law, P.A. represents clients in Thirteenth Judicial Circuit courthouses in downtown Tampa, Plant City, and surrounding Tampa Bay county circuit courts."
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

        {/* LEFT MAP + RIGHT OFFICE ADDRESS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch max-w-6xl mx-auto">
          <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200/80 min-h-[380px]">
            <iframe
              src="https://maps.google.com/maps?q=238+East+Davis+Boulevard,+Ste+202,+Tampa,+FL+33606&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ minHeight: "380px", border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="McCulloch Law, P.A. Main Office Address"
            />
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md flex flex-col justify-center space-y-4">
            <div className="w-full bg-[#0B1B2D] text-white rounded-2xl py-3.5 px-6 flex items-center justify-center gap-3 shadow-md border border-slate-800">
              <div className="w-8 h-8 rounded-full bg-white border border-primary/40 flex items-center justify-center shrink-0">
                <FaMapMarkerAlt
                  className="w-4 h-4 text-[#8A6516]"
                  aria-hidden="true"
                />
              </div>
              <h2 className="font-bold text-sm sm:text-base tracking-wide text-slate-100">
                McCulloch Law, P.A. Main Office Address
              </h2>
            </div>

            <div className="space-y-3 text-slate-700">
              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-[#8A6516] shrink-0 mt-0.5">
                  <FaMapMarkerAlt className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                    Office Address
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                    238 East Davis Boulevard, Suite 202 Tampa, FL 33606
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-[#8A6516] shrink-0 mt-0.5">
                  <FaPhone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                    Phone
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                    (813) 444-2817
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-[#8A6516] shrink-0 mt-0.5">
                  <FaClock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                    Availability
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                    Available 24/7
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-[#8A6516] shrink-0 mt-0.5">
                  <FaEnvelope className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                    Email
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                    <a
                      href="mailto:office@mcfloridalaw.com"
                      className="hover:text-[#8A6516] transition-colors underline"
                    >
                      office@mcfloridalaw.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function VOPTestimonialsSection() {
  return (
    <section className="w-full bg-white py-12 md:py-16 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              What Clients Say About McCulloch Law, P.A.
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <p className="font-bold text-slate-900 text-lg">{t.name}</p>
                  <span
                    className="text-amber-500 text-lg tracking-wide"
                    role="img"
                    aria-label="5 out of 5 stars"
                  >
                    ★★★★★
                  </span>
                </div>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {t.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function VOPFinalContactSection() {
  return (
    <section className="w-full bg-[#0B1B2D] py-12 md:py-16 text-white border-b border-slate-800">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
            Facing a Probation Violation in Tampa? Contact McCulloch Law Today
          </h2>
          <div className="w-20 h-[3px] bg-primary rounded-full mx-auto" />
          <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
            A probation violation allegation can put your freedom and future at
            risk. Do not ignore a violation notice, outstanding warrant, or
            upcoming court hearing. Get legal guidance from experienced
            violation of probation lawyer tampa before making decisions that
            could affect your case.
          </p>
          <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
            At McCulloch Law, P.A., we review probation violation allegations,
            examine the available evidence, and help you understand your legal
            options. Contact our Tampa office at (813) 444-2817 today for a free
            initial consultation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href="tel:+18134442817"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-primary text-slate-950 font-bold text-base hover:bg-[#d4a843] transition-colors shadow-md"
            >
              Call (813) 444-2817
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white text-white font-bold text-base hover:bg-white/10 transition-colors"
            >
              Free Initial Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function VOPFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-slate-50 py-12 md:py-16">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              Frequently Asked Questions About Probation Violations in Tampa
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full" />
            <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-white">
              <Image
                src="/images/seo-services/violation-of-probation-lawyer-tampa/frequently-asked-questions-florida-probation-vop-fl.webp"
                alt="Tampa probation violation defense attorney answering frequently asked questions about Florida Statute 948"
                title="Frequently Asked Questions Florida Probation VOP Law FL"
                data-description="Answers to common questions about Florida probation violation dismissals, first-time violations, warrantless arrests, travel rules, and new criminal charge impact."
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 420px"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6516] focus-visible:ring-inset"
                    >
                      <span className="text-base sm:text-lg font-bold text-slate-900">
                        {faq.question}
                      </span>
                      <FaChevronDown
                        aria-hidden="true"
                        className={`w-4 h-4 text-[#8A6516] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div className="px-5 pb-5 text-slate-700 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-3">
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
