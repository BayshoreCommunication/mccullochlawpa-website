"use client";

import React from "react";
import { FaExclamationTriangle } from "react-icons/fa";

const mistakes = [
  {
    label: "Giving a statement without legal advice:",
    detail: "Comments to police or investigators may become part of the evidence.",
  },
  {
    label: "Admitting responsibility to resolve the situation:",
    detail:
      "An apology, payment offer or informal explanation may be interpreted in ways you did not intend.",
  },
  {
    label: "Contacting the property owner or alleged victim:",
    detail:
      "Direct contact can create additional complications, especially if a court has imposed a no-contact condition.",
  },
  {
    label: "Deleting messages or recordings:",
    detail:
      "Removing potentially relevant information can damage your ability to address the allegations.",
  },
  {
    label: "Ignoring court dates:",
    detail:
      "Missing a required court appearance can lead to additional legal consequences.",
  },
  {
    label: "Assuming a misdemeanor is not serious:",
    detail:
      "A misdemeanor conviction can still carry jail time, fines, restitution and a criminal record.",
  },
  {
    label: "Accepting a plea without understanding it:",
    detail:
      "A plea can have lasting consequences. Understand the charge, possible sentence and other effects before agreeing to one.",
  },
];

export default function CMCommonMistakesSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight">
            Common Mistakes That Can Put Your Criminal Mischief Case at Risk
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            Your decisions after an accusation can affect the evidence and the
            direction of your case. Avoid these common mistakes:
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {mistakes.map((item) => (
            <li
              key={item.label}
              className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516] shrink-0 mt-0.5">
                <FaExclamationTriangle className="w-4 h-4" />
              </div>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                <strong className="font-bold text-slate-900">
                  {item.label}
                </strong>{" "}
                {item.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
