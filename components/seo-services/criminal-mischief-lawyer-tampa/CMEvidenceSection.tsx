"use client";

import React from "react";
import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";

const evidenceItems = [
  {
    label: "Photographs and videos:",
    detail: "Images showing the property before or after the alleged incident.",
  },
  {
    label: "Security camera footage:",
    detail:
      "Recordings from homes, businesses, parking lots or nearby buildings.",
  },
  {
    label: "Text messages and emails:",
    detail:
      "Communications that may establish the context of a disagreement or explain what happened.",
  },
  {
    label: "Witness information:",
    detail:
      "Names and contact details of people who saw the incident or have relevant information.",
  },
  {
    label: "Receipts and repair estimates:",
    detail:
      "Documents that may help establish the property's condition or the actual cost of repairs.",
  },
  {
    label: "Ownership or permission records:",
    detail:
      "Documents or communications that may clarify who owned the property or whether you had permission to use or modify it.",
  },
  {
    label: "Location records:",
    detail:
      "Relevant photographs, timestamps or other records that may help establish where you were.",
  },
];

export default function CMEvidenceSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
          {/* IMAGE COLUMN */}
          <div className="lg:col-span-5 relative min-h-[320px] sm:min-h-[420px] rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900">
            <Image
              src="/images/seo-services/criminal-mischief-lawyer-tampa/criminal-mischief-evidence-preservation-tampa-court.webp"
              alt="Preserving photographs, surveillance footage, and repair estimates for Tampa criminal mischief defense"
              title="Criminal Mischief Evidence Preservation Tampa Court"
              data-description="Guide to preserving key evidence including security video, photos, messages, witness contacts, and repair estimates after a criminal mischief accusation in Tampa."
              fill
              className="object-cover object-center hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>

          {/* CONTENT COLUMN */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight tracking-tight">
              What Evidence Should You Preserve After a Criminal Mischief
              Accusation?
            </h2>

            <div className="w-16 h-[3px] bg-primary rounded-full" />

            <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed">
              Evidence can influence how prosecutors evaluate a criminal
              mischief case. If you are under investigation or have been
              charged, preserve relevant information and avoid altering or
              deleting anything that may relate to the incident.
            </p>

            <p className="text-slate-800 font-semibold text-sm sm:text-base">
              Depending on the allegations, useful evidence may include:
            </p>

            <ul className="space-y-3">
              {evidenceItems.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80"
                >
                  <FaCheckCircle className="w-5 h-5 text-[#8A6516] shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    <strong className="font-bold text-slate-900">
                      {item.label}
                    </strong>{" "}
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
