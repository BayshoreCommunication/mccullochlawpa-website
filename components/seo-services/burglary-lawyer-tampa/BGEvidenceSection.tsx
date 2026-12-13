"use client";

import React from "react";
import Image from "next/image";
import { FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

const evidenceItems = [
  {
    title: "Security Camera and Surveillance Footage",
    detail:
      "Camera footage can show what happened. This includes footage from homes, apartment buildings, parking garages, stores, offices, and nearby businesses. It may show what happened before, during, and after the alleged incident. Footage may also help show that a person was somewhere else. It may also show that a person did not enter the property as described.",
  },
  {
    title: "Text Messages and Other Communications",
    detail:
      "Text messages, emails, call logs, and social media chats may help show whether someone let you enter a property or invited you to be there. Keep the original conversations. Do not rely only on selected screenshots.",
  },
  {
    title: "Property Ownership and Access Records",
    detail:
      "Documents can help explain why someone was at a certain place. These include proof of ownership, rental agreements, visitor permissions, access cards, and entry logs. These records can matter in cases involving roommates, former partners, tenants, landlords, employees, or business visitors.",
  },
  {
    title: "GPS and Location Records",
    detail:
      "Phone location records, vehicle GPS information, and other available location data may help show where you were at a certain time. Do not change or delete this information.",
  },
  {
    title: "Witness Information",
    detail:
      "Names and contact details of people who saw the incident or know about your permission to enter may be important. Write down what you remember about the witnesses. Share their names and contact details with your attorney. Do not contact them yourself.",
  },
  {
    title: "Photographs and Physical Evidence",
    detail:
      "Photos of doors, windows, locks, damaged property, and the area around them can help show the condition of the property. Physical evidence can also be part of the investigation. This includes things like fingerprints, DNA, clothing, and tools.",
  },
];

export default function BGEvidenceSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div className="relative w-full aspect-square rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900">
              <Image
                src="/images/seo-services/burglary-lawyer-tampa/tampa-burglary-charges-evidence-preservation-defense.webp"
                alt="Preserving surveillance footage, access records, and GPS data for Tampa burglary criminal defense"
                title="Tampa Burglary Charges Evidence Preservation Defense"
                data-description="Essential evidence to preserve after a burglary accusation in Tampa including security camera video, messages, access logs, GPS records, and witness details."
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>

            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-5 space-y-2 text-slate-800 text-sm leading-relaxed">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <FaExclamationTriangle className="w-4 h-4 text-[#8A6516] shrink-0" />
                <span>Important Warning!!</span>
              </div>
              <p>
                Never go back onto the property. Do not touch or move physical
                items. Do not take someone else&apos;s records. Do not access
                private security systems yourself. Trying to gather evidence on
                your own can lead to new trespassing or evidence-tampering
                charges. It can also break a court-ordered stay-away condition.
                Leave scene access and physical evidence collection to your
                defense attorney or law enforcement.
              </p>
              <p className="font-bold text-slate-900 pt-1">
                Disclaimer: This section gives general legal information. It is
                not formal legal advice. It does not create an attorney-client
                relationship.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight tracking-tight">
              Which Evidence Should You Preserve After a Burglary Accusation?
            </h2>

            <div className="w-16 h-[3px] bg-primary rounded-full" />

            <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed">
              Keep anything that shows where you were, why you entered a
              property, whether you had permission, and what happened during the
              alleged incident. Evidence can disappear quickly. Businesses,
              apartment communities, and private property owners often use
              security cameras. These cameras automatically write over old
              recordings.
            </p>

            <div className="space-y-4">
              {evidenceItems.map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2"
                >
                  <div className="flex items-start gap-3">
                    <FaCheckCircle className="w-5 h-5 text-[#8A6516] shrink-0 mt-0.5" />
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed pl-8">
                    {item.detail}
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
