import React from "react";
import Link from "next/link";

const handleSteps = [
  {
    title: "1. Reviewing Your Probation Order and Violation Allegations",
    paragraphs: [
      "We obtain and review the original sentencing documents, probation order, affidavit of violation, and available court records.",
      "We identify the exact condition you are accused of violating and examine whether the allegation accurately reflects what happened.",
    ],
  },
  {
    title: "2. Examining the Evidence and Supervision Records",
    paragraphs: [
      "We review probation officer reports, appointment records, drug test results, payment histories, witness statements, and relevant communications.",
      "If the allegation involves a new criminal charge, we also examine the available evidence in that separate case.",
    ],
  },
  {
    title: "3. Investigating the Circumstances Behind the Alleged Violation",
    paragraphs: [
      "We look at the reasons behind the reported conduct. This may involve reviewing medical documentation, employment records, transportation issues, financial circumstances, or other relevant information.",
      "The purpose is to identify facts that may challenge the allegation or explain why a probation condition was not met.",
    ],
  },
  {
    title: "4. Evaluating Available Legal Options",
    paragraphs: [
      "We assess whether the allegation can be challenged, whether an eligible alternative sanction may apply, and whether there are grounds to seek dismissal or a modification of probation.",
      "Depending on the circumstances, we may also communicate with the prosecution about a possible resolution.",
    ],
  },
  {
    title: "5. Preparing for the VOP Hearing",
    paragraphs: [
      "If the allegation proceeds to a hearing, we prepare to challenge the state's evidence and present relevant information on your behalf.",
      "This may involve examining witness credibility, identifying inconsistencies in reports, presenting supporting documents, and raising applicable legal arguments.",
    ],
  },
  {
    title: "6. Representing You in Court",
    paragraphs: [
      "We represent you during applicable court proceedings and explain important developments as your case moves forward.",
      "If the court finds a violation, we can present relevant information concerning your circumstances and argue for an appropriate outcome within the limits of Florida law.",
    ],
  },
];

export function VOPMistakesSection() {
  return (
    <section className="w-full bg-white py-12 md:py-16 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              What Mistakes Can Hurt Your Probation Violation Case?
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              The decisions you make after learning about a probation violation
              can affect your defense. Avoid actions that create additional
              problems or make it harder to challenge the allegations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Ignoring a Probation Violation Warrant
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                An outstanding VOP warrant does not disappear because you avoid
                contact with law enforcement. Ignoring it can lead to an arrest
                during a traffic stop or another encounter with police.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Speak with an attorney about the warrant and available legal
                options.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Admitting the Violation Without Legal Advice
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                You may be asked whether you admit or deny the violation. An
                admission can have serious consequences, including the
                possibility of immediate revocation or modification of
                probation.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Understand the allegation and its potential consequences before
                making that decision.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Missing Another Probation Appointment
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Failing to report again after receiving a violation notice can
                create further complications. Follow lawful supervision
                requirements and discuss any problems with your{" "}
                <Link
                  href="/criminal-defense-lawyer-tampa-fl"
                  className="font-semibold text-[#8A6516] underline hover:text-[#6D4E0D]"
                >
                  criminal defense lawyer
                </Link>
                .
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Failing to Keep Supporting Documents
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Discarding payment receipts, medical records, appointment
                confirmations, or work schedules can make it harder to explain
                why an alleged violation occurred.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Preserve relevant documents as soon as possible.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Discussing Your Case on Social Media
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Public posts, messages, and online statements may become
                relevant to an investigation or court proceeding. Avoid
                discussing the allegations publicly.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Contacting Witnesses About Their Statements
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Do not pressure witnesses, ask them to change their accounts, or
                attempt to coordinate testimony. Allow your attorney to handle
                appropriate witness communications.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-3 md:col-span-2 lg:col-span-3">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Assuming Every Violation Means Automatic Incarceration
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Florida law provides different procedures and possible outcomes
                depending on the type of violation and the person&apos;s
                circumstances. Do not assume the result before reviewing the
                actual allegation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function VOPHowWeHandleSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-16 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              How Does Our Tampa Violation of Probation Lawyer Handle Your Case?
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              At McCulloch Law, P.A., we begin by understanding the original
              criminal case, the conditions of your probation, and the
              circumstances behind the alleged violation. We then examine the
              available evidence and prepare a defense based on the facts and
              applicable Florida law.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {handleSteps.map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3"
              >
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  {step.title}
                </h3>
                {step.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-slate-700 text-sm sm:text-base leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
