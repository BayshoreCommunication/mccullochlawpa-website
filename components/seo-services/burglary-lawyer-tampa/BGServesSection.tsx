"use client";

import React from "react";
import Image from "next/image";
import { FaShieldAlt, FaBalanceScale, FaCheckCircle } from "react-icons/fa";

const criminalDefenseItems = [
  "Burglary and Trespass",
  "Assault",
  "Battery",
  "Robbery",
  "Theft Crimes",
  "Stalking",
  "Arson and Criminal Mischief",
  "Domestic Abuse",
  "Drug Crimes",
  "DUI",
  "Felonies / Probation",
  "Fraud",
  "Homicide / Attempted Homicide",
  "Injunctions",
  "Juvenile Crimes",
  "Misdemeanors",
  "Seal / Expunge",
  "Sex Crimes",
  "Violation of Probation",
  "Weapons and Firearms Charges",
  "Driving with a Suspended or Revoked License",
  "Vehicular Manslaughter",
  "Speeding and High Speed Violations",
];

const personalInjuryItems = [
  "Auto Accident",
  "Bicycle Accident",
  "Slip, Trip and Fall",
  "Truck Accidents",
  "Motorcycle Accidents",
  "Uber, UberEats and Lyft Accidents",
  "Premises Liability",
  "Medical Malpractice",
  "Products Liability",
  "Wrongful Death",
  "Fatal Accidents",
  "Dog Bites",
];

export default function BGServesSection() {
  return (
    <section className="w-full bg-[#081524] py-12 md:py-20 text-white relative overflow-hidden">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto mb-12">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-white leading-tight tracking-tight">
              Cases McCulloch Law Handles Across Tampa, Florida
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full" />
            <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed">
              McCulloch Law represents clients across Tampa in both personal
              injury and criminal defense.
            </p>
          </div>

          <div className="lg:col-span-6 relative h-[220px] sm:h-[260px] rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
            <Image
              src="/images/seo-services/burglary-lawyer-tampa/tampa-bay-skyline-burglary-defense-services-banner-fl.webp"
              alt="Tampa Bay skyline representing burglary criminal defense and personal injury cases at McCulloch Law"
              title="Tampa Bay Skyline Burglary Defense Services Banner FL"
              data-description="McCulloch Law, P.A. represents clients across Tampa and Hillsborough County in burglary, criminal defense, and personal injury legal matters."
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081524]/70 via-transparent to-transparent" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          <div className="lg:col-span-7 bg-[#0c1a29] rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center text-primary">
                <FaBalanceScale className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white">Criminal Defense</h3>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {criminalDefenseItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-slate-300 text-sm sm:text-base"
                >
                  <FaCheckCircle className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#0c1a29] rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center text-primary">
                <FaShieldAlt className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white">Personal Injury</h3>
            </div>
            <ul className="space-y-2.5">
              {personalInjuryItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-slate-300 text-sm sm:text-base"
                >
                  <FaCheckCircle className="w-4 h-4 text-primary shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
