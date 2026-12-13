"use client";

import React from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Dawn T.",
    quote:
      "Very professional and informative on the outcome and the steps needed to be taken for my case. They were able to dismiss my ticket and I got no points and to me that’s well worth the money and I would recommend them to anyone. Thank you very much!",
  },
  {
    name: "Marshal P.",
    quote:
      "This firm was able to have the citation completely dismissed. Very easy to work with. Highly recommend their services.",
  },
  {
    name: "Gelica S.",
    quote:
      "Honestly very satisfied with the services accomplished. And very grateful to. Had a ticket written down for a accident that I was involved in.And they were able to dismiss my ticket. Which I’m very happy with outstanding service.",
  },
  {
    name: "Erica T.",
    quote:
      "This was the absolute best experience I have had under unfortunate circumstances. Drew is the best at what he does and he is very personable. He lead me through the process and the outcome was far greater than I anticipated. I would recommend Drew to anyone in need of his expertise",
  },
  {
    name: "Nelson P.",
    quote:
      "I’m really grateful as to how diligent your law office responded to my traffic ticket and giving me confidence to fight that ticket on my behalf. Thank you for staying on top of your game and even though you don’t have control as to how things may turn out, I feel that I wasn’t another number and because of your law firm I feel vindicated.",
  },
];

export default function BGTestimonialsSection() {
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
