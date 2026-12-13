"use client";

import React, { useState } from "react";
import { send } from "emailjs-com";
import { IoIosCall } from "react-icons/io";

export interface CMContactFormSectionProps {
  title?: string;
  paragraph?: string;
  phoneNumber?: string;
  phoneHref?: string;
}

const INPUT_CLASS =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-[#8A6516] focus:outline-none focus:ring-2 focus:ring-[#8A6516]/40";

export default function CMContactFormSection({
  title = "Facing Criminal Mischief Charges in Tampa? Get a Free, Confidential Case Review",
  paragraph = "If you have been accused of vandalism, graffiti or damaging someone else's property, we can review the allegations, explain the possible consequences and discuss your legal options.",
  phoneNumber = "(813) 444-2817",
  phoneHref = "tel:8134442817",
}: CMContactFormSectionProps) {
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
          message: `[Criminal Mischief Lawyer Tampa] ${formData.caseDescription}`,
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* LEFT COLUMN: DOC H2 & PARAGRAPH */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {title}
              </h2>

              <div className="w-16 h-[3px] bg-primary rounded-full" />

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {paragraph}
              </p>

              <div className="pt-2">
                <a
                  href={phoneHref}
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
                      {phoneNumber}
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: CASE REVIEW FORM */}
            <div className="lg:col-span-7">
              <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200">
                {submitted ? (
                  <div className="py-10 text-center space-y-3">
                    <p className="text-xl font-bold text-slate-900">
                      Thank you. Your request has been received.
                    </p>
                    <p className="text-slate-600 text-sm">
                      Call{" "}
                      <a
                        href={phoneHref}
                        className="font-bold text-[#8A6516] underline"
                      >
                        {phoneNumber}
                      </a>{" "}
                      for immediate assistance.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="cm-fullName"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="cm-fullName"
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
                          htmlFor="cm-phoneNumber"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                        >
                          Phone
                        </label>
                        <input
                          id="cm-phoneNumber"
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
                        htmlFor="cm-email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="cm-email"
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
                        htmlFor="cm-caseDescription"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Case Details
                      </label>
                      <textarea
                        id="cm-caseDescription"
                        name="caseDescription"
                        rows={4}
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
