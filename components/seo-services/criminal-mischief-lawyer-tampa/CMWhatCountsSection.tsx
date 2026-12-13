"use client";

import React from "react";
import Link from "next/link";
import { FaBalanceScale, FaCheckCircle } from "react-icons/fa";

const conductExamples = [
  "Breaking windows, doors or other parts of a building.",
  "Scratching, denting or damaging another person's vehicle.",
  "Damaging furniture, equipment or personal belongings.",
  "Spray-painting graffiti on a building, wall, sign or other surface.",
  "Damaging fences, landscaping or outdoor fixtures.",
  "Intentionally damaging business or public property.",
];

const INLINE_LINK_CLASS =
  "font-semibold text-primary underline hover:text-[#d4a843] transition-colors";

export default function CMWhatCountsSection() {
  return (
    <section className="w-full bg-slate-900 py-12 md:py-20 text-white relative overflow-hidden">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        {/* HEADER */}
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight tracking-tight mb-4">
            What Counts as Criminal Mischief Under Florida Law?
          </h2>

          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 sm:w-16 h-[2px] bg-primary/50 rounded-full" />
            <div className="w-8 h-8 rounded-full border border-primary/60 bg-primary/10 flex items-center justify-center text-primary shadow-sm">
              <FaBalanceScale className="w-4 h-4" />
            </div>
            <div className="w-12 sm:w-16 h-[2px] bg-primary/40 rounded-full" />
          </div>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-4xl text-left sm:text-center">
            <p>
              Florida Statute § 806.13 defines criminal mischief as willfully
              and maliciously damaging or injuring real or personal property
              belonging to another person. The law specifically includes
              graffiti and other acts of vandalism.
            </p>
            <p>
              The prosecution must establish that the accused damaged another
              person&apos;s property and acted willfully and maliciously. An
              accident or misunderstanding does not automatically meet those
              legal requirements.
            </p>
            <p>
              Other circumstances, including prior criminal mischief convictions
              and the type of property involved, can also change the potential
              offense classification, while a broader criminal history (such as
              prior{" "}
              <Link href="/theft-lawyer-tampa" className={INLINE_LINK_CLASS}>
                theft
              </Link>
              ,{" "}
              <Link href="/burglary-lawyer-tampa" className={INLINE_LINK_CLASS}>
                burglary
              </Link>{" "}
              or{" "}
              <Link
                href="/robbery-defense-attorney-tampa"
                className={INLINE_LINK_CLASS}
              >
                robbery
              </Link>{" "}
              convictions) can affect sentencing exposure and plea negotiations.
            </p>
          </div>
        </div>

        {/* EXAMPLES */}
        <div className="max-w-5xl mx-auto">
          <p className="text-base sm:text-lg font-semibold text-white mb-6 text-center">
            Examples of conduct that may lead to a criminal mischief
            investigation include:
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {conductExamples.map((example) => (
              <li
                key={example}
                className="bg-[#0c1a29] rounded-2xl p-5 border border-slate-800 hover:border-primary/50 transition-all duration-300 shadow-lg flex items-start gap-3"
              >
                <FaCheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  {example}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
