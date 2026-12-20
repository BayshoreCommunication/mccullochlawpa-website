"use client";

import Image from "next/image";
import Link from "next/link";
import { FaMapMarkerAlt } from "react-icons/fa";
import {
  FaEnvelope,
  FaPhone,
  FaYoutube,
  FaSquareXTwitter,
} from "react-icons/fa6";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaBalanceScale,
  FaYelp,
  FaTiktok,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1D3446] py-14 text-white">
      <div className="max-w-[1640px] mx-auto px-6 md:px-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-14">
          {/* Column 1 - Logo + Info */}
          <div>
            <Image
              src="/images/optimized/footer-logo.webp"
              alt="McCulloch Law, P.A."
              width={240}
              height={75}
              className="w-[180px] md:w-[240px] h-auto"
            />

            <p className="text-sm mt-4 leading-relaxed">
              Available 24 hours a day, <br /> 7 days a week.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 text-[#D4A017] text-lg mt-5">
              <a
                href="https://www.facebook.com/mccullochlawtpa"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF aria-hidden="true" />
              </a>

              <a
                href="https://www.linkedin.com/company/mcculloch-law-p-a/"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn aria-hidden="true" />
              </a>

              <a
                href="https://www.instagram.com/mccullochlawtpa/"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram aria-hidden="true" />
              </a>

              <Link href="/contact" aria-label="Avvo">
                <FaBalanceScale aria-hidden="true" />
              </Link>

              <a
                href="https://www.yelp.com/biz/mcculloch-law-p-a-tampa-10?utm_campaign=www_business_share_popup&utm_medium=copy_link&utm_source=(direct)"
                aria-label="Yelp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaYelp aria-hidden="true" />
              </a>

              <a
                href="https://x.com/McCullochLawTPA"
                aria-label="X (Twitter)"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaSquareXTwitter aria-hidden="true" />
              </a>

              <a
                href="https://www.tiktok.com/@mcculllochlawtpa"
                aria-label="TikTok"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaTiktok aria-hidden="true" />
              </a>

              <a
                href="https://www.youtube.com/@mccullochlawtpa"
                aria-label="YouTube"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaYoutube aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-[#D4A017]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#D4A017]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/practice" className="hover:text-[#D4A017]">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-[#D4A017]">
                  Our Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#D4A017]">
                  Our Attorney
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/practice/auto-accident"
                  className="hover:text-[#D4A017]"
                >
                  Auto Accidents
                </Link>
              </li>
              <li>
                <Link
                  href="/practice/slip-trip-fall"
                  className="hover:text-[#D4A017]"
                >
                  Slip and Fall
                </Link>
              </li>
              <li>
                <Link
                  href="/practice/dog-bites"
                  className="hover:text-[#D4A017]"
                >
                  Dog Bites
                </Link>
              </li>
              <li>
                <Link
                  href="/practice/drug-crimes"
                  className="hover:text-[#D4A017]"
                >
                  Drug Crimes
                </Link>
              </li>
              <li>
                <Link href="/practice/dui" className="hover:text-[#D4A017]">
                  DUI
                </Link>
              </li>
              <li>
                <Link
                  href="/practice/domestic-violence"
                  className="hover:text-[#D4A017]"
                >
                  Domestic Violence
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt
                  className="text-[#D4A017] mt-1 flex-shrink-0"
                  aria-hidden="true"
                />
                <span>
                  238 East Davis Boulevard, Ste 202 <br />
                  Tampa, FL 33606
                </span>
              </li>

              <li className="flex items-center gap-3">
                <FaPhone
                  className="text-[#D4A017] flex-shrink-0"
                  aria-hidden="true"
                />
                <a href="tel:+18134442817" className="hover:text-[#D4A017]">
                  (813) 444-2817
                </a>
              </li>

              <li className="flex items-center gap-3">
                <FaEnvelope
                  className="text-[#D4A017] flex-shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:office@mcfloridalaw.com"
                  className="hover:text-[#D4A017]"
                >
                  office@mcfloridalaw.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-600 mt-12 pt-5 text-center text-sm">
          <span suppressHydrationWarning>© {new Date().getFullYear()}</span>{" "}
          McCulloch Law P.A. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
