"use client";

import React from "react";

const stages = [
  {
    number: "01",
    title: "1. Arrest and Booking",
    content: (
      <p>
        After an arrest, police take the person to a jail or detention center
        for booking. Officers write down personal information. They take
        fingerprints and photographs. They also record the arrest. The arrest
        report usually describes the claims against the person. It also
        describes the evidence that officers say supports the charge.
      </p>
    ),
  },
  {
    number: "02",
    title: "2. First Appearance and Release Conditions",
    content: (
      <p>
        A person who is held in custody usually goes before a judge for a first
        appearance. The judge looks at the arrest. During this hearing in
        Hillsborough County, the judge reviews the arrest. The judge decides
        whether there is probable cause for the charge. Probable cause means
        there are good reasons to believe a crime was committed. The judge also
        decides the release conditions. This includes bond, when it applies. The
        judge may also set other conditions. These can include limits on travel.
        They can also include limits on contact with certain people.
      </p>
    ),
  },
  {
    number: "03",
    title: "3. Prosecutor's Review and Formal Charges",
    content: (
      <p>
        The Hillsborough County State Attorney&apos;s Office reviews the case.
        It decides whether to file formal criminal charges. The final charge may
        be different from the first arrest allegation.
      </p>
    ),
  },
  {
    number: "04",
    title: "4. Arraignment",
    content: (
      <p>
        At arraignment, the defendant is formally told of the charges. The
        defendant then enters a plea. Your attorney can explain the options you
        have. Your attorney can also deal with important issues before this
        stage.
      </p>
    ),
  },
  {
    number: "05",
    title: "5. Evidence Review and Pretrial Motions",
    content: (
      <div className="space-y-2.5">
        <p>The defense reviews the evidence from the prosecution. This may include:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Police reports and witness statements.</li>
          <li>Security camera footage.</li>
          <li>Photographs and forensic reports.</li>
          <li>Fingerprint and DNA evidence.</li>
          <li>Recorded interviews.</li>
          <li>
            Search warrants and related documents. (A search warrant is a legal
            order that lets police search a place.)
          </li>
        </ul>
        <p>
          Your attorney may also file motions to challenge evidence, raise
          constitutional issues, or address problems with the prosecution&apos;s
          case. (A motion is a formal written request asking the court to make a
          decision.)
        </p>
      </div>
    ),
  },
  {
    number: "06",
    title: "6. Plea Negotiations or Trial",
    content: (
      <div className="space-y-2.5">
        <p>
          Some burglary cases are settled through talks with the State
          Attorney&apos;s Office. Others go to trial. This happens when the two
          sides cannot reach a deal that works for both. It also happens when
          the defendant chooses to fight the charges. At trial, the prosecution
          must prove the charge beyond a reasonable doubt.
        </p>
        <p>
          That is the highest standard of proof in the legal system. It means
          the jury must find the defendant not guilty if a reasonable doubt
          remains about any required element. The defense can challenge the
          evidence. It can question witnesses. It can also present any defenses
          that apply. The timeline varies. Some cases end before trial.
        </p>
      </div>
    ),
  },
];

export default function BGWhatHappensAfterArrestSection() {
  return (
    <section className="w-full bg-[#081524] py-12 md:py-20 text-white">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight tracking-tight">
            What Happens After a Burglary Arrest in Tampa?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            After a burglary arrest in Tampa, the police process the arrest. The
            case then moves through the criminal court system. The State
            Attorney&apos;s Office reviews the evidence and decides how to
            proceed. Here are the main stages you may face.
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
              <div className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {stage.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
