"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCheckCircle, FaShieldAlt } from "react-icons/fa";

const discussionPoints = [
  "The criminal mischief charge and the circumstances surrounding it.",
  "The possible misdemeanor or felony classification.",
  "The evidence that may affect the prosecution's case.",
  "Potential defenses and legal options.",
  "The next steps in the criminal court process.",
];

export default function CMWhyChooseSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight mb-3">
            Why Choose McCulloch Law, P.A. for a Criminal Mischief Charge in
            Tampa?
          </h2>
          <div className="flex items-center justify-center gap-3 mt-2">
            <div className="w-12 sm:w-16 h-[2px] bg-primary/50 rounded-full" />
            <div className="w-8 h-8 rounded-full border border-primary/60 bg-primary/10 flex items-center justify-center text-[#8A6516] shadow-sm">
              <FaShieldAlt className="w-4 h-4" />
            </div>
            <div className="w-12 sm:w-16 h-[2px] bg-primary/40 rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          {/* IMAGE COLUMN */}
          <div className="lg:col-span-5 relative min-h-[360px] sm:min-h-[440px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-900">
            <Image
              src="/images/seo-services/criminal-mischief-lawyer-tampa/experienced-tampa-criminal-mischief-lawyer-mcculloch.webp"
              alt="Experienced Tampa criminal mischief lawyer Drew McCulloch providing dedicated property damage defense"
              title="Experienced Tampa Criminal Mischief Lawyer McCulloch"
              data-description="Former Hillsborough County Assistant State Attorney Drew McCulloch brings over 100 jury trials to defending criminal mischief charges across Tampa Bay."
              fill
              className="object-cover object-top hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          </div>

          {/* CONTENT COLUMN */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
            <p>
              Born and raised in Tampa, Drew McCulloch brings experience from
              both sides of the criminal justice system to his work as a{" "}
              <Link
                href="/criminal-defense-lawyer-tampa-fl"
                className="font-semibold text-[#8A6516] underline hover:text-[#6D4E0D] transition-colors"
              >
                criminal defense attorney
              </Link>
              .
            </p>
            <p>
              Before opening McCulloch Law, P.A. in 2014, Drew McCulloch served
              as an Assistant State Attorney at the Hillsborough County State
              Attorney’s Office from 2010 to 2014. During his prosecutorial
              tenure, he selected more than 75 juries and tried over 100 cases
              to verdict. Since beginning his legal career in 2010, he has
              handled thousands of criminal matters and participated in hundreds
              of trials across Florida state courts and the U.S. District Court
              for the Middle District of Florida.
            </p>
            <p>
              A graduate of the University of Florida Fredric G. Levin College
              of Law, Drew remains active in the local legal community,
              including past service as an officer and director on the
              Hillsborough County Bar Association&apos;s Young Lawyers Division
              Board of Directors.
            </p>
            <p>
              Drew understands how criminal cases move through the local court
              system. His experience includes work with the Hillsborough County
              State Attorney&apos;s Office and internships with state and
              federal judges in Tampa.
            </p>
            <p className="font-semibold text-slate-900 pt-2">
              When you contact McCulloch Law, P.A., you can discuss:
            </p>

            <ul className="space-y-2.5">
              {discussionPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <FaCheckCircle className="w-4 h-4 text-[#8A6516] shrink-0 mt-1" />
                  <strong className="font-bold text-slate-900">{point}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
