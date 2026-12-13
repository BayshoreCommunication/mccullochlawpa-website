"use client";

import React, { useState } from "react";
import Link from "next/link";
import { send } from "emailjs-com";
import { IoIosCall } from "react-icons/io";
import { FaCheckCircle } from "react-icons/fa";

const quickFacts = [
  "Theft requires intent.",
  "Petit theft (property valued below $750) is generally a misdemeanor.",
  "Prior theft convictions and special statutory circumstances can increase penalties.",
  "Grand theft (generally property valued at $750 or more) is a felony.",
  "Shoplifting can include concealing merchandise or altering price tags, even without leaving a store.",
  "An accusation does not establish guilt.",
];

const INPUT_CLASS =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-[#8A6516] focus:outline-none focus:ring-2 focus:ring-[#8A6516]/40";

export default function TLContactFormSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    caseDescription: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      await send(
        "service_6x5cpjm",
        "template_g8p45zg",
        {
          name: formData.fullName,
          email: formData.email,
          phone: formData.phoneNumber,
          message: `[Theft Lawyer Tampa] ${formData.caseDescription}`,
        },
        "hs3WVDN7AYB4zTkhu"
      );
      setSubmitted(true);
      setFormData({
        fullName: "",
        phoneNumber: "",
        email: "",
        caseDescription: "",
      });
    } catch {
      setSubmitError(
        "Unable to send your request right now. Please call (813) 444-2817 directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="w-full bg-slate-50 py-12 md:py-20 border-b border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-14 border border-slate-200 shadow-xl max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: DOC H2, PARAGRAPH & QUICK FACTS */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Facing Theft Charges in Tampa, Florida? Get a Free, Confidential
                Case Review
              </h2>

              <div className="w-16 h-[3px] bg-primary rounded-full" />

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                You do not have to wait until your first court appearance to
                seek legal advice.{" "}
                <Link
                  href="/about"
                  className="font-semibold text-[#8A6516] underline hover:text-[#6D4E0D] transition-colors"
                >
                  Attorney Drew McCulloch
                </Link>{" "}
                can review your circumstances, explain the charge, and discuss
                possible defense strategies.
              </p>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3">
                <h3 className="text-lg font-bold text-slate-900">
                  Quick Facts to Know About Theft Charges!
                </h3>
                <ul className="space-y-2.5">
                  {quickFacts.map((fact) => (
                    <li
                      key={fact}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800"
                    >
                      <FaCheckCircle className="w-4 h-4 text-[#8A6516] shrink-0 mt-1" />
                      <strong className="font-bold text-slate-900">
                        {fact}
                      </strong>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="tel:8134442817"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#0B1B2D] text-white hover:bg-[#06121E] transition-all duration-300 border border-slate-800 shadow-lg group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <IoIosCall className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-slate-300 block">
                    24/7
                  </span>
                  <span className="text-xl font-extrabold text-white">
                    (813) 444-2817
                  </span>
                </div>
              </a>
            </div>

            {/* RIGHT COLUMN: CASE REVIEW FORM */}
            <div className="lg:col-span-6">
              <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200">
                {submitted ? (
                  <div className="py-10 text-center space-y-3">
                    <p className="text-xl font-bold text-slate-900">
                      Thank you. Your request has been received.
                    </p>
                    <p className="text-slate-600 text-sm">
                      Call{" "}
                      <a
                        href="tel:8134442817"
                        className="font-bold text-[#8A6516] underline"
                      >
                        (813) 444-2817
                      </a>{" "}
                      for immediate assistance.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="tl-fullName"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="tl-fullName"
                          name="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="tl-phoneNumber"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                        >
                          Phone
                        </label>
                        <input
                          id="tl-phoneNumber"
                          name="phoneNumber"
                          type="tel"
                          required
                          value={formData.phoneNumber}
                          onChange={handleChange}
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="tl-email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="tl-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="tl-caseDescription"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Case Details
                      </label>
                      <textarea
                        id="tl-caseDescription"
                        name="caseDescription"
                        rows={5}
                        required
                        value={formData.caseDescription}
                        onChange={handleChange}
                        className={INPUT_CLASS}
                      />
                    </div>

                    {submitError && (
                      <p role="alert" className="text-sm font-medium text-red-700">
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 px-6 rounded-xl bg-primary text-slate-950 font-bold text-base hover:bg-[#d4a843] disabled:opacity-60 transition-colors shadow-md"
                    >
                      {submitting ? "Sending..." : "Request Free Case Review"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
