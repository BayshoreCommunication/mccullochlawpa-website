"use client";

import React from "react";
import Image from "next/image";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaCalendarCheck,
} from "react-icons/fa";

export default function CMCourtsCitiesSection() {
  return (
    <section className="w-full bg-slate-50/70 py-12 md:py-16 text-slate-800 relative overflow-hidden border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        {/* TOP HERO BANNER */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md mb-6 overflow-hidden relative max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 flex flex-col space-y-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] font-bold text-slate-900 leading-tight tracking-tight">
                Courts and Cities McCulloch Law Serves Across Tampa
              </h2>
              <div className="w-20 h-[3px] bg-primary rounded-full" />
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                McCulloch Law, P.A. accepts criminal mischief cases throughout
                the Greater Tampa Bay Area. For cases arising in Hillsborough
                County, criminal proceedings generally fall under the
                jurisdiction of the Thirteenth Judicial Circuit.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                The courthouse and division depend on the charge, jurisdiction
                and case assignment. Contact our office if you have been charged
                in Hillsborough County or another Greater Tampa Bay community.
              </p>
            </div>

            <div className="lg:col-span-6 relative w-full h-[220px] sm:h-[260px] lg:h-[290px] rounded-2xl overflow-hidden shadow-lg border border-slate-200/80">
              <Image
                src="/images/seo-services/criminal-mischief-lawyer-tampa/tampa-hillsborough-county-criminal-mischief-court-fl.webp"
                alt="Tampa Hillsborough County Thirteenth Judicial Circuit courthouse for criminal mischief defense cases"
                title="Tampa Hillsborough County Criminal Mischief Court FL"
                data-description="McCulloch Law, P.A. represents clients facing criminal mischief charges across Hillsborough County Thirteenth Judicial Circuit and Greater Tampa Bay courts."
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-transparent to-transparent lg:from-white/30" />
            </div>
          </div>
        </div>

        {/* BOTTOM AREA: LEFT GOOGLE MAP + RIGHT TAMPA OFFICE LOCATION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch max-w-6xl mx-auto">
          {/* LEFT: Google Maps Embed */}
          <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200/80 min-h-[400px]">
            <iframe
              src="https://maps.google.com/maps?q=238+East+Davis+Boulevard,+Ste+202,+Tampa,+FL+33606&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ minHeight: "400px", border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="McCulloch Law, P.A. Tampa Office Location"
            />
          </div>

          {/* RIGHT: Office Info Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md flex flex-col justify-center space-y-4">
            <div className="w-full bg-[#0B1B2D] text-white rounded-2xl py-3.5 px-6 flex items-center justify-center gap-3 shadow-md border border-slate-800">
              <div className="w-8 h-8 rounded-full bg-white border border-primary/40 flex items-center justify-center shrink-0">
                <FaMapMarkerAlt className="w-4 h-4 text-[#8A6516]" />
              </div>
              <h2 className="font-bold text-sm sm:text-base tracking-wide text-slate-100">
                McCulloch Law, P.A. Tampa Office
              </h2>
            </div>

            <div className="space-y-3 text-slate-700">
              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-[#8A6516] shrink-0 mt-0.5">
                  <FaMapMarkerAlt className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-0.5">
                    McCulloch Law, P.A.
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-snug">
                    238 East Davis Boulevard, Suite 202
                  </p>
                  <p className="text-sm sm:text-base text-slate-700 leading-snug">
                    Tampa, FL 33606
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-[#8A6516] shrink-0 mt-0.5">
                  <FaPhone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                    Phone:
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                    <a
                      href="tel:8134442817"
                      className="hover:text-[#8A6516] transition-colors"
                    >
                      (813) 444-2817
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-[#8A6516] shrink-0 mt-0.5">
                  <FaEnvelope className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                    Email:
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                    <a
                      href="mailto:office@mcfloridalaw.com"
                      className="hover:text-[#8A6516] transition-colors"
                    >
                      office@mcfloridalaw.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-[#8A6516] shrink-0 mt-0.5">
                  <FaClock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                    Availability:
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                    24/7
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-[#8A6516] shrink-0 mt-0.5">
                  <FaCalendarCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                    Initial consultation:
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                    Free
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
