"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaBalanceScale,
  FaShieldAlt,
  FaMapMarkerAlt,
  FaFileAlt,
} from "react-icons/fa";

const INLINE_LINK_CLASS =
  "font-semibold text-[#8A6516] underline hover:text-[#6D4E0D] transition-colors";

const reasons = [
  {
    id: "experience-both-sides",
    title: "Experience on Both Sides of Criminal Cases",
    icon: <FaBalanceScale className="w-4 h-4" />,
    description:
      "Attorney Drew McCulloch used to work as an Assistant State Attorney in Tampa. During that time, he focused on jury trials. He tried over 100 cases to verdict. A verdict is the final decision in a trial. That experience gives him direct knowledge. He knows how prosecutors prepare cases, judge evidence, and present arguments in court.",
  },
  {
    id: "focus-criminal-defense",
    title: "Focus on Criminal Defense",
    icon: <FaShieldAlt className="w-4 h-4" />,
    description: (
      <>
        Our practice handles criminal defense cases. These include burglary,{" "}
        <Link href="/theft-lawyer-tampa" className={INLINE_LINK_CLASS}>
          theft
        </Link>
        , robbery, assault,{" "}
        <Link href="/tampa-drug-crimes-lawyer" className={INLINE_LINK_CLASS}>
          drug crimes
        </Link>
        , DUI, and other felony and misdemeanor charges. We know that each
        charge has its own legal elements. These are the parts the prosecution
        must prove. Our approach focuses on the specific accusation. We do not
        use the same defense strategy for every case.
      </>
    ),
  },
  {
    id: "local-tampa-background",
    title: "Local Tampa Background",
    icon: <FaMapMarkerAlt className="w-4 h-4" />,
    description:
      "Drew was born and raised in Tampa. He went to Tampa Preparatory High School. Later, he graduated from New College of Florida in Sarasota. He also finished legal internships in Tampa during law school. These included work with state and federal judges. They also included work with the Hillsborough County State Attorney's Office.",
  },
  {
    id: "direct-review",
    title: "Direct Review of Your Case",
    icon: <FaFileAlt className="w-4 h-4" />,
    description:
      "We look at the arrest, the evidence, the witness accounts, and the Florida laws that apply. Then we talk about possible defense options. You can talk about your situation with our team during a free first consultation.",
  },
];

export default function BGWhyChooseSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight">
            Why Choose Our Burglary Defense Firm in Tampa?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            A burglary charge can take away your freedom. It can also hurt your
            record, your job, and your future chances. You need a lawyer who
            knows Florida criminal law. You need a burglary lawyer tampa who
            knows how prosecutors build criminal cases. At McCulloch Law, P.A.,
            we bring experience from both sides.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-900">
              <Image
                src="/images/seo-services/burglary-lawyer-tampa/experienced-tampa-burglary-defense-attorney-mcculloch.webp"
                alt="Experienced Tampa burglary defense attorney Drew McCulloch representing clients against felony charges"
                title="Experienced Tampa Burglary Defense Attorney McCulloch"
                data-description="Former Hillsborough County Assistant State Attorney Drew McCulloch brings over 100 jury trials to defending burglary charges across Tampa Bay."
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {reasons.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm group"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-[#8A6516] shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#8A6516] transition-colors mb-1.5">
                      {item.title}
                    </h3>
                    <div className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {item.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
