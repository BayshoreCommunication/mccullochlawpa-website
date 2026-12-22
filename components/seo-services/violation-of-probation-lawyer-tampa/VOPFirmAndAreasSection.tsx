import React from "react";
import Image from "next/image";
import { FaBalanceScale, FaCheckCircle } from "react-icons/fa";

const whyChooseItems = [
  {
    title: "Insight From a Former Prosecutor",
    body: "Drew McCulloch previously served as an Assistant State Attorney in Tampa, where he focused on jury trial litigation. He selected more than 75 juries and tried over 100 cases to verdict during that period. His prosecutorial background gives him insight into how the State approaches criminal cases and presents allegations in court. You benefit from having a defense attorney who understands both sides of criminal proceedings.",
  },
  {
    title: "Familiarity With Tampa and Its Legal Community",
    body: "Drew was born and raised in Tampa and established McCulloch Law, P.A. here in 2014. His education, professional background, and legal experience are rooted in the Tampa area. If your probation violation case involves Hillsborough County proceedings, you have a local attorney familiar with the area where your case is being handled.",
  },
  {
    title: "Extensive Criminal Trial Background",
    body: "Since 2010, Drew has handled thousands of criminal matters and hundreds of trials across Florida state courts and the U.S. District Court for the Middle District of Florida. His background extends beyond routine criminal proceedings and includes substantial courtroom experience. This matters when a probation violation allegation is disputed and your freedom may depend on the court's decision.",
  },
  {
    title: "Direct Communication About Your Case",
    body: "You deserve to understand what is happening with your probation violation case, what decisions you may need to make, and what legal consequences you could face. We explain the issues in straightforward language and discuss your available options rather than leaving you uncertain about the next steps.",
  },
  {
    title: "Access to Legal Help When You Need It",
    body: "Probation violation concerns can arise unexpectedly, including after a warrant is issued or an arrest occurs. McCulloch Law is available 24/7, and we offer a free initial consultation. You can contact the firm to discuss your situation and determine how to move forward.",
  },
];

const apartRows = [
  { keyArea: "Legal Background", whatYouGet: "Former Tampa Assistant State Attorney" },
  { keyArea: "Criminal Experience", whatYouGet: "Thousands of Criminal Matters Since 2010" },
  { keyArea: "Trial Experience", whatYouGet: "Hundreds of Trials" },
  { keyArea: "Local Presence", whatYouGet: "Tampa-Based Law Firm Since 2014" },
  { keyArea: "Availability", whatYouGet: "24/7" },
  { keyArea: "Initial Consultation", whatYouGet: "Free" },
];

const criminalDefenseCases = [
  "Assault",
  "Battery",
  "Stalking",
  "Arson and Criminal Mischief",
  "Domestic Abuse",
  "Drug Crimes",
  "DUI",
  "Felonies",
  "Fraud",
  "Homicide and Attempted Homicide",
  "Injunctions",
  "Burglary and Trespass",
  "Juvenile Crimes",
  "Misdemeanors",
  "Robbery",
  "Theft Crimes",
  "Criminal Record Sealing and Expungement",
  "Sex Crimes",
  "Violation of Probation",
  "Weapons and Firearms Charges",
  "Driving With a Suspended or Revoked License",
  "Vehicular Manslaughter",
  "Speeding and High-Speed Violations",
];

const personalInjuryCases = [
  "Auto Accidents",
  "Bicycle Accidents",
  "Slip, Trip, and Fall Accidents",
  "Truck Accidents",
  "Motorcycle Accidents",
  "Uber, Uber Eats, and Lyft Accidents",
  "Premises Liability",
  "Medical Malpractice",
  "Products Liability",
  "Wrongful Death or Fatal Accidents",
  "Dog Bites",
];

export function VOPWhyChooseSection() {
  return (
    <section className="w-full bg-white py-12 md:py-16 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Why Choose Our Tampa Probation Violation Defense Firm?
              </h2>
              <div className="w-20 h-[3px] bg-primary rounded-full" />
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                A probation violation can put your freedom, employment, family
                responsibilities, and future at risk. You need an attorney who
                understands Florida criminal proceedings and can examine the
                prosecution&apos;s position from both legal and practical
                perspectives. So why us:
              </p>
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                <Image
                  src="/images/seo-services/violation-of-probation-lawyer-tampa/tampa-probation-violation-lawyer-drew-mcculloch-esq.webp"
                  alt="Attorney Drew McCulloch former Tampa Assistant State Attorney defending Florida VOP cases in courtrooms"
                  title="Tampa Probation Violation Lawyer Drew McCulloch Law PA"
                  data-description="Former Tampa Assistant State Attorney Drew McCulloch brings extensive criminal trial experience to defending violation of probation cases across Greater Tampa Bay."
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {whyChooseItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-2"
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
      </div>
    </section>
  );
}

export function VOPApartSection() {
  return (
    <section className="w-full bg-slate-50 py-12 md:py-16 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-3">
            What Sets McCulloch Law Apart From Other Tampa Criminal Defense
            Firms?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            Choosing a violation of probation lawyer tampa requires more than
            finding someone who handles criminal charges. You need to understand
            how the attorney approaches the violation allegation, reviews the
            evidence, and prepares for court.
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-12 sm:w-16 h-[2px] bg-primary/50 rounded-full" />
            <div className="w-8 h-8 rounded-full border border-primary/60 bg-primary/10 flex items-center justify-center text-[#8A6516]">
              <FaBalanceScale className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="w-12 sm:w-16 h-[2px] bg-primary/40 rounded-full" />
          </div>
        </div>

        <div className="max-w-4xl mx-auto overflow-x-auto">
          <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
            <thead>
              <tr className="bg-[#081524] text-white">
                <th
                  scope="col"
                  className="py-4 px-6 text-sm sm:text-base font-bold uppercase tracking-wider w-1/3"
                >
                  Key Area
                </th>
                <th
                  scope="col"
                  className="py-4 px-6 text-sm sm:text-base font-bold uppercase tracking-wider text-primary w-2/3"
                >
                  What You Get
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {apartRows.map((row, idx) => (
                <tr
                  key={row.keyArea}
                  className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}
                >
                  <td className="py-4 px-6 text-sm sm:text-base font-bold text-slate-900">
                    {row.keyArea}
                  </td>
                  <td className="py-4 px-6 text-sm sm:text-base text-slate-700">
                    {row.whatYouGet}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function VOPPracticeAreasSection() {
  return (
    <section className="w-full bg-white py-12 md:py-16 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Criminal Defense and Personal Injury Cases McCulloch Law Handles
                Across Tampa, Florida
              </h2>
              <div className="w-20 h-[3px] bg-primary rounded-full" />
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                McCulloch Law, P.A. represents clients throughout Tampa and the
                Greater Tampa Bay Area in criminal defense and personal injury
                matters.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative w-full h-[220px] sm:h-[260px] rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                <Image
                  src="/images/seo-services/violation-of-probation-lawyer-tampa/tampa-bay-criminal-defense-probation-services-image.webp"
                  alt="Tampa Bay skyline representing criminal defense and probation violation legal services across Tampa, FL"
                  title="Tampa Bay Criminal Defense Probation Services Banner FL"
                  data-description="McCulloch Law, P.A. represents clients throughout Tampa and the Greater Tampa Bay Area in criminal defense, violation of probation, and personal injury cases."
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 shadow-sm">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5">
                Criminal Defense
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {criminalDefenseCases.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                  >
                    <FaCheckCircle
                      className="w-4 h-4 text-[#8A6516] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 shadow-sm">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5">
                Personal Injury
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {personalInjuryCases.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                  >
                    <FaCheckCircle
                      className="w-4 h-4 text-[#8A6516] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
