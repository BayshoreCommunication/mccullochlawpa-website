"use client";

import React from "react";
import Link from "next/link";
import { FaExclamationTriangle } from "react-icons/fa";

const INLINE_LINK_CLASS =
  "font-semibold text-[#8A6516] underline hover:text-[#6D4E0D] transition-colors";

const mistakes = [
  {
    id: "giving-statement",
    title: "Giving a Statement Without Legal Advice",
    content: (
      <div className="space-y-2.5">
        <p>
          Anything you say during an investigation can be used against you in
          court. While you have a constitutional right to remain silent and ask
          for a lawyer when questioned by police, those constitutional
          protections do not apply to private store security or employers (who
          do not have to provide counsel and may still discipline you at work).
        </p>
        <p>
          Even so, because voluntary statements to private security or
          management are still admissible in criminal court, it is wise to speak
          with an attorney before answering questions from anyone.
        </p>
        <p>
          You can ask to speak with a theft lawyer tampa before answering
          investigative questions.
        </p>
      </div>
    ),
  },
  {
    id: "store-security",
    title: "Trying to Explain the Situation to Store Security",
    content: (
      <p>
        A conversation with a loss-prevention employee may become part of the
        investigation. Avoid arguing, making unnecessary admissions, or signing
        any written statement or acknowledgment without legal advice.
      </p>
    ),
  },
  {
    id: "deleting-messages",
    title: "Deleting Messages or Other Records",
    content: (
      <p>
        Deleting communications, transaction records, photographs, or videos can
        lead to separate felony charges for tampering with physical evidence.
        Preserve original information instead of attempting to remove anything
        that may appear unfavorable.
      </p>
    ),
  },
  {
    id: "contacting-witnesses",
    title: "Contacting Witnesses or the Accuser",
    content: (
      <p>
        Do not contact witnesses, the accuser, or the store involved, even to
        apologize or offer repayment as court-ordered no-contact bond conditions
        (Fla. Stat. § 903.047) and trespass warnings mean even polite contact
        can lead to bond revocation or a new arrest. In addition, pressuring
        anyone to change a statement or drop a complaint can result in separate{" "}
        <strong className="font-bold text-slate-900">
          felony witness-tampering charges
        </strong>{" "}
        (Fla. Stat. § 914.22).
      </p>
    ),
  },
  {
    id: "ignoring-court-date",
    title: "Ignoring a Court Date",
    content: (
      <p>
        Missing a required court appearance can lead to a warrant or other
        consequences. Keep track of hearing dates and comply with court orders.
      </p>
    ),
  },
  {
    id: "assuming-first-offense-dismissed",
    title: "Assuming a First Offense Will Automatically Be Dismissed",
    content: (
      <p>
        A first-time theft allegation can still result in criminal charges.
        Diversion, dismissal, or another favorable resolution depends on
        eligibility, the evidence, prosecutorial decisions, and the
        circumstances of the case.
      </p>
    ),
  },
  {
    id: "new-criminal-offense",
    title: "Getting Arrested for a New Criminal Offense",
    content: (
      <p>
        Being arrested or charged with another criminal offense while your theft
        case is pending can create additional legal problems. It may affect your
        bond conditions and complicate your existing case. If you are already on
        probation, a new offense may also lead to{" "}
        <Link
          href="/violation-of-probation-lawyer-tampa"
          className={INLINE_LINK_CLASS}
        >
          probation violation
        </Link>{" "}
        proceedings.
      </p>
    ),
  },
];

export default function TLCommonMistakesSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight">
            What Mistakes Can Put Your Theft Case at Risk?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            Your actions after an accusation can affect the available evidence
            and the way investigators view the case. Avoid these common
            mistakes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {mistakes.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 shadow-sm space-y-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516] shrink-0 mt-0.5">
                  <FaExclamationTriangle className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                  {item.title}
                </h3>
              </div>
              <div className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {item.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
