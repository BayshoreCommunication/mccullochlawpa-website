"use client";

import React, { useState } from "react";
import { send } from "emailjs-com";
import { IoIosCall } from "react-icons/io";

const INPUT_CLASS =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-[#8A6516] focus:outline-none focus:ring-2 focus:ring-[#8A6516]/40";

export default function VOPContactFormSection() {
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
          message: `[Violation of Probation Lawyer Tampa] ${formData.caseDescription}`,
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
    <section className="w-full bg-slate-50 py-12 md:py-16 border-y border-slate-200">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              Accused of Violating Probation in Tampa? Get a Free, Confidential
              Case Review
            </h2>
            <div className="w-20 h-[3px] bg-primary rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              A probation violation can lead to serious consequences, including
              jail or prison time. You do not have to navigate the process
              alone. Contact McCulloch Law, P.A. to discuss the allegations,
              understand your options, and prepare for the next steps.
            </p>
            <div className="pt-2">
              <a
                href="tel:+18134442817"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-[#0B1B2D] text-white font-bold text-base hover:bg-[#06121E] transition-colors shadow-md"
              >
                <IoIosCall
                  className="w-5 h-5 text-primary shrink-0"
                  aria-hidden="true"
                />
                <span>(813) 444-2817</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-slate-200">
            {submitted ? (
              <div className="p-6 text-center space-y-3">
                <p className="text-lg font-bold text-slate-900">
                  Thank you for contacting McCulloch Law, P.A.
                </p>
                <p className="text-sm text-slate-600">
                  We have received your confidential request and will reach out
                  shortly. For immediate assistance, call (813) 444-2817.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="vop-fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="vop-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className={INPUT_CLASS}
                    placeholder="Your Full Name"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="vop-phoneNumber"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
                    >
                      Phone Number
                    </label>
                    <input
                      id="vop-phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      required
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className={INPUT_CLASS}
                      placeholder="(813) 555-0199"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="vop-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      id="vop-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className={INPUT_CLASS}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="vop-caseDescription"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Case Details
                  </label>
                  <textarea
                    id="vop-caseDescription"
                    name="caseDescription"
                    rows={4}
                    required
                    value={formData.caseDescription}
                    onChange={handleChange}
                    className={INPUT_CLASS}
                    placeholder="Briefly describe your probation violation notice or questions..."
                  />
                </div>
                {submitError && (
                  <p role="alert" className="text-sm text-red-700">
                    {submitError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-primary text-slate-950 font-bold text-base hover:bg-[#d4a843] transition-colors shadow-md disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Request Free Case Review"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
