"use client";

import React from "react";

const stages = [
  {
    number: "01",
    title: "1. Arrest or Notice to Appear",
    description:
      "Law enforcement may arrest a person or issue a notice to appear, depending on the circumstances. Take any paperwork seriously and pay attention to the dates and instructions provided.",
  },
  {
    number: "02",
    title: "2. First Appearance and Release Conditions",
    description:
      "After an arrest, the court may address release and any conditions that apply. Those conditions can affect where you may go, whom you may contact and what you must do while the case is pending.",
  },
  {
    number: "03",
    title: "3. Prosecutor's Charging Decision",
    description:
      "The State Attorney's Office reviews the case and determines what charges to pursue. The final charge may depend on the evidence, the alleged value of the damage and other relevant circumstances.",
  },
  {
    number: "04",
    title: "4. Arraignment",
    description:
      "At arraignment, the defendant is informed of the formal charge and enters a plea. Legal representation can help you understand the charge and available options before making decisions.",
  },
  {
    number: "05",
    title: "5. Evidence Review and Pretrial Proceedings",
    description:
      "The defense reviews the evidence and evaluates the prosecution's case. This may include police reports, witness statements, photographs, surveillance footage, repair estimates and other relevant records.",
  },
  {
    number: "06",
    title: "6. Negotiation, Motions or Trial",
    description:
      "Depending on the case, the defense may pursue negotiations, file appropriate legal motions or prepare for trial. Some cases may qualify for a diversion or intervention program, but eligibility and acceptance are not guaranteed.",
  },
];

export default function CMWhatHappensAfterArrestSection() {
  return (
    <section className="w-full bg-[#081524] py-12 md:py-20 text-white">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight tracking-tight">
            What Happens After a Criminal Mischief Arrest in Tampa?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            The criminal process can feel confusing, especially if you have
            never been arrested before. The exact steps depend on whether the
            case involves a misdemeanor or felony, how the arrest occurred and
            what happens after the prosecutor reviews the evidence.
          </p>
          <p className="text-primary font-semibold text-sm sm:text-base">
            A criminal mischief case may involve the following stages:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {stages.map((stage) => (
            <div
              key={stage.number}
              className="bg-[#0c1a29] rounded-3xl p-6 sm:p-7 border border-slate-800 hover:border-primary/50 transition-all duration-300 shadow-xl flex flex-col"
            >
              <span className="text-xs font-bold text-primary tracking-widest uppercase py-1 px-2.5 rounded-md bg-primary/10 border border-primary/30 w-fit mb-4">
                {stage.number}
              </span>
              <h3 className="text-lg font-bold text-white mb-2.5 leading-snug">
                {stage.title}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
