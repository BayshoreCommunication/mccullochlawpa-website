"use client";

import React from "react";
import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";

const evidenceItems = [
  {
    label: "Receipts and payment records:",
    detail:
      "Keep store receipts, bank statements, credit card transactions, and electronic payment confirmations.",
  },
  {
    label: "Surveillance footage:",
    detail:
      "Identify available store, parking lot, workplace, or nearby security recordings. Ask your attorney to address preservation promptly because some systems automatically overwrite footage.",
  },
  {
    label: "Text messages and emails:",
    detail:
      "Preserve communications about ownership, permission, purchases, returns, borrowing, or financial transactions.",
  },
  {
    label: "Witness information:",
    detail:
      "Record the names and contact details of people who witnessed the event or can explain the circumstances.",
  },
  {
    label: "Ownership documents:",
    detail:
      "Keep purchase receipts, invoices, bills of sale, registration documents, and agreements showing who owned or had permission to use the property.",
  },
  {
    label: "Workplace records:",
    detail:
      "For employee theft allegations, retain any schedules, communications, or other records already lawfully in your possession, and identify internal employer records. Such as inventory logs, register records, and transaction histories so your attorney can request their preservation or production.",
  },
  {
    label: "Photographs and videos:",
    detail:
      "Keep original files that may establish the condition, location, or identity of the property.",
  },
];

export default function TLEvidenceSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
          <div className="lg:col-span-5 relative min-h-[320px] sm:min-h-[420px] rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900">
            <Image
              src="/images/seo-services/theft-lawyer-tampa/tampa-theft-charges-evidence-preservation-defense-fl.webp"
              alt="Preserving store receipts, surveillance recordings, and ownership documents for Tampa theft defense"
              title="Tampa Theft Charges Evidence Preservation Defense FL"
              data-description="Key evidence to preserve after a Tampa theft accusation including payment receipts, security camera footage, messages, witness contacts, and ownership records."
              fill
              className="object-cover object-center hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight tracking-tight">
              Which Evidence Should You Preserve After a Theft Accusation?
            </h2>

            <div className="w-16 h-[3px] bg-primary rounded-full" />

            <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed">
              Preserve anything that may explain what happened, establish
              ownership or permission, challenge the alleged value, or identify
              weaknesses in the investigation.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              The evidence needed depends on the accusation. A shoplifting case
              may rely heavily on surveillance footage and transaction records,
              while an employee theft investigation may involve inventory
              reports, accounting documents, and workplace communications.
            </p>
            <p className="text-slate-800 font-semibold text-sm sm:text-base">
              Consider preserving:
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
