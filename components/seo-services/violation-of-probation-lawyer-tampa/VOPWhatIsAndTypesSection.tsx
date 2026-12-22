import React from "react";
import Link from "next/link";
import { FaCheckCircle } from "react-icons/fa";

const probationConditions = [
  {
    label: "Reporting to a probation officer:",
    text: "Attending scheduled appointments and responding to supervision instructions.",
  },
  {
    label: "Drug and alcohol testing:",
    text: "Submitting to required testing and following substance-related restrictions.",
  },
  {
    label: "Travel restrictions:",
    text: "Staying within an approved area or obtaining permission before leaving the county or state.",
  },
  {
    label: "Employment requirements:",
    text: "Maintaining employment or reporting changes in your work status when required.",
  },
  {
    label: "Financial obligations:",
    text: "Paying court costs, fines, supervision fees, and restitution as ordered.",
  },
  {
    label: "Community service:",
    text: "Completing the number of hours assigned by the court.",
  },
  {
    label: "Treatment programs:",
    text: "Attending court-ordered counseling, rehabilitation, or educational programs.",
  },
  {
    label: "No-contact conditions:",
    text: "Avoiding specific individuals or locations when required by a court order.",
  },
];

const technicalExamples = [
  "Missing a scheduled meeting with your probation officer.",
  "Failing to complete required community service.",
  "Testing positive for alcohol or drugs.",
  "Missing a court-ordered counseling session.",
  "Failing to report a change of address or employment.",
  "Leaving the county without permission.",
  "Violating a court-ordered curfew.",
  "Failing to meet required payment or reporting obligations.",
];

export function VOPWhatIsSection() {
  return (
    <section className="w-full bg-white py-12 md:py-16 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-5xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
            What Is Considered a Violation of Probation Under Florida Law?
          </h2>
          <div className="w-20 h-[3px] bg-primary rounded-full" />

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            A violation of probation happens when a person allegedly fails to
            comply with a condition of probation or community control imposed by
            a Florida court. Florida Statute § 948.06 governs probation
            violations, including arrest procedures, violation hearings, and the
            court&apos;s authority to revoke, modify, or continue supervision.
          </p>
          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            Probation conditions vary depending on the original criminal case. A
            judge may require you to report to a probation officer, maintain
            employment, complete treatment, avoid certain people, pay
            restitution, or stay within an approved geographic area.
          </p>
          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            An alleged violation does not automatically mean your probation will
            be revoked. The court must consider the specific allegation and the
            evidence presented.
          </p>

          <div className="pt-4">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              Common Probation Conditions You Must Follow
            </h3>
            <p className="text-slate-700 text-base leading-relaxed mb-5">
              Your probation order explains the conditions you must follow.
              Depending on your sentence, these may include:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {probationConditions.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <FaCheckCircle
                    className="w-5 h-5 text-[#8A6516] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    <span className="font-bold text-slate-900">
                      {item.label}
                    </span>{" "}
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function VOPTypesSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-16 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              What Types of Probation Violations Can Lead to an Arrest in
              Florida?
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Florida probation violations generally fall into two broad groups.
              The first group is technical violations, which break the rules of
              supervision. The second group is new-law violations, which involve
              a new crime. Absconding and failing to meet financial obligations
              are technically not new-law violations. But Florida law treats
              them as separate categories. That is because they follow their own
              special legal rules.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                1. Technical Violations of Probation
              </h3>
              <p className="text-slate-700 leading-relaxed">
                A technical violation involves an alleged failure to follow a
                probation condition that is not itself a new felony,
                misdemeanor, or criminal traffic offense.
              </p>
              <p className="text-slate-900 font-semibold">Examples include:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                {technicalExamples.map((ex) => (
                  <li key={ex}>{ex}</li>
                ))}
              </ul>
              <p className="text-slate-700 leading-relaxed">
                Florida law provides an alternative sanctioning program for
                certain eligible technical violations. Depending on the
                violation, risk level, supervision history, and statutory
                eligibility requirements, an alternative sanction may be
                available instead of a traditional violation proceeding.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                2. New-Law Violations
              </h3>
              <p className="text-slate-700 leading-relaxed">
                A new-law violation occurs when someone on probation is accused
                of committing another criminal offense.
              </p>
              <p className="text-slate-900 font-semibold">Examples include:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li>DUI or driving under the influence.</li>
                <li>Drug possession or distribution.</li>
                <li>
                  <Link
                    href="/theft-lawyer-tampa"
                    className="font-semibold text-[#8A6516] underline hover:text-[#6D4E0D]"
                  >
                    Theft
                  </Link>{" "}
                  or shoplifting.
                </li>
                <li>
                  Battery or{" "}
                  <Link
                    href="/assault-lawyer-tampa"
                    className="font-semibold text-[#8A6516] underline hover:text-[#6D4E0D]"
                  >
                    assault
                  </Link>
                  .
                </li>
                <li>Burglary or trespassing.</li>
                <li>
                  <Link
                    href="/domestic-violence-defense-lawyer-tampa"
                    className="font-semibold text-[#8A6516] underline hover:text-[#6D4E0D]"
                  >
                    Domestic violence-related offenses
                  </Link>
                  .
                </li>
                <li>
                  Knowingly driving with a suspended or revoked license.
                </li>
              </ul>
              <p className="text-slate-700 leading-relaxed">
                A new criminal charge can create two separate legal problems.
                You may have to defend against the new criminal allegation while
                also responding to the probation violation.
              </p>
              <p className="text-slate-700 leading-relaxed">
                An arrest or new charge does not automatically establish that
                you violated probation. The facts and evidence must still be
                examined under the applicable legal standards.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                3. Absconding From Probation
              </h3>
              <p className="text-slate-700 leading-relaxed">
                Absconding generally involves deliberately avoiding supervision
                or making yourself unavailable to your probation officer.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Examples may include repeatedly failing to report, leaving an
                approved area without permission, or concealing your whereabouts
                to avoid supervision.
              </p>
              <p className="text-slate-700 leading-relaxed">
                The court may consider the circumstances behind the alleged
                conduct, including whether you actually intended to avoid
                supervision or whether a misunderstanding or other situation
                caused the missed contact.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                4. Violations Involving Financial Obligations
              </h3>
              <p className="text-slate-700 leading-relaxed">
                Failure to pay court-ordered fines, costs, or restitution may
                also lead to a probation violation allegation.
              </p>
              <p className="text-slate-700 leading-relaxed">
                However, Florida law recognizes that an inability to pay is
                different from a willful refusal to pay. Your financial
                circumstances, income, employment history, and ability to meet
                the payment requirements may matter when the court evaluates the
                allegation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
