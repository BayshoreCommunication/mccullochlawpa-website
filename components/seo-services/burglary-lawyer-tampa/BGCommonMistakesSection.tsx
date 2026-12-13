"use client";

import React from "react";
import { FaExclamationTriangle } from "react-icons/fa";

const mistakes = [
  {
    id: "talking-to-police",
    title: "Talking to Police Without Legal Advice",
    description:
      "You may feel the need to explain what happened. You may also want to correct something you think officers got wrong. However, anything you say during questioning can be used as evidence. You have the right to remain silent. You have the right to stay silent. You also have the right to ask for a lawyer. Before you answer any questions about the accusation, clearly say that you are using these rights.",
  },
  {
    id: "contacting-owner-witnesses",
    title: "Contacting the Property Owner or Witnesses",
    description:
      "Do not contact the property owner, the alleged victim, or any witnesses. Do not argue with them about the accusation. Do not ask them to change their statements. Even a message you think is harmless could cause new problems. This is especially true if a court has ordered you to avoid contact.",
  },
  {
    id: "deleting-messages",
    title: "Deleting Messages or Other Evidence",
    description:
      "Do not delete text messages, social media posts, call records, photos, or location data. This is true even if the data seems helpful or harmful. Deleting or changing relevant records can lead to separate criminal charges for tampering with evidence. It can also hurt your defense.",
  },
  {
    id: "ignoring-court-dates",
    title: "Ignoring Court Dates",
    description:
      "If you miss a required court appearance, the court can issue a warrant. You could also face other legal consequences. Keep track of every hearing. Follow the instructions the court gives you.",
  },
  {
    id: "discussing-online",
    title: "Discussing Your Case Online",
    description:
      "Do not post about the arrest, the alleged incident, or your defense on social media. Investigators and prosecutors may look at your public posts. They can also get your private posts, direct messages, and deleted or archived account data. They may do this with subpoenas (legal orders to produce records), search warrants (court orders to search), or screenshots that other people share.",
  },
  {
    id: "assuming-go-away",
    title: "Assuming the Case Will Go Away",
    description:
      "An arrest does not automatically lead to a conviction. But ignoring the charge will not make it go away. Get legal advice early. Your attorney can review the allegations, find evidence, and deal with important issues before the case moves further through court.",
  },
];

export default function BGCommonMistakesSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight">
            What Mistakes Can Put Your Burglary Case at Risk?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            What you do after a burglary accusation can affect the evidence in
            your case. Some actions may create new problems. They may also make
            it harder for your attorney to challenge the charges. Avoid these
            common mistakes:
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
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
