"use client";

import React from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Michael M.",
    quote:
      '"Drew is very professional and acts intentionally. He provides realistic expectations and follows through on his responsibilities. Recently we hired Drew for a case dealing with both a state criminal defense case, as well as some issues with the Department of Health. Through Drew, I was able to achieve best case scenario and a significantly reduced sentence compared to similar offenders. I fully recommend and endorse Drew, he’s a class act."',
  },
  {
    name: "Haley",
    quote:
      '"Drew is extremely personable, persistent, resilient and reliable. I have never had to speak with no one but him directly at all hours, day or night on his personal cellphone. He has been handling a very unique high conflict family case for me. It’s a highly unique case involving severe mental illness on my behalf. He has never judged or given up on me. He has truly spent the time to listen to my special mental disability and has pushed a very compassionate yet aggressive approach to fight on my behalf. Absolutely highly recommended."',
  },
  {
    name: "Angela",
    quote:
      '"While I was ignorant of the criminal process, Drew guided me thoroughly through the entire DUI process making sure that I was fully aware of all my options. He took all of my wishes into consideration as well. I am completely satisfied with the outcome and feel as if I came out of the process “on top”! Drew is highly recommended and trusted by me! “Charges dismissed” and I feel as if I came out with a new friend as well! #winwin"',
  },
  {
    name: "Tracy G.",
    quote:
      "If you are looking for an attorney who truly cares about you and the outcome of your case, than you need to hire Attorney Drew McCulloch. He works incredibly hard for you and makes sure you feel comfortable and prepared for your case. I highly recommend Mr. McCulloch to anyone in need of a criminal defense attorney. He really is a 5 star attorney.",
  },
  {
    name: "Brandon",
    quote:
      "Micheal McCullough was the best lawyer I’ve had hands down and I’ve had a few. Even from the beginning of my case, it was easy to tell he was going to be better then other lawyers I have dealt with. He always made plenty of time for me, making sure I understood everything fully and that I had any and all information I needed or wanted. It was also very clear he was interested in the best possible outcome for me and not just the quick plea deal. In the end, he got me a felony dropped to a misdemeanor with one day time served. Which all things considered was amazing and I didn’t think would have been even possible. I will use this lawyer every time, let’s hope that’s not necessary. At any rate, if you need a competent lawyer who’s willing to go the extra mile and spend the time you deserve on your case. he is your man.",
  },
];

export default function CMTestimonialsSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight mb-3">
            What Clients Say About McCulloch Law
          </h2>
          <div className="w-20 h-[3px] bg-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-slate-50 rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-md flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1 text-[#8A6516]"
                    aria-label="5 out of 5 stars"
                  >
                    {[...Array(5)].map((_, idx) => (
                      <FaStar key={idx} className="w-4 h-4" />
                    ))}
                  </div>
                  <FaQuoteLeft className="w-5 h-5 text-primary/40" />
                </div>

                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {t.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <h3 className="font-bold text-slate-900 text-base">{t.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
