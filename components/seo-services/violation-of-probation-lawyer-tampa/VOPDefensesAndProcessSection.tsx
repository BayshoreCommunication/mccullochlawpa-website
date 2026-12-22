import React from "react";

const defenses = [
  {
    title: "The Alleged Violation Was Not Willful or Substantial",
    paragraphs: [
      "A missed appointment or incomplete requirement does not necessarily establish a willful and substantial violation. We examine whether the circumstances show a deliberate failure to comply.",
      "For example, a medical emergency, transportation problem, or other serious circumstance may help explain why you missed an appointment.",
    ],
  },
  {
    title: "The State Cannot Support the Allegation With Sufficient Evidence",
    paragraphs: [
      "The prosecution must present evidence supporting the alleged violation. We examine probation records, officer reports, test results, witness statements, and other available documentation.",
      "A violation cannot be established simply because someone makes an unsupported accusation.",
    ],
  },
  {
    title: "You Did Not Violate the Specific Probation Condition",
    paragraphs: [
      "We review the original probation order and compare its terms with the alleged conduct. If the state misinterpreted a condition or accused you of conduct that does not violate the order, that issue may form part of your defense.",
    ],
  },
  {
    title: "The Allegation Involves a Mistaken or Inaccurate Report",
    paragraphs: [
      "Administrative mistakes, incorrect reporting dates, incomplete records, and misunderstandings can affect probation violation allegations.",
      "We examine whether the probation officer's report accurately reflects your actions and supervision history.",
    ],
  },
  {
    title: "You Were Unable to Meet a Financial Condition",
    paragraphs: [
      "If the allegation involves unpaid court costs, fines, or restitution, your actual ability to pay may be important.",
      "Florida law separates two things: not being able to pay, and refusing to pay. Before a court can jail someone for not paying, the court must hold an ability-to-pay hearing. The court must also state clearly that the failure to pay was willful. In making this decision, the court looks at evidence such as income, expenses, job problems, and financial hardship.",
    ],
  },
  {
    title: "The Allegation Involves a New Criminal Charge",
    paragraphs: [
      "If you are accused of committing a new offense, we examine the new criminal case and the evidence supporting the allegation. The defense may involve challenging witness accounts, questioning identification, or examining the legality and reliability of evidence.",
      'Being arrested for a new crime does not prove you are guilty of that crime. However, a probation violation is decided using a lower standard of proof, called "preponderance of the evidence." This means the evidence only has to show that a violation is more likely than not. So a court may find that you violated probation even if you were never convicted. This can happen while the new charge is still pending, after it is dismissed, or when you are found not guilty (acquitted).',
    ],
  },
];

const processSteps = [
  {
    title: "1. A Violation Is Reported",
    paragraphs: [
      "A probation officer or another authorized person may report an alleged failure to comply with probation conditions.",
      "The report may lead to an affidavit of violation, a warrant, a warrantless arrest in circumstances authorized by law, or another procedure permitted under Florida Statute § 948.06.",
    ],
  },
  {
    title: "2. A VOP Warrant May Be Issued",
    paragraphs: [
      "A judge may issue a violation of probation warrant based on the facts presented in an affidavit or other information permitted by law.",
      "If a warrant has been issued, law enforcement may arrest you and bring you before the court.",
    ],
  },
  {
    title: "3. You Attend a First Appearance Hearing",
    paragraphs: [
      "After an arrest, you may appear before a judge for a first appearance hearing. The court informs you of the allegation and addresses the next steps.",
      "Courts often issue no-bond warrants, which means you may be held without bail. Depending on your original offense and the alleged violation, a judge has wide freedom to order a no-bond hold. In some cases, state law requires no-bond detention until a judge decides whether you are a danger to the community. This applies to people classified as Violent Felony Offenders of Special Concern (VFOSCs).",
    ],
  },
  {
    title: "4. You Review the Allegations With Your Attorney",
    paragraphs: [
      "Your attorney reviews the violation affidavit, probation conditions, available evidence, and relevant court records.",
      "This review helps identify whether the allegation is supported, whether the reported conduct was willful, and which legal options may be available.",
    ],
  },
  {
    title: "5. You Attend the Violation of Probation Hearing",
    paragraphs: [
      "If you contest the allegation, the court may schedule a VOP hearing.",
      "Unlike a standard criminal trial, a probation violation hearing is decided by a judge, not a jury. The state must prove the alleged violation under the standard of proof that applies to these hearings. Florida probation violation hearings also follow relaxed rules of evidence.",
      "Hearsay is generally allowed which means statements made outside court, such as probation officer reports or certain lab results, given without live witness testimony. However, you cannot lose probation based on hearsay alone. The state must back up any hearsay with independent evidence that is not hearsay.",
      "Your attorney may challenge the state's evidence, question witnesses, present relevant records, and argue why the court should not revoke your probation.",
    ],
  },
  {
    title: "6. The Judge Decides What Happens Next",
    paragraphs: [
      "After considering the evidence, the judge may dismiss the violation allegation, continue probation, modify its conditions, or revoke supervision.",
      "If the court finds a violation, the appropriate outcome depends on the original sentence, statutory requirements, and the circumstances of the case.",
    ],
  },
];

export function VOPDefensesSection() {
  return (
    <section className="w-full bg-white py-12 md:py-16 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              What Defenses Can You Raise Against a Probation Violation in
              Florida?
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Florida generally requires the state to prove a willful and
              substantial violation by a preponderance of the evidence. This is
              a lower standard than proof beyond a reasonable doubt in a
              criminal trial. The appropriate defense depends on the probation
              order, the alleged conduct, and the available evidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {defenses.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-3"
              >
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                {item.paragraphs.map((p) => (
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

export function VOPProcessSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-16 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              What Happens During a Florida Probation Violation Case?
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              After a probation violation arrest, you may be taken into custody
              and brought before a judge. The next steps depend on the alleged
              violation, whether it involves a new criminal offense, and which
              court has jurisdiction over your probation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {processSteps.map((step) => (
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

          <div className="mt-8 rounded-2xl border-l-4 border-primary bg-[#0B1B2D] p-6 text-white shadow-md">
            <p className="text-sm sm:text-base leading-relaxed">
              Important: Do not ignore a VOP warrant or assume that the issue
              will disappear when your original probation term approaches its
              end. Florida law provides for tolling of the probation period in
              specified violation proceedings.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
