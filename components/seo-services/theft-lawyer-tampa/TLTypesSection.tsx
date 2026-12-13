"use client";

import React from "react";
import Image from "next/image";
import {
  FaTag,
  FaGavel,
  FaShoppingCart,
  FaBriefcase,
  FaCar,
  FaExchangeAlt,
} from "react-icons/fa";

const theftTypes = [
  {
    id: "petit-theft",
    title: "Petit Theft",
    image:
      "/images/seo-services/theft-lawyer-tampa/florida-petit-theft-misdemeanor-defense-lawyer-tampa.webp",
    imageAlt:
      "Florida petit theft misdemeanor defense lawyer evaluating property value below 750 dollars in Tampa court",
    imageTitle: "Florida Petit Theft Misdemeanor Defense Lawyer Tampa",
    imageDesc:
      "Tampa criminal defense representation for first-degree and second-degree misdemeanor petit theft charges, prior conviction enhancements, and residential property theft.",
    icon: <FaTag className="w-5 h-5 text-primary" />,
    content: (
      <div className="space-y-3">
        <p>
          Petit theft generally involves property valued below $750. Florida
          divides this offense into two degrees.
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong className="font-bold text-white">
              Petit Theft of the Second Degree:
            </strong>{" "}
            Generally involves property valued below $100 and is a
            second-degree misdemeanor.
          </li>
          <li>
            <strong className="font-bold text-white">
              Petit Theft of the First Degree:
            </strong>{" "}
            Generally involves property valued at $100 or more but less than
            $750 and is a first-degree misdemeanor.
          </li>
        </ul>
        <p>
          Previous theft convictions can increase the classification and
          potential penalties. Taking property from a home or its surrounding
          yard (such as a front porch) also changes the normal value rules:
          under current Florida law, stealing property worth $40 or more from a
          dwelling or its unenclosed curtilage is automatically a third-degree
          felony.
        </p>
      </div>
    ),
  },
  {
    id: "grand-theft",
    title: "Grand Theft",
    image:
      "/images/seo-services/theft-lawyer-tampa/tampa-grand-theft-felony-defense-attorney-court-fl.webp",
    imageAlt:
      "Tampa grand theft felony defense attorney challenging property valuation and statutory enhancements in court",
    imageTitle: "Tampa Grand Theft Felony Defense Attorney Court FL",
    imageDesc:
      "Defense attorney handling first-degree, second-degree, and third-degree grand theft felony charges involving property valued at $750 or more across Tampa Bay.",
    icon: <FaGavel className="w-5 h-5 text-primary" />,
    content: (
      <div className="space-y-3">
        <p>
          Grand theft generally involves property valued at $750 or more. It is
          a felony, and the degree depends on the property&apos;s value and
          other statutory circumstances.
        </p>
        <p>Common classifications include:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong className="font-bold text-white">
              Grand Theft of the Third Degree:
            </strong>{" "}
            Generally involves property valued at $750 or more but less than
            $20,000.
          </li>
          <li>
            <strong className="font-bold text-white">
              Grand Theft of the Second Degree:
            </strong>{" "}
            Generally involves property valued at $20,000 or more but less than
            $100,000.
          </li>
          <li>
            <strong className="font-bold text-white">
              Grand Theft of the First Degree:
            </strong>{" "}
            Generally involves property valued at $100,000 or more, or certain
            other circumstances specifically identified by Florida law.
          </li>
        </ul>
        <p>
          Theft involving firearms, motor vehicles, certain emergency equipment,
          and other specially classified property may carry different penalties
          regardless of the ordinary value thresholds.
        </p>
      </div>
    ),
  },
  {
    id: "shoplifting-retail-theft",
    title: "Shoplifting and Retail Theft",
    image:
      "/images/seo-services/theft-lawyer-tampa/tampa-shoplifting-retail-theft-defense-attorney-fl.webp",
    imageAlt:
      "Tampa shoplifting and retail theft defense attorney reviewing store surveillance footage and loss prevention reports",
    imageTitle: "Tampa Shoplifting Retail Theft Defense Attorney FL",
    imageDesc:
      "Experienced Tampa theft lawyer defending retail theft and shoplifting allegations under Florida Statutes 812.014 and 812.015, including felony aggregation claims.",
    icon: <FaShoppingCart className="w-5 h-5 text-primary" />,
    content: (
      <div className="space-y-3">
        <p>
          Single-incident misdemeanor shoplifting is usually prosecuted as petit
          theft under <strong className="font-bold text-white">§ 812.014</strong>
          , while <strong className="font-bold text-white">§ 812.015</strong>{" "}
          defines retail theft, governs merchant detention authority, and
          creates felony charges and enhancements for repeated, coordinated, or
          high-value offenses.
        </p>
        <p>Retail theft allegations may involve:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Taking merchandise without paying.</li>
          <li>
            Concealing merchandise with the intent to deprive the merchant of
            its value.
          </li>
          <li>Removing or changing price tags or product labels.</li>
          <li>Transferring merchandise from one container to another.</li>
          <li>Removing shopping carts from retail premises.</li>
          <li>
            Coordinating theft involving multiple people or retail locations.
          </li>
        </ul>
        <p>
          Retail theft becomes a felony under Florida Statute § 812.015 when a
          person commits three or more qualifying thefts within 120 days (under
          Florida&apos;s expanded aggregation rules).
        </p>
        <p>
          Or acts in concert with five or more others to overwhelm a store&apos;s
          response with harsher felony tiers if social media is used to recruit
          participants. Prosecutors often rely on surveillance footage,
          loss-prevention reports, transaction records, and witness statements
          to prove these patterns.
        </p>
      </div>
    ),
  },
  {
    id: "employee-theft",
    title: "Employee Theft",
    image:
      "/images/seo-services/theft-lawyer-tampa/tampa-employee-theft-workplace-defense-attorney-fl.webp",
    imageAlt:
      "Tampa employee theft workplace defense attorney examining inventory logs and accounting transaction records",
    imageTitle: "Tampa Employee Theft Workplace Defense Attorney FL",
    imageDesc:
      "Tampa criminal defense representation for employee theft accusations involving cash register shortages, inventory discrepancies, credit card use, and expense disputes.",
    icon: <FaBriefcase className="w-5 h-5 text-primary" />,
    content: (
      <div className="space-y-3">
        <p>
          Employee theft allegations can arise when an employer claims that a
          worker took money, merchandise, equipment, inventory, or other
          business property without authorization.
        </p>
        <p>These cases may involve:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Cash register shortages.</li>
          <li>Missing inventory.</li>
          <li>Unauthorized purchases or refunds.</li>
          <li>Company credit card transactions.</li>
          <li>Disputed expense reimbursements.</li>
          <li>Alleged misuse of company equipment.</li>
        </ul>
        <p>
          A financial discrepancy alone does not prove that an employee
          committed theft. The investigation must establish the employee&apos;s
          involvement and the intent required by Florida law.
        </p>
      </div>
    ),
  },
  {
    id: "motor-vehicle-theft",
    title: "Theft of a Motor Vehicle",
    image:
      "/images/seo-services/theft-lawyer-tampa/florida-motor-vehicle-theft-defense-lawyer-tampa-fl.webp",
    imageAlt:
      "Florida motor vehicle theft defense lawyer in Tampa handling grand theft auto and disputed permission claims",
    imageTitle: "Florida Motor Vehicle Theft Defense Lawyer Tampa FL",
    imageDesc:
      "Defense representation in Tampa for motor vehicle theft allegations involving disputed vehicle permission, loan agreements, ownership records, and criminal intent.",
    icon: <FaCar className="w-5 h-5 text-primary" />,
    content: (
      <div className="space-y-3">
        <p>
          Motor vehicle theft allegations involve claims that someone took or
          used another person&apos;s vehicle without legal authorization and
          with the required criminal intent.
        </p>
        <p>
          These cases can involve disputed permission, vehicle ownership, loan
          agreements, family disagreements, or allegations that a vehicle was
          taken after a temporary arrangement ended.
        </p>
        <p>
          Florida law contains specific provisions affecting the classification
          and punishment of motor vehicle theft. The facts and applicable
          statutory provision matter.
        </p>
      </div>
    ),
  },
  {
    id: "dealing-in-stolen-property",
    title: "Dealing in Stolen Property",
    image:
      "/images/seo-services/theft-lawyer-tampa/tampa-dealing-in-stolen-property-defense-lawyer-fl.webp",
    imageAlt:
      "Tampa dealing in stolen property defense lawyer examining pawn records and online marketplace transactions",
    imageTitle: "Tampa Dealing in Stolen Property Defense Lawyer FL",
    imageDesc:
      "Tampa defense attorney fighting first-degree and second-degree felony dealing in stolen property charges under Florida Statute 812.019 involving pawn and online records.",
    icon: <FaExchangeAlt className="w-5 h-5 text-primary" />,
    content: (
      <div className="space-y-3">
        <p>
          Florida Statute § 812.019 addresses dealing in stolen property, which
          involves trafficking in items a person knows or should know were
          stolen.
        </p>
        <p>
          Unlike standard theft, this offense does not depend on the
          property&apos;s dollar value. It is always charged as a second-degree
          felony for trafficking, or a first-degree felony for organizing or
          managing the trafficking.
        </p>
        <p>
          Investigations may involve allegations of buying, selling,
          transferring, or arranging transactions involving stolen goods. These
          cases can also include pawn shop records, online marketplace listings,
          electronic communications, and transaction histories.
        </p>
      </div>
    ),
  },
];

export default function TLTypesSection() {
  return (
    <section className="w-full bg-[#081524] py-12 md:py-20 text-white relative overflow-hidden">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight tracking-tight">
            What Types of Theft Charges Does McCulloch Law Defend?
          </h2>
          <div className="w-20 h-[3px] bg-primary rounded-full" />
          <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            Florida recognizes several theft offenses. The specific charge
            depends on what allegedly happened, the value and type of property,
            the location, and the accused person&apos;s criminal history.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {theftTypes.map((item) => (
            <div
              key={item.id}
              className="bg-[#0c1a29] rounded-3xl overflow-hidden border border-slate-800 hover:border-primary/50 transition-all duration-300 shadow-xl flex flex-col group"
            >
              <div className="relative w-full h-52 sm:h-56 overflow-hidden bg-slate-900">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  title={item.imageTitle}
                  data-description={item.imageDesc}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1a29] via-transparent to-transparent" />
                <div className="absolute bottom-3 left-5 w-10 h-10 rounded-xl bg-[#081524]/90 border border-primary/40 flex items-center justify-center shadow-md">
                  {item.icon}
                </div>
              </div>

              <div className="p-6 sm:p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <div className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {item.content}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
