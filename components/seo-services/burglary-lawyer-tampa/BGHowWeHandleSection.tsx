"use client";

import React from "react";
import Link from "next/link";
import {
  FaFileAlt,
  FaHome,
  FaSearch,
  FaFingerprint,
  FaShieldAlt,
  FaBalanceScale,
  FaGavel,
} from "react-icons/fa";

const steps = [
  {
    id: "reviewing-arrest-charges",
    stepNumber: "01",
    title: "1. Reviewing the Arrest and Charges",
    icon: <FaFileAlt className="w-4 h-4" />,
    content: (
      <p>
        We start by reviewing the arrest report, the charging papers, and the
        facts around the alleged incident. We look at what the officers believe
        happened. We look at the evidence they gathered. We also check whether
        the facts support the burglary charge. When it is appropriate, we may
        also contact the Hillsborough County State Attorney&apos;s Office. This
        happens before formal charges are filed. Acting early can give us a
        chance to share relevant information before the charging decision is
        made.
      </p>
    ),
  },
  {
    id: "examining-property-entry",
    stepNumber: "02",
    title: "2. Examining the Property and Alleged Entry",
    icon: <FaHome className="w-4 h-4" />,
    content: (
      <div className="space-y-2.5">
        <p>
          We identify the type of property involved. We also look at how the
          State says the accused entered or stayed there. This may include
          reviewing:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>The property&apos;s ownership and occupancy.</li>
          <li>Entry points, doors, windows, and locks.</li>
          <li>Access permissions and visitor records.</li>
          <li>Security camera footage.</li>
          <li>The property&apos;s condition and alleged damage.</li>
        </ul>
        <p>
          We look for facts that may challenge or disagree with what the State
          says happened.
        </p>
      </div>
    ),
  },
  {
    id: "investigating-criminal-intent",
    stepNumber: "03",
    title: "3. Investigating Criminal Intent",
    icon: <FaSearch className="w-4 h-4" />,
    content: (
      <p>
        Criminal intent is a must-have part of every burglary case under Florida
        law. The prosecutor must prove it. Intent means what a person planned to
        do. We look at the evidence the prosecution uses to claim that you meant
        to commit a crime inside the property. The prosecution is the side that
        brings the charges. Witness accounts, text messages, and phone records
        may help explain what actually happened. So can the events before and
        after the alleged entry.
      </p>
    ),
  },
  {
    id: "reviewing-witness-physical",
    stepNumber: "04",
    title: "4. Reviewing Witness and Physical Evidence",
    icon: <FaFingerprint className="w-4 h-4" />,
    content: (
      <p>
        We look at police interviews, eyewitness identification, fingerprints,
        DNA results, photographs, and other evidence we have. If a witness tells
        a story that does not match, or the physical evidence does not back up
        the claim, we check whether we can use those problems in your defense.
      </p>
    ),
  },
  {
    id: "challenging-unlawful-evidence",
    stepNumber: "05",
    title: "5. Challenging Unlawfully Obtained Evidence",
    icon: <FaShieldAlt className="w-4 h-4" />,
    content: (
      <p>
        We review how officers carried out searches, gathered evidence, and
        questioned you. If the police broke your constitutional rights, we
        consider whether a motion to suppress (a request asking a judge to keep
        certain evidence out of court) or another legal challenge is
        appropriate.
      </p>
    ),
  },
  {
    id: "evaluating-resolutions",
    stepNumber: "06",
    title: "6. Evaluating Possible Case Resolutions",
    icon: <FaBalanceScale className="w-4 h-4" />,
    content: (
      <div className="space-y-2.5">
        <p>
          After we review the evidence, we look at the ways your case could be
          resolved. Depending on the facts, possible outcomes may include:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>A decision not to file formal charges.</li>
          <li>Dismissal of the charges.</li>
          <li>A reduction to a less serious offense.</li>
          <li>A negotiated plea agreement.</li>
          <li>
            A withhold of adjudication. It means the court does not enter a
            formal conviction on your record if you finish the conditions the
            court orders. This is allowed only when the law permits it.
          </li>
          <li>A trial, when fighting the allegations is the right course.</li>
        </ul>
        <p>
          We also look at whether the final outcome could affect your future
          eligibility for record sealing or expungement. Under Florida law,
          these are two separate options. Each has strict rules.
        </p>
        <p>
          Record Sealing limits public access to a criminal record. It may be
          available for certain eligible cases that end in a withhold of
          adjudication. (A withhold of adjudication means the court does not
          officially find you guilty.)
        </p>
        <p>
          Expungement goes further. It physically destroys or removes the
          record. It is generally limited to cases where charges were never
          filed, dropped, or dismissed, or after a record has been sealed for 10
          years.
        </p>
      </div>
    ),
  },
  {
    id: "preparing-for-trial",
    stepNumber: "07",
    title: "7. Preparing for Trial When Necessary",
    icon: <FaGavel className="w-4 h-4" />,
    content: (
      <p>
        If your case goes to trial, we get ready to challenge the
        prosecution&apos;s evidence. We also prepare to question its witnesses.
        We look at the legal elements. These are the parts the State must prove.
        We look for weak spots in the State&apos;s case. We prepare
        cross-examination, which means questioning the State&apos;s witnesses.
        We also present any defenses that apply. Our goal is to protect your
        rights. We work to get the best possible outcome based on the facts and
        the law.
      </p>
    ),
  },
];

export default function BGHowWeHandleSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight">
            How Our Tampa Burglary Lawyer Handles Your Case
          </h2>
          <div className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            At{" "}
            <Link
              href="/"
              className="font-semibold text-[#8A6516] underline hover:text-[#6D4E0D] transition-colors"
            >
              McCulloch Law, P.A.
            </Link>
            , we look at the facts, evidence, and legal issues behind each
            burglary accusation. We do not treat every burglary case the same.
            The property, the alleged intent, the available evidence, and the
            circumstances can all be different. Here is how we approach a
            burglary defense case.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {steps.map((step) => (
            <div
              key={step.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 hover:border-primary/60 transition-all duration-300 shadow-md group flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-[#8A6516] tracking-widest uppercase py-1 px-2.5 rounded-md bg-primary/10 border border-primary/30">
                  {step.stepNumber}
                </span>
                <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516] group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#8A6516] transition-colors leading-snug mb-3">
                {step.title}
              </h3>
              <div className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {step.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
