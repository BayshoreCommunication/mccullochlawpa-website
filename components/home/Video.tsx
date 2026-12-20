"use client";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { memo, useEffect, useRef, useState } from "react";
import { FaPlay } from "react-icons/fa";

import Reveal from "@/components/motion/Reveal";

const Video = () => {
  const [openModal, setOpenModal] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!openModal) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openModal]);

  return (
    <div>
      <div className="relative w-full flex items-center justify-center bg-[#1D3446]">
        <Image
          className="absolute inset-0 object-center object-cover bg-bottom w-full h-full"
          fill
          sizes="100vw"
          src="/images/optimized/video-section.webp"
          alt=""
          aria-hidden="true"
        />

        {/* Centered text */}
        <div className="max-w-[1640px] mx-auto px-8 w-full py-10 lg:py-20">
          <div className="relative">
            <div className="w-full flex flex-col md:flex-row items-center justify-between gap-8">
              {/* Video play button */}
              <div className="relative w-full flex justify-center items-center">
                <button
                  type="button"
                  aria-label="Play McCulloch Law introduction video"
                  onClick={() => setOpenModal(true)}
                  className="relative w-16 lg:w-24 h-16 lg:h-24 flex justify-center items-center cursor-pointer rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#BA8E2D] animate-ping-strong"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#BA8E2D]"
                  />
                  <FaPlay
                    size={30}
                    color="#fff"
                    aria-hidden="true"
                    className="relative z-10 ml-1"
                  />
                </button>
              </div>

              {/* Text section */}
              <div className="flex flex-col gap-4 max-w-3xl w-full bg-[#BA8E2D] p-10 rounded-md">
                <Reveal y={100} opacityFrom={0} duration={1}>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-snug md:leading-tight">
                    We’re here to defend your rights and help you resolve your
                    legal issues the right way.
                  </h2>
                </Reveal>

                <Reveal y={100} opacityFrom={0} duration={1}>
                  <p className="text-base font-normal text-white leading-snug md:leading-tight">
                    Clients often come to me during some of the hardest moments
                    of their lives. I focus on listening, understanding what
                    they’re facing, and giving them clear guidance they can
                    trust. Every case deserves careful preparation and honest
                    communication.
                  </p>
                </Reveal>

                <Reveal y={100} opacityFrom={0} duration={1}>
                  <div className="mt-5">
                    <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white leading-snug md:leading-tight">
                      Est. By <br /> Drew McCulloch, Esq.
                    </h3>
                    <p className="text-base font-normal text-white leading-snug md:leading-tight mt-3">
                      Personal Injury Attorney / Criminal Defense Attorney
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MODAL ================= */}
      <AnimatePresence>
        {openModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="McCulloch Law introduction video"
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-[9999]"
            onClick={() => setOpenModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative bg-black rounded-lg overflow-hidden shadow-xl w-[90%] max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close video"
                onClick={() => setOpenModal(false)}
                className="absolute top-3 right-3 text-white text-3xl leading-none z-20 px-2"
              >
                ×
              </button>

              {/* YOUTUBE VIDEO */}
              <iframe
                className="w-full h-[300px] md:h-[450px]"
                src="https://www.youtube-nocookie.com/embed/3MiY4BDKqC8?autoplay=1&rel=0"
                title="McCulloch Law, P.A. Introduction Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default memo(Video);
