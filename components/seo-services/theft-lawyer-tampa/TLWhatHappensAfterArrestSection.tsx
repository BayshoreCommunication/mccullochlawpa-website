"use client";

import React from "react";

const stages = [
  {
    number: "01",
    title: "Arrest and Booking",
    paragraphs: [
      "After an arrest, law enforcement generally takes the person to a detention facility for booking. The process may involve fingerprinting, photographs, personal information, and documentation of the alleged offense.",
    ],
  },
  {
    number: "02",
    title: "First Appearance and Release Conditions",
    paragraphs: [
      "A person held in custody generally appears before a judge for a first appearance within 24 hours of arrest.",
      "Depending on the circumstances, release may involve a monetary bond, release on your own recognizance (a promise to appear without posting bond), or other conditions imposed by the court.",
    ],
  },
  {
    number: "03",
    title: "Prosecutorial Review and Formal Charges",
    paragraphs: [
      "The State Attorney's Office reviews the available evidence and determines what charges to pursue. The formal charge may differ from the initial allegation or arrest report.",
      "In some cases, an attorney may be able to communicate with prosecutors before a formal charging decision. Early intervention depends on the investigation's status and the circumstances of the case.",
    ],
  },
  {
    number: "04",
    title: "Arraignment",
    paragraphs: [
      "At arraignment, the defendant is informed of the formal charges and enters a plea. An attorney can review the charging document, explain the available options, and address important deadlines.",
    ],
  },
  {
    number: "05",
    title: "Pretrial Motions and Evidence Review",
    paragraphs: [
      "The defense examines police reports, surveillance footage, witness statements, financial records, and other evidence. Attorneys may file motions challenging evidence, the legality of a search, or other legal issues when supported by the facts.",
    ],
  },
  {
    number: "06",
    title: "Negotiations or Trial",
    paragraphs: [
      "Some theft cases resolve through negotiations with the prosecution. Others proceed to trial when the parties cannot reach an acceptable resolution or when the defendant chooses to contest the charges.",
      "If the case goes to trial, the prosecution must prove the charged offense beyond a reasonable doubt.",
    ],
  },
];

export default function TLWhatHappensAfterArrestSection() {
  return (
    <section className="w-full bg-[#081524] py-12 md:py-20 text-white">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight tracking-tight">
            What Happens After a Theft Arrest in Tampa?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            A theft accusation can lead to several stages of criminal
            proceedings, depending on whether the charge is a misdemeanor or
            felony and how the case starts. Whether through an investigation, a
            physical arrest and jail booking, or a Notice to Appear (a citation
            issued at the scene in many Hillsborough County misdemeanor cases
            that skips booking and first appearance).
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
              <h3 className="text-lg font-bold text-white mb-3 leading-snug">
                {stage.title}
              </h3>
              <div className="space-y-2.5 text-slate-300 text-sm sm:text-base leading-relaxed">
                {stage.paragraphs.map((p) => (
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
