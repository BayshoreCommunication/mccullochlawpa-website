"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaShieldAlt, FaHome, FaBuilding, FaGavel } from "react-icons/fa";

const INLINE_LINK_CLASS =
  "font-semibold text-primary underline hover:text-[#d4a843] transition-colors";

const burglaryDegrees = [
  {
    id: "first-degree-burglary",
    title: "First-Degree Burglary",
    image:
      "/images/seo-services/burglary-lawyer-tampa/florida-first-degree-burglary-felony-defense-lawyer.webp",
    imageAlt:
      "Florida first-degree burglary felony defense lawyer handling armed burglary and aggravated entry cases",
    imageTitle: "Florida First Degree Burglary Felony Defense Lawyer",
    imageDesc:
      "Tampa criminal defense representation for first-degree felony burglary under Florida Statute 810.02 involving weapons, assault or battery, or major property damage.",
    icon: <FaShieldAlt className="w-5 h-5 text-primary" />,
    content: (
      <div className="space-y-3">
        <p>
          First-degree burglary is the most serious standard burglary charge
          under Florida Statute § 810.02.
        </p>
        <p>You may be charged with first-degree burglary if you:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            Commit an{" "}
            <Link href="/assault-lawyer-tampa" className={INLINE_LINK_CLASS}>
              assault
            </Link>{" "}
            or battery during the burglary.
          </li>
          <li>
            Are armed, or become armed, with explosives or a dangerous weapon
            inside the property.
          </li>
          <li>
            Use a motor vehicle (other than only as a getaway vehicle) to help
            commit the burglary. Doing so damages a home or other structure.
          </li>
          <li>
            Cause more than $1,000 in damage to a home, other structure, or
            property inside it.
          </li>
        </ul>
        <p>
          First-degree burglary can be punished by a prison term of up to life
          imprisonment.
        </p>
      </div>
    ),
  },
  {
    id: "second-degree-burglary",
    title: "Second-Degree Burglary",
    image:
      "/images/seo-services/burglary-lawyer-tampa/tampa-second-degree-burglary-dwelling-defense-lawyer.webp",
    imageAlt:
      "Tampa second-degree burglary defense lawyer representing clients charged with dwelling or occupied structure entry",
    imageTitle: "Tampa Second Degree Burglary Dwelling Defense Lawyer",
    imageDesc:
      "Defense attorney in Tampa fighting second-degree felony burglary allegations involving occupied or unoccupied dwellings, occupied structures, and conveyances.",
    icon: <FaHome className="w-5 h-5 text-primary" />,
    content: (
      <div className="space-y-3">
        <p>
          Second-degree burglary usually applies when the accused does not
          commit an assault or{" "}
          <Link href="/battery-lawyer-tampa" className={INLINE_LINK_CLASS}>
            battery
          </Link>{" "}
          and is not armed with a dangerous weapon or explosive. But the
          property involved must fall into a category listed in the statute.
        </p>
        <p>Examples include:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Burglary of an occupied dwelling.</li>
          <li>Burglary of an unoccupied dwelling.</li>
          <li>Burglary of an occupied structure.</li>
          <li>Burglary of an occupied conveyance.</li>
          <li>Certain burglaries involving controlled substances.</li>
        </ul>
        <p>Second-degree burglary is a second-degree felony.</p>
      </div>
    ),
  },
  {
    id: "third-degree-burglary",
    title: "Third-Degree Burglary",
    image:
      "/images/seo-services/burglary-lawyer-tampa/tampa-third-degree-burglary-structure-defense-lawyer.webp",
    imageAlt:
      "Tampa third-degree burglary defense lawyer handling unoccupied business structure and vehicle entry charges",
    imageTitle: "Tampa Third Degree Burglary Structure Defense Lawyer",
    imageDesc:
      "Legal defense in Tampa for third-degree felony burglary allegations involving unoccupied commercial structures, closed buildings, or empty motor vehicles.",
    icon: <FaBuilding className="w-5 h-5 text-primary" />,
    content: (
      <p>
        Third-degree burglary usually applies when the accused person is not
        armed and does not commit an assault or battery. The alleged burglary
        must also involve an unoccupied structure or an unoccupied conveyance.
        For example, you may be charged with third-degree burglary if you enter
        a closed business building or an empty vehicle with the required intent.
      </p>
    ),
  },
  {
    id: "attempted-burglary",
    title: "Attempted Burglary",
    image:
      "/images/seo-services/burglary-lawyer-tampa/florida-attempted-burglary-criminal-defense-attorney.webp",
    imageAlt:
      "Florida attempted burglary criminal defense attorney challenging overt act and unlawful entry allegations",
    imageTitle: "Florida Attempted Burglary Criminal Defense Attorney",
    imageDesc:
      "Tampa defense representation for attempted burglary accusations involving overt act allegations, locked building entry claims, and felony attempt penalties.",
    icon: <FaGavel className="w-5 h-5 text-primary" />,
    content: (
      <div className="space-y-3">
        <p>
          Under Florida law, attempted burglary is usually punished one degree
          lower than the completed burglary offense charged. This happens when
          the State says the person committed an overt act. An overt act is a
          clear step taken toward committing burglary, beyond just getting
          ready. The crime was not finished, though.
        </p>
        <p>
          For example, a case may involve an allegation that someone tried to
          enter a locked building with the intent to commit a crime. That
          allegation may lead to an attempted burglary case. The charge and the
          possible penalties depend on the underlying crime and the attempt laws
          that apply.
        </p>
      </div>
    ),
  },
];

export default function BGTypesSection() {
  return (
    <section className="w-full bg-[#081524] py-12 md:py-20 text-white relative overflow-hidden">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight tracking-tight">
            What Types of Burglary Charges Can You Face in Tampa?
          </h2>
          <div className="w-20 h-[3px] bg-primary rounded-full" />
          <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
            Florida divides burglary into different degrees. The degree depends
            on the property involved and on what allegedly happened during the
            incident. Another person being present, use of a weapon, physical
            injury, and property damage can all affect the charge.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {burglaryDegrees.map((item) => (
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
