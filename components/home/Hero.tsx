"use client";

import { memo, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { IoIosArrowForward } from "react-icons/io";
import { MdOutlinePersonalInjury } from "react-icons/md";
import { PiHandshakeFill } from "react-icons/pi";
import { FaAward } from "react-icons/fa6";
import { IoGlobeOutline } from "react-icons/io5";

const titles = ["Injured?", "Arrested?", "We can help."];

const HeroSection = () => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(titles[0].length);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const blinkTimer = setTimeout(() => setBlink((p) => !p), 500);

    if (!reverse && subIndex === titles[index].length) {
      const pauseTimer = setTimeout(() => setReverse(true), 1200);
      return () => {
        clearTimeout(pauseTimer);
        clearTimeout(blinkTimer);
      };
    }
    if (reverse && subIndex === 0) {
      setReverse(false);
      setIndex((p) => (p + 1) % titles.length);
      return () => clearTimeout(blinkTimer);
    }

    const typeTimer = setTimeout(
      () => setSubIndex((p) => p + (reverse ? -1 : 1)),
      reverse ? 80 : 160
    );

    return () => {
      clearTimeout(typeTimer);
      clearTimeout(blinkTimer);
    };
  }, [subIndex, index, reverse]);

  return (
    <div>
      {/* ================= HERO ================= */}
      <div className="relative w-full flex items-center justify-center bg-[#1D3446]">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/images/optimized/hero-bg.webp"
            type="image/webp"
          />
          <img
            src="/images/optimized/hero-bg-mobile.webp"
            alt=""
            aria-hidden="true"
            width={768}
            height={267}
            {...({ fetchpriority: "high" } as Record<string, string>)}
            decoding="sync"
            className="absolute inset-0 w-full h-full object-cover object-bottom"
          />
        </picture>

        <div className="max-w-[1640px] mx-auto px-8 w-full pt-10 lg:pt-20 xl:pt-32">
          <div className="relative">
            <div className="flex flex-col md:flex-row items-start justify-between gap-10">
              {/* TEXT */}
              <div className="flex flex-col gap-6 max-w-2xl w-full mb-14 lg:mb-20 xl:mb-24">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-lg border-b-4 border-[#BA8E2D] pb-1 inline-block">
                  {titles[index].substring(0, subIndex)}
                  <span
                    aria-hidden="true"
                    className={`${blink ? "opacity-100" : "opacity-0"} transition-opacity`}
                  >
                    |
                  </span>
                </h1>

                <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white">
                  Trusted &amp; Experienced Legal Representation Across Tampa Bay
                </h2>

                <p className="text-white max-w-lg">
                  Justice starts with a lawyer who listens, understands, and
                  fights relentlessly for your rights.
                </p>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-4 bg-[#BA8E2D] text-white hover:bg-yellow-700 w-fit"
                >
                  Schedule A Consultation <IoIosArrowForward aria-hidden="true" />
                </Link>
              </div>

              {/* IMAGE */}
              <div className="w-full flex justify-center md:justify-end">
                <Image
                  src="/images/optimized/attorney.webp"
                  alt="Attorney Drew McCulloch, Esq."
                  width={400}
                  height={481}
                  sizes="(max-width: 767px) 320px, 400px"
                  className="mx-auto md:mx-0 w-[320px] md:w-[400px] h-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= FEATURE CARDS ================= */}
      <div>
        <div className="max-w-[1640px] mx-auto px-8 w-full pt-10 lg:pt-20 xl:pt-32">
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:absolute md:bottom-[-20%]">
              {[
                {
                  icon: <MdOutlinePersonalInjury aria-hidden="true" />,
                  title: "Proven Results & Experience",
                  desc: "Over 15 years of success in personal injury and criminal defense across Tampa Bay.",
                },
                {
                  icon: <IoGlobeOutline aria-hidden="true" />,
                  title: "Personalized Attention",
                  desc: "Every client is treated like family with honest, one-on-one guidance.",
                },
                {
                  icon: <PiHandshakeFill aria-hidden="true" />,
                  title: "24/7 Availability",
                  desc: "We’re here day or night to protect your rights when it matters most.",
                },
                {
                  icon: <FaAward aria-hidden="true" />,
                  title: "Award-Winning Team",
                  desc: "Recognized by The National Trial Lawyers and Super Lawyers Rising Stars.",
                },
              ].map((card) => (
                <Reveal key={card.title} y={100} opacityFrom={0} duration={1}>
                  <div className="group relative overflow-hidden p-6 bg-white rounded-md shadow-lg h-auto lg:h-60 transition-transform hover:scale-105">
                    <div className="absolute inset-0 bg-[#BA8E2D] w-0 group-hover:w-full transition-all duration-500" />
                    <div className="relative z-10 space-y-3">
                      <div className="w-16 h-16 bg-[#BA8E2D] text-white text-4xl flex items-center justify-center group-hover:bg-white group-hover:text-[#BA8E2D] transition">
                        {card.icon}
                      </div>
                      <h3 className="text-lg font-semibold group-hover:text-white transition">
                        {card.title}
                      </h3>
                      <p className="text-[#666] group-hover:text-white transition">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(HeroSection);
