import React from "react";
import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";

const penalties = [
  {
    title: "1. Additional Probation Conditions",
    body: "The court may require you to follow additional conditions, such as more frequent reporting, counseling, drug testing, or other supervision requirements.",
  },
  {
    title: "2. Extended or Modified Supervision",
    body: "The judge may modify the terms of supervision or impose another lawful term of probation, subject to statutory limits and the original sentence.",
  },
  {
    title: "3. Jail Time",
    body: "This is especially true when your violation is a technical one that qualifies for other penalties instead. However, a judge can order you to serve time in county jail in one of two ways. The first way is to revoke your misdemeanor probation. If the judge does this, you could face up to the maximum jail sentence allowed by law for the original offense, minus credit for any time you have already served. The second way is to change your supervision so that jail time becomes a special condition of staying on probation.",
  },
  {
    title: "4. Prison Sentence",
    body: "If the original crime was a felony, your probation can be revoked. If it is, you could be sent to state prison for up to the longest sentence allowed for the original charge. Also, when felony probation is revoked, you get added points on your Criminal Punishment Code (CPC) scoresheet. These are called community sanction violation points.",
  },
  {
    title: "5. Loss of Certain Benefits",
    body: "A probation violation can take away important legal benefits that come with successful supervision. If the court first granted you a withhold of adjudication and then revokes your probation, the court must formally find you guilty. This permanently turns the withhold into a criminal conviction on your record. A violation can also make you ineligible for early ending of probation, changes to your sentence, or later relief that seals your record.",
  },
];

const evidenceRecords = [
  {
    label: "Probation appointment records:",
    text: "Keep appointment notices, confirmation messages, and communications with your probation officer.",
  },
  {
    label: "Employment records:",
    text: "Save work schedules, timecards, pay stubs, and employer communications if work obligations affected your ability to report.",
  },
  {
    label: "Medical records:",
    text: "Preserve relevant medical documents if an illness, injury, or emergency prevented you from meeting a condition.",
  },
  {
    label: "Drug and alcohol testing records:",
    text: "Keep available test results, laboratory reports, prescriptions, and treatment records.",
  },
  {
    label: "Payment receipts:",
    text: "Save proof of restitution, court costs, fines, or other required payments.",
  },
  {
    label: "Travel documentation:",
    text: "Keep approved travel requests, permission records, and relevant travel dates.",
  },
  {
    label: "Electronic communications:",
    text: "Preserve emails, text messages, voicemail messages, and other communications related to your supervision.",
  },
  {
    label: "Community service records:",
    text: "Keep attendance sheets, completion certificates, and confirmation from the organization where you performed service.",
  },
];

export function VOPPenaltiesSection() {
  return (
    <section className="w-full bg-white py-12 md:py-16 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              What Penalties Can You Face for a Probation Violation in Tampa?
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Under Florida Statute § 948.06, a judge usually has the choice to
              revoke, change, or keep your probation after hearing about an
              alleged violation. However, some legal labels limit this choice.
            </p>
            <p className="text-slate-900 font-semibold text-base sm:text-lg">
              Possible consequences of a probation violation:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {penalties.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-3"
              >
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function VOPEvidenceSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-16 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              What Evidence Should You Preserve After a Probation Violation
              Allegation?
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              You should preserve documents and records that explain what
              happened and whether you complied with your probation conditions.
              The right evidence may help address inaccurate allegations,
              explain missed requirements, or challenge the state&apos;s
              account.
            </p>
            <p className="text-slate-900 font-semibold text-base">
              Depending on the allegation, useful records may include:
            </p>
            <div className="space-y-3">
              {evidenceRecords.map((record) => (
                <div
                  key={record.label}
                  className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 p-4"
                >
                  <FaCheckCircle
                    className="w-5 h-5 text-[#8A6516] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    <span className="font-bold text-slate-900">
                      {record.label}
                    </span>{" "}
                    {record.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative w-full aspect-square max-w-[460px] mx-auto rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-white">
              <Image
                src="/images/seo-services/violation-of-probation-lawyer-tampa/florida-probation-violation-evidence-records-review.webp"
                alt="Legal defense records and evidence folder for reviewing Florida probation violation allegations in Tampa"
                title="Florida Probation Violation Evidence Records Review FL"
                data-description="Organizing probation appointment notices, payment receipts, medical records, and electronic communications helps challenge Florida probation violation allegations."
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 460px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
