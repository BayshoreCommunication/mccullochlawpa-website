"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import {
  FaChevronLeft,
  FaChevronRight,
  FaHome,
  FaSprayCan,
  FaCarCrash,
  FaStore,
  FaLandmark,
  FaMonument,
} from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export interface CriminalMischiefChargeTypeItem {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  imageTitle: string;
  imageDesc: string;
  badgeIcon: React.ReactNode;
  description: string;
}

const defaultCaseItems: CriminalMischiefChargeTypeItem[] = [
  {
    id: "property-damage-vandalism",
    title: "Property Damage and Vandalism",
    image:
      "/images/seo-services/criminal-mischief-lawyer-tampa/tampa-property-damage-vandalism-defense-attorney-fl.webp",
    imageAlt:
      "Tampa property damage and vandalism defense attorney evaluating broken window and home damage claims",
    imageTitle: "Tampa Property Damage Vandalism Defense Attorney FL",
    imageDesc:
      "Criminal mischief defense representation in Tampa for residential property damage, broken windows, damaged doors, and vandalism allegations under Florida law.",
    badgeIcon: <FaHome className="w-5 h-5 text-primary" />,
    description:
      "Property damage allegations may involve broken windows, damaged doors, destroyed belongings or damage to another person's home or business. The prosecution must prove the required elements of criminal mischief.",
  },
  {
    id: "graffiti-charges",
    title: "Graffiti Charges",
    image:
      "/images/seo-services/criminal-mischief-lawyer-tampa/florida-graffiti-criminal-mischief-defense-lawyer-fl.webp",
    imageAlt:
      "Florida graffiti criminal mischief defense lawyer representing clients accused of spray-paint vandalism",
    imageTitle: "Florida Graffiti Criminal Mischief Defense Lawyer FL",
    imageDesc:
      "Defense attorney handling Florida graffiti charges, mandatory statutory fines, community service requirements, and criminal mischief allegations across Tampa Bay.",
    badgeIcon: <FaSprayCan className="w-5 h-5 text-primary" />,
    description:
      "Florida law specifically includes graffiti within its criminal mischief statute. A conviction involving graffiti can also carry additional fines and community service requirements.",
  },
  {
    id: "vehicle-damage",
    title: "Vehicle Damage",
    image:
      "/images/seo-services/criminal-mischief-lawyer-tampa/tampa-vehicle-damage-criminal-mischief-lawyer-court.webp",
    imageAlt:
      "Tampa vehicle damage criminal mischief lawyer defending intentional car scratching and broken mirror cases",
    imageTitle: "Tampa Vehicle Damage Criminal Mischief Lawyer Court",
    imageDesc:
      "Legal defense for vehicle damage allegations in Tampa including scratched cars, broken auto glass, damaged mirrors, and disputed repair value claims.",
    badgeIcon: <FaCarCrash className="w-5 h-5 text-primary" />,
    description:
      "Scratching a car, breaking its windows, damaging mirrors or causing other intentional damage to someone else's vehicle may lead to a criminal mischief charge. The value of the alleged damage can affect whether the charge is a misdemeanor or felony.",
  },
  {
    id: "business-commercial-property",
    title: "Business and Commercial Property Damage",
    image:
      "/images/seo-services/criminal-mischief-lawyer-tampa/commercial-property-damage-defense-lawyer-tampa-fl.webp",
    imageAlt:
      "Commercial property damage defense lawyer in Tampa handling storefront glass and office equipment charges",
    imageTitle: "Commercial Property Damage Defense Lawyer Tampa FL",
    imageDesc:
      "Tampa criminal defense representation for commercial property damage involving storefronts, offices, business signs, equipment, and felony threshold disputes.",
    badgeIcon: <FaStore className="w-5 h-5 text-primary" />,
    description:
      "Allegations involving storefronts, offices, signs, equipment or other commercial property can result in criminal mischief charges. A case may carry more serious consequences when the claimed damage reaches the felony threshold.",
  },
  {
    id: "public-property-damage",
    title: "Public Property Damage",
    image:
      "/images/seo-services/criminal-mischief-lawyer-tampa/tampa-public-property-damage-criminal-defense-lawyer.webp",
    imageAlt:
      "Tampa public property damage criminal defense lawyer defending civic facility and municipal sign charges",
    imageTitle: "Tampa Public Property Damage Criminal Defense Lawyer",
    imageDesc:
      "Defense representation for allegations involving public buildings, municipal signs, civic facilities, infrastructure, and public service interruption claims in Florida.",
    badgeIcon: <FaLandmark className="w-5 h-5 text-primary" />,
    description:
      "Damage to public buildings, signs, facilities or infrastructure can raise additional legal issues. Florida law also addresses certain damage that interrupts or impairs public services or business operations.",
  },
  {
    id: "religious-historic-property",
    title: "Damage to Religious or Historic Property",
    image:
      "/images/seo-services/criminal-mischief-lawyer-tampa/florida-historic-religious-property-mischief-defense.webp",
    imageAlt:
      "Florida defense lawyer for felony criminal mischief charges involving religious places or historic sites",
    imageTitle: "Florida Historic Religious Property Mischief Defense",
    imageDesc:
      "Dedicated Tampa criminal defense for enhanced felony charges involving places of worship, religious articles, memorials, and historic property under Florida Statute 806.13.",
    badgeIcon: <FaMonument className="w-5 h-5 text-primary" />,
    description:
      "Florida law provides separate criminal penalties for certain damage to places of worship, religious articles, memorials and historic property. The applicable charge depends on the type of property and the circumstances specified in the statute.",
  },
];

export default function CMTypesSection() {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <section className="w-full bg-[#081524] py-12 md:py-20 text-white relative overflow-hidden">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight tracking-tight mb-3">
              Types of Criminal Mischief Charges We Defend
            </h2>
            <div className="w-16 h-[3px] bg-primary rounded-full mb-4" />
            <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed">
              Criminal mischief allegations can involve different types of
              property and circumstances. McCulloch Law, P.A. represents people
              facing criminal charges involving alleged property damage,
              vandalism and graffiti.
            </p>
          </div>

          {/* SWIPER CONTROLS */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              ref={prevRef}
              type="button"
              aria-label="Previous slide"
              className="w-11 h-11 rounded-full border border-slate-700 bg-slate-800/80 hover:bg-primary hover:border-primary text-white hover:text-slate-950 flex items-center justify-center transition-all duration-300 shadow-md"
            >
              <FaChevronLeft className="w-4 h-4" />
            </button>
            <button
              ref={nextRef}
              type="button"
              aria-label="Next slide"
              className="w-11 h-11 rounded-full border border-slate-700 bg-slate-800/80 hover:bg-primary hover:border-primary text-white hover:text-slate-950 flex items-center justify-center transition-all duration-300 shadow-md"
            >
              <FaChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* SWIPER CAROUSEL */}
        <div className="w-full">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              if (
                swiper.params.navigation &&
                typeof swiper.params.navigation !== "boolean"
              ) {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }
            }}
            pagination={{
              clickable: true,
              bulletActiveClass:
                "swiper-pagination-bullet-active !bg-primary !w-8",
            }}
            breakpoints={{
              640: { slidesPerView: 1.5, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 3.5, spaceBetween: 24 },
            }}
            className="pb-14"
          >
            {defaultCaseItems.map((item) => (
              <SwiperSlide key={item.id} className="h-auto">
                <div className="bg-[#0c1a29] rounded-3xl overflow-hidden border border-slate-800 hover:border-primary/50 transition-all duration-300 shadow-xl flex flex-col h-full group hover:shadow-2xl">
                  <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-slate-900">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      title={item.imageTitle}
                      data-description={item.imageDesc}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c1a29] via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 w-10 h-10 rounded-xl bg-[#081524]/90 border border-primary/40 flex items-center justify-center shadow-md">
                      {item.badgeIcon}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-4xl mx-auto text-center mt-4">
          Every case requires an individual review. We examine the allegations
          and available evidence to determine what legal issues may affect the
          defense.
        </p>
      </div>
    </section>
  );
}
