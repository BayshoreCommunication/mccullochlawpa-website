"use client";

import React from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Brodrick Wells",
    paragraphs: [
      "Drew McCulloch and his team are the epitome of professionalism. I couldn’t have asked for better legal representation.",
      "After initially hiring another attorney for my criminal case, I quickly realized it wasn’t the right attorney-client relationship. I decided to do my research and reached out to Drew. To my surprise, he agreed to take my case just one week before my pretrial hearing.",
      "From day one, Drew and his team were responsive, professional, and always available whenever I had questions. I still remember the stressful day I called at least five other attorneys, and every one of them declined to take my case. Drew was attorney number six, and I was determined to find the right representation.",
      "His team promptly scheduled an in-person meeting, and Drew spent nearly two hours listening to my concerns. After that meeting, I knew without a doubt that he was the attorney I wanted representing me. Around the office, I jokingly refer to him as “Michael Jordan” because he’s simply that good.",
      "Drew is a results-driven attorney who genuinely cares about his clients. Throughout this difficult and uncertain process, he has been more than just my lawyer—he has been a trusted advisor, a source of encouragement, a confidant, and someone I now consider family.",
      "I am incredibly grateful for the positive outcome we achieved. If you’re looking for a criminal defense attorney who will fight for you, treat you with respect, and deliver exceptional representation, I wholeheartedly recommend Drew McCulloch. He’s truly the man with the plan.",
    ],
  },
  {
    name: "Angela",
    paragraphs: [
      "While I was ignorant of the criminal process, Drew guided me thoroughly through the entire DUI process making sure that I was fully aware of all my options. He took all of my wishes into consideration as well. I am completely satisfied with the outcome and feel as if I came out of the process “on top”! Drew is highly recommended and trusted by me! “Charges dismissed” and I feel as if I came out with a new friend as well! #winwin",
    ],
  },
  {
    name: "Sara Fuhrman",
    paragraphs: [
      "Drew was great to work with. He took care of an issue from 2012 (in 2026!) that caused my license to be cancelled. It was a huge headache and the team made it seamless.",
    ],
  },
];

export default function TLTestimonialsSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-slate-900 leading-tight tracking-tight mb-3">
            What Clients Say About McCulloch Law
          </h2>
          <div className="w-20 h-[3px] bg-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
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

                <div className="space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
                  {t.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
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
