import BreadcrumbSection from "@/components/shared/BreadcrumbSection";
import { whatHappensAfterADrugArrestInFloridaBlog } from "@/components/static-blogs/staticBlogData";
import GetAllPostData from "@/lib/GetPostData";
import Image from "next/image";
import Link from "next/link";

const keyPoints = [
  "You see a judge within 24 hours, and that hearing sets your bond and your release conditions.",
  "Prosecutors in Hillsborough County usually decide on charges within 21 to 30 days of arrest.",
  "Weight, location and possession decide whether you face a misdemeanor, a felony or trafficking.",
  "A roadside field test is not a lab result, and nearly 90 percent of prosecutors surveyed allow guilty pleas without lab confirmation.",
  "A seized car or bank roll has its own 15-day hearing window that has nothing to do with your criminal case.",
  "A conviction for possession, sale or trafficking triggers a licence suspension under section 322.055.",
];

const deadlineStats = [
  { value: "24", label: "hours to your first appearance" },
  { value: "15", label: "days to request a hearing on seized property" },
  { value: "28", label: "grams of cocaine triggers trafficking" },
  { value: "6", label: "month license suspension on conviction" },
];

const clockBars = [
  {
    days: "1",
    label: "First appearance",
    heightPx: 10,
    colorClass: "bg-[#8B2626]",
  },
  {
    days: "5",
    label: "Seizure notice mailed (working days)",
    heightPx: 18,
    colorClass: "bg-[#BA8E2D]",
  },
  {
    days: "15",
    label: "Hearing request window (from notice)",
    heightPx: 30,
    colorClass: "bg-[#BA8E2D]",
  },
  {
    days: "21",
    label: "Adversary hearing right (felony)",
    heightPx: 40,
    colorClass: "bg-[#1B2639]",
  },
  {
    days: "30",
    label: "Formal charges due (in custody)",
    heightPx: 52,
    colorClass: "bg-[#1B2639]",
  },
  {
    days: "90",
    label: "Speedy trial (misdemeanor)",
    heightPx: 112,
    colorClass: "bg-slate-600",
  },
  {
    days: "175",
    label: "Speedy trial (felony)",
    heightPx: 188,
    colorClass: "bg-slate-600",
  },
];

const chargeExposureBars = [
  {
    label: "Cannabis, 20 g or less",
    sublabel: "1st degree misdemeanor",
    rangeText: "up to 1 yr",
    startPct: 0,
    widthPct: 3.3,
    barClass: "bg-slate-600",
  },
  {
    label: "Simple possession",
    sublabel: "3rd degree felony",
    rangeText: "up to 5 yrs",
    startPct: 0,
    widthPct: 16.7,
    barClass: "bg-slate-600",
  },
  {
    label: "Sale or intent to sell, cocaine",
    sublabel: "2nd degree felony",
    rangeText: "up to 15 yrs",
    startPct: 0,
    widthPct: 50,
    barClass: "bg-[#1B2639]",
  },
  {
    label: "Trafficking cocaine",
    sublabel: "28 to 200 g",
    rangeText: "3 to 30 yrs",
    startPct: 10,
    widthPct: 90,
    barClass: "bg-[#BA8E2D]",
  },
  {
    label: "Trafficking cocaine",
    sublabel: "200 to 400 g",
    rangeText: "7 to 30 yrs",
    startPct: 23.3,
    widthPct: 76.7,
    barClass: "bg-[#BA8E2D]",
  },
  {
    label: "Trafficking fentanyl",
    sublabel: "4 to 14 g",
    rangeText: "7 to 30 yrs",
    startPct: 23.3,
    widthPct: 76.7,
    barClass: "bg-[#BA8E2D]",
  },
  {
    label: "Trafficking cocaine",
    sublabel: "400 g or more",
    rangeText: "15 to 30 yrs",
    startPct: 50,
    widthPct: 50,
    barClass: "bg-[#8B2626]",
  },
];

const fieldTestStats = [
  { value: "773K", label: "drug arrests a year involve presumptive field tests" },
  { value: "30K", label: "possible wrongful arrests a year, per the study" },
  {
    value: "90%",
    label: "of prosecutors surveyed allow pleas without lab confirmation",
  },
];

const weekOneMoves = [
  "Get a lawyer before the pre-file window closes.",
  "Request the lab and the weight.",
  "Preserve gas station video, dash cams and phone location history.",
  "Ask about the seized property in the first call.",
  "Jail calls and texts are evidence, and a missed court date or drug test creates a brand new problem.",
];

const faqs = [
  {
    question: "Can police search my phone after a drug arrest?",
    answerText:
      "Generally not without a warrant. The U.S. Supreme Court held in Riley v. California that police need a warrant to search a phone seized during an arrest, with narrow emergency exceptions.",
    answerJsx: (
      <>
        Generally not without a warrant. The U.S. Supreme Court held in{" "}
        <a
          href="https://supreme.justia.com/cases/federal/us/573/373/"
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="font-semibold text-[#BA8E2D] underline"
        >
          Riley v. California
        </a>{" "}
        that police need a warrant to search a phone seized during an arrest,
        with narrow emergency exceptions.
      </>
    ),
  },
  {
    question: "Will the arrest stay on my record if the charges are dropped?",
    answerText:
      "Yes, until you seal or expunge it. Eligibility depends on how the case ended and on your prior history, so confirm it before you assume it.",
    answerJsx:
      "Yes, until you seal or expunge it. Eligibility depends on how the case ended and on your prior history, so confirm it before you assume it.",
  },
  {
    question:
      "Is drug court or pretrial diversion available for a first drug arrest?",
    answerText:
      "Often for first-time, nonviolent possession charges, but the State Attorney and the judge decide. Trafficking charges generally fall outside those programs.",
    answerJsx:
      "Often for first-time, nonviolent possession charges, but the State Attorney and the judge decide. Trafficking charges generally fall outside those programs.",
  },
  {
    question: "Can a judge order drug testing before I’m convicted?",
    answerText:
      "Yes. Testing can be a condition of pretrial release, and a missed or failed test can revoke your bond even if the charge is later dismissed.",
    answerJsx:
      "Yes. Testing can be a condition of pretrial release, and a missed or failed test can revoke your bond even if the charge is later dismissed.",
  },
];

const externalLinkRel = "nofollow noopener noreferrer";
const linkClass = "font-semibold text-[#BA8E2D] underline";
const PAGE_URL =
  "https://www.mcfloridalaw.com/blogs/what-happens-after-a-drug-arrest-in-florida";

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.mcfloridalaw.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blogs",
          item: "https://www.mcfloridalaw.com/blogs",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: whatHappensAfterADrugArrestInFloridaBlog.title,
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id": `${PAGE_URL}#blogposting`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": PAGE_URL,
      },
      headline: whatHappensAfterADrugArrestInFloridaBlog.title,
      name: whatHappensAfterADrugArrestInFloridaBlog.metaTitle,
      description: whatHappensAfterADrugArrestInFloridaBlog.metaDescription,
      url: PAGE_URL,
      image: {
        "@type": "ImageObject",
        url: `https://www.mcfloridalaw.com${whatHappensAfterADrugArrestInFloridaBlog.featuredImage.image.url}`,
        width: 1000,
        height: 510,
        caption: whatHappensAfterADrugArrestInFloridaBlog.featuredImage.caption,
        description:
          whatHappensAfterADrugArrestInFloridaBlog.featuredImage.description,
      },
      isPartOf: {
        "@type": "Blog",
        "@id": "https://www.mcfloridalaw.com/blogs#blog",
        name: "McCulloch Law Blog",
        url: "https://www.mcfloridalaw.com/blogs",
      },
      about: {
        "@type": "Thing",
        name: "Florida Drug Arrest Procedure and Defense",
      },
      keywords: [
        "what happens after a drug arrest in Florida",
        "Florida drug arrest booking process",
        "Florida Rule 3.130 first appearance",
        "Florida Statute 893.135 drug trafficking",
        "Florida Contraband Forfeiture Act 932.703",
        "Florida Statute 322.055 license suspension",
        "Tampa drug crimes lawyer",
      ],
      author: {
        "@type": "Person",
        name: "Drew McCulloch",
        url: "https://www.mcfloridalaw.com/about",
      },
      publisher: {
        "@type": "Organization",
        name: "McCulloch Law P.A.",
        url: "https://www.mcfloridalaw.com/",
        logo: {
          "@type": "ImageObject",
          url: "https://www.mcfloridalaw.com/images/logo.png",
        },
      },
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answerText,
        },
      })),
    },
  ],
};

export default async function WhatHappensAfterADrugArrestInFlorida() {
  const blogPostData = await GetAllPostData();
  const sidebarBlogs = [
    whatHappensAfterADrugArrestInFloridaBlog,
    ...(blogPostData?.data?.filter(
      (blog: { slug?: string }) =>
        blog?.slug !== whatHappensAfterADrugArrestInFloridaBlog.slug
    ) || []),
  ];
  const recentBlogs = sidebarBlogs
    .filter((blog: any) => blog?.published && blog?.slug)
    .slice(0, 10);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData).replace(/</g, "\\u003c"),
        }}
      />
      <BreadcrumbSection
        title="Blogs"
        subtitle="Find informative posts written to help you stay informed and better understand the legal landscape, and more."
      />

      <main className="max-w-[1620px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="flex flex-col lg:flex-row gap-10 xl:gap-20">
          <article className="w-full lg:flex-1 min-w-0">
            <figure className="mb-8">
              <div className="w-full overflow-hidden rounded-md bg-gray-50">
                <Image
                  src={
                    whatHappensAfterADrugArrestInFloridaBlog.featuredImage.image
                      .url
                  }
                  alt={
                    whatHappensAfterADrugArrestInFloridaBlog.featuredImage
                      .altText
                  }
                  title={
                    whatHappensAfterADrugArrestInFloridaBlog.featuredImage.title
                  }
                  data-description={
                    whatHappensAfterADrugArrestInFloridaBlog.featuredImage
                      .description
                  }
                  width={1000}
                  height={510}
                  priority
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm leading-6 text-gray-500">
                {whatHappensAfterADrugArrestInFloridaBlog.featuredImage.caption}
              </figcaption>
            </figure>

            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#BA8E2D]">
                Drug Crimes Defense | Tampa, Florida
              </p>
              <h1 className="mt-4 text-3xl md:text-5xl font-bold leading-tight text-[#1B2639]">
                {whatHappensAfterADrugArrestInFloridaBlog.title}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-gray-600">
                Published: December 15, 2026 | Updated: December 15, 2026 |
                McCulloch Law | Tampa Criminal Defense
              </p>
            </div>

            {/* Intro Summary Callout */}
            <section className="rounded-md border border-gray-200 bg-[#1B2639] p-6 md:p-8 text-white mb-10">
              <p className="text-lg md:text-2xl leading-relaxed text-justify">
                After a Florida drug arrest, you&apos;re booked, appear before a
                judge within 24 hours, and the State Attorney will decide on
                formal charges in about 30 days. In the meantime, the police can
                take your car or your cash and a conviction can result in your
                licence being suspended.
              </p>
            </section>

            {/* Key Points */}
            <section className="mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Key points
              </h2>
              <ul className="mt-5 grid gap-3">
                {keyPoints.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-gray-200 bg-white p-4 text-gray-700 shadow-sm flex items-start gap-3 font-semibold text-justify"
                  >
                    <span className="text-[#BA8E2D] font-bold text-lg leading-none mt-0.5">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-gray-700 leading-8 text-justify">
                There&apos;s the criminal case. There&apos;s the property case
                (that&apos;s your car, your cash and your phone). And
                there&apos;s the paper case (that&apos;s your licence, your job
                and your record). If you&apos;ve read our guide on{" "}
                <Link
                  href="/blogs/what-happens-after-a-dui-arrest-in-florida"
                  className={linkClass}
                >
                  what happens after a DUI arrest in Florida
                </Link>
                , you&apos;ll be familiar with the concept of 2 clocks. Drug
                arrests have 3.
              </p>
            </section>

            {/* Section 1: First 24 Hours */}
            <section className="space-y-5 text-gray-700 leading-8 mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                First 24 Hours After a Florida Drug Arrest Set Your Bond and
                Release Rules
              </h2>
              <p className="text-justify">
                In Hillsborough County, you&apos;re booked at the Orient Road
                Jail. Fingerprints, photographs, a medical screening, and your
                property get inventoried. Then the clock starts. Under{" "}
                <a
                  href="https://www-media.floridabar.org/uploads/2026/08/2026_01-JUL-Criminal-Procedure-Rules-7-13-2026-2.pdf"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  Florida Rule of Criminal Procedure 3.130
                </a>
                , every arrested person gets a first appearance before a judge
                within 24 hours, weekends included.
              </p>
              <p className="text-justify">
                Look at what happens in that room. The judge checks probable
                cause from the arrest affidavit and sets bond and release
                conditions. Nobody tests the powder. Nobody weighs anything. The
                officer&apos;s version is the only version unless someone speaks
                up for you. That&apos;s why I treat this hearing as the first
                real fight, and our walkthrough of the{" "}
                <Link
                  href="/blogs/your-first-court-appearance-explained-by"
                  className={linkClass}
                >
                  first court appearance
                </Link>{" "}
                covers the courtroom mechanics.
              </p>
              <p className="text-justify">
                Release conditions are the part people underestimate. In drug
                cases, a judge can order drug testing, travel limits and regular
                check-ins before you&apos;ve been convicted of anything. One
                missed test can put you back in jail over a case you might win.
              </p>
            </section>

            {/* 4 Deadline Stat Cards */}
            <section className="my-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {deadlineStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-md bg-gray-50 border border-gray-200 p-5 text-center flex flex-col justify-center"
                >
                  <div className="text-4xl font-extrabold text-[#BA8E2D]">
                    {stat.value}
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed font-semibold">
                    {stat.label}
                  </p>
                </div>
              ))}
            </section>

            {/* Section 2: How Long Does the State Have to File Drug Charges */}
            <section className="space-y-5 text-gray-700 leading-8 mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                How Long Does the State Have to File Drug Charges After an
                Arrest?
              </h2>
              <p className="text-justify">
                So you&apos;re out, or you&apos;re not, and the next question is
                what the State Attorney&apos;s Office for the 13th Judicial
                Circuit does. Nobody files charges at the arrest. The arrest is
                a police decision. The charge is a prosecutor&apos;s decision,
                and there&apos;s a window in between.
              </p>
              <p className="text-justify">
                If you&apos;re in custody on a felony,{" "}
                <a
                  href="https://floridarules.net/fl-rule/pretrial-probable-cause-determinations-and-adversary-preliminary-hearings/"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  Rule 3.133
                </a>{" "}
                gives you the right to an adversary preliminary hearing when no
                formal charge arrives{" "}
                <strong className="font-bold text-[#1B2639]">
                  within 21 days
                </strong>
                .{" "}
                <a
                  href="https://www.courtrules.net/florida/florida-criminal-procedure/rule-3-134"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  Rule 3.134
                </a>{" "}
                sets the outer limit for in-custody defendants at{" "}
                <strong className="font-bold text-[#1B2639]">30 days</strong>.
                The chart below puts every deadline in this guide on one axis,
                including two that don&apos;t belong to the criminal case at
                all. Hold onto the 5 and the 15. We&apos;ll need them when we
                get to seized property.
              </p>

              {/* Chart 1: The clock after a Florida drug arrest */}
              <div className="my-8 rounded-md border border-gray-200 bg-white p-5 md:p-6 shadow-sm">
                <h3 className="text-lg md:text-xl font-bold text-[#1B2639] mb-4">
                  The clock after a Florida drug arrest
                </h3>
                <div className="overflow-x-auto">
                  <div className="min-w-[580px] grid grid-cols-7 gap-3 items-end pt-4">
                    {clockBars.map((bar) => (
                      <div
                        key={bar.label}
                        className="flex flex-col items-center justify-end"
                      >
                        <div className="w-full flex flex-col items-center justify-end border-b border-gray-300 pb-2 min-h-[220px]">
                          <span className="text-sm font-bold text-[#1B2639] mb-1.5">
                            {bar.days}
                          </span>
                          <div
                            style={{ height: `${bar.heightPx}px` }}
                            className={`w-full max-w-[60px] rounded-t-sm ${bar.colorClass}`}
                          />
                        </div>
                        <div className="pt-2 text-[11px] text-center font-medium text-gray-700 leading-tight">
                          {bar.label}
                          <span className="sr-only"> — {bar.days} days</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-4 pt-3 border-t border-gray-100 text-xs text-gray-500">
                  Sources: Fla. R. Crim. P. 3.130, 3.133, 3.134, 3.191 and Fla.
                  Stat. 932.703. Calendar days unless noted.
                </p>
              </div>

              <p className="text-justify">
                Drew McCulloch spent more than four years as an Assistant State
                Attorney in Tampa, so he knows what a prosecutor wants to see in
                that window and what makes them stop reading. Our{" "}
                <Link
                  href="/criminal-defense-lawyer-tampa-fl"
                  className={linkClass}
                >
                  Tampa criminal defense lawyer
                </Link>{" "}
                page lays out how we use it.
              </p>
            </section>

            {/* Section 3: What Charge Will You Actually Face */}
            <section className="space-y-5 text-gray-700 leading-8 mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                What Charge Will You Actually Face? Weight, Place and Possession
              </h2>
              <p className="text-justify">
                All subsequent outcomes depend on 3 main drivers: quantity,
                location, and ownership.{" "}
                <strong className="font-bold text-[#1B2639]">
                  Start with how much.
                </strong>{" "}
                Possessing a controlled substance without a valid prescription
                is a 3rd-degree felony under{" "}
                <a
                  href="https://codes.findlaw.com/fl/title-xlvi-crimes/fl-st-sect-893-13/"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  section 893.13(6)(a)
                </a>
                , which means up to 5 years and a $5,000 fine. 20 grams of
                cannabis or less drops to a 1st-degree misdemeanor with up to a
                year in county jail.
              </p>
              <p className="text-justify">
                Cross the weight line and it stops being possession. Under{" "}
                <a
                  href="https://www.flsenate.gov/Laws/Statutes/2025/893.135"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  section 893.135
                </a>
                , trafficking is about weight and not intent.
              </p>

              {/* Chart 2: What the charge level puts on the table */}
              <div className="my-8 rounded-md border border-gray-200 bg-white p-5 md:p-6 shadow-sm">
                <h3 className="text-lg md:text-xl font-bold text-[#1B2639] mb-5">
                  What the charge level puts on the table
                </h3>
                <div className="space-y-4">
                  {chargeExposureBars.map((row) => (
                    <div
                      key={`${row.label}-${row.sublabel}`}
                      className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center"
                    >
                      <div className="md:col-span-4 text-xs sm:text-sm leading-snug">
                        <div className="font-bold text-[#1B2639]">
                          {row.label}
                        </div>
                        <div className="text-gray-500">{row.sublabel}</div>
                      </div>
                      <div className="md:col-span-6">
                        <div className="relative h-7 w-full bg-gray-100 rounded-sm overflow-hidden">
                          <div
                            style={{
                              marginLeft: `${row.startPct}%`,
                              width: `${row.widthPct}%`,
                            }}
                            className={`h-full rounded-sm ${row.barClass}`}
                          />
                        </div>
                      </div>
                      <div className="md:col-span-2 text-xs sm:text-sm font-bold text-[#1B2639] md:text-right">
                        {row.rangeText}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 pt-3 border-t border-gray-100 text-xs text-gray-500">
                  Years of exposure (mandatory minimum to statutory maximum).
                  Sources: Fla. Stat. 775.082, 893.13 and 893.135. A zero floor
                  means no mandatory minimum. Fines not shown.
                </p>
              </div>

              <p className="text-justify">
                <strong className="font-bold text-[#1B2639]">
                  Next is where
                </strong>
                . Sale or delivery near a school, park, or other protected
                location carries an enhanced charge, and in dense parts of
                Tampa, 1,000 feet reaches farther than you&apos;d expect.{" "}
                <strong className="font-bold text-[#1B2639]">
                  Last is whose
                </strong>
                . Most of the possession cases I&apos;d call weak are
                constructive possession cases. The drugs weren&apos;t on you.
                They were in a console with three people in the car, or in a
                bedroom shared by two.
              </p>
            </section>

            {/* Mid-Page Dark Navy CTA */}
            <section className="my-10 rounded-md bg-[#1B2639] p-6 md:p-8 text-white text-center">
              <h2 className="text-xl md:text-2xl font-bold text-[#BA8E2D] uppercase tracking-wider">
                Arrested on a Drug Charge in Tampa?
              </h2>
              <p className="mt-2 text-white/85 font-semibold">
                Talk to a former Hillsborough County prosecutor before you talk
                to anyone else.
              </p>
              <p className="mt-2 text-sm text-white/75">
                238 East Davis Boulevard, Suite 202, Tampa, FL 33606 | Available
                24/7
              </p>
              <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href="tel:8134442817"
                  className="inline-flex items-center justify-center font-bold px-6 py-3 bg-[#BA8E2D] text-white rounded hover:bg-[#BA8E2D]/90 transition-colors"
                >
                  Call (813) 444-2817
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center font-bold px-6 py-3 bg-white text-[#1B2639] rounded hover:bg-gray-100 transition-colors"
                >
                  Schedule your free consultation
                </Link>
              </div>
            </section>

            {/* Section 4: Never Accept a Drug Plea Deal Before a Crime Lab */}
            <section className="space-y-5 text-gray-700 leading-8 mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Never Accept a Drug Plea Deal Before a Crime Lab Confirms the
                Substance
              </h2>
              <p className="text-justify">
                The fundamental purpose of these testing kits are merely for the
                purpose of doing the screening. In 2024, the{" "}
                <a
                  href="https://www.law.upenn.edu/institutes/quattronecenter/reports/field-drug-test-study/"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  Quattrone Center at Penn Carey Law
                </a>{" "}
                ran the first national survey of how agencies use them. Coverage
                of the study noted that the Jacksonville Sheriff&apos;s Office
                stopped using its cocaine kits after common cold medicines
                triggered false positives.
              </p>

              {/* 3 Field Test Stat Cards */}
              <div className="my-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {fieldTestStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-md bg-gray-50 border border-gray-200 p-5 text-center"
                  >
                    <div className="text-4xl font-extrabold text-[#BA8E2D]">
                      {stat.value}
                    </div>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed font-semibold">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <blockquote className="border-l-4 border-[#BA8E2D] bg-gray-50 p-5 italic text-gray-800 my-6">
                &ldquo;Never designed or intended to provide conclusive
                evidence.&rdquo;
                <cite className="block mt-2 text-sm font-semibold text-gray-700 not-italic">
                  &mdash;{" "}
                  <strong className="text-[#1B2639]">Ross Miller</strong>,
                  Assistant Director, Quattrone Center, on field drug test kits
                </cite>
              </blockquote>

              <p className="text-justify">
                A lab result often arrives after the first plea offer does, and
                that gap is where a bad plea gets made. So the first things we
                ask for are the lab report, the weight and the chain of custody.
                Remember the{" "}
                <strong className="font-bold text-[#1B2639]">28-gram</strong>{" "}
                line from the table? A substance that weighs{" "}
                <strong className="font-bold text-[#1B2639]">27.9 grams</strong>{" "}
                on one scale and{" "}
                <strong className="font-bold text-[#1B2639]">28.1</strong> on
                another is a felony in one version of the facts and trafficking
                in the other. Trafficking cases often come down to how the
                substance was weighed and stored.
              </p>
            </section>

            {/* Section 5: Can Police Keep Your Car and Cash */}
            <section className="space-y-5 text-gray-700 leading-8 mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Can Police Keep Your Car and Cash After a Florida Drug Arrest?
              </h2>
              <p className="text-justify">
                <strong className="font-bold text-[#1B2639]">
                  Now the property case.
                </strong>{" "}
                This is the one nobody mentions, and it&apos;s why I told you to
                hold onto 2 numbers. Under the Florida Contraband Forfeiture
                Act, police can seize a vehicle, cash or other property they say
                was used in a drug offense. It&apos;s a civil action. It&apos;s
                separate from your criminal case, and winning one doesn&apos;t
                automatically win the other.
              </p>
              <p className="text-justify">
                The seizing agency has to mail notice within 5 working days.
                After you receive it you have 15 days to request an adversarial
                preliminary hearing, and under{" "}
                <a
                  href="https://www.flsenate.gov/Laws/Statutes/2025/932.703"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  section 932.703
                </a>{" "}
                that hearing is supposed to happen within 10 days of your
                request or as soon as practicable.
              </p>
              <p className="text-justify">
                So, yeah. If a deputy took your truck, your{" "}
                <Link href="/tampa-drug-crimes-lawyer" className={linkClass}>
                  Tampa drug crimes lawyer
                </Link>{" "}
                should be thinking about that truck on day one.
              </p>
            </section>

            {/* Section 6: Mandatory License Suspension & Record Risks */}
            <section className="space-y-5 text-gray-700 leading-8 mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Florida Drug Conviction Triggers a Mandatory License Suspension
                and Permanent Record Risks
              </h2>
              <p className="text-justify">
                <strong className="font-bold text-[#1B2639]">
                  Third case, the paper case
                </strong>
                .{" "}
                <a
                  href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0322/Sections/0322.055.html"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  Section 322.055 of the Florida Statutes
                </a>{" "}
                directs the court to suspend the license of an adult convicted
                of possession, sale or trafficking. The suspension runs for 6
                months or until an evaluation and any required treatment are
                complete, and a restricted business license is possible when the
                court finds a compelling circumstance.
              </p>
              <p className="text-justify">
                Beyond the license, employers run background checks, and an
                arrest can show up. A conviction is worse. Our breakdown of the{" "}
                <Link
                  href="/blogs/difference-between-misdemeanor-and-felony-in-florida"
                  className={linkClass}
                >
                  difference between a misdemeanor and a felony in Florida
                </Link>{" "}
                explains why that single label follows you onto every
                application.
              </p>
              <p className="text-justify">
                And the law keeps moving. Florida&apos;s 2026 session created a
                new trafficking offense for xylazine, the animal tranquilizer
                showing up in street opioids, which took effect{" "}
                <a
                  href="https://www.fox13news.com/news/new-florida-laws-begin-oct-1-what-you-need-know"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  October 1, 2026
                </a>
                . If your arrest touched an unfamiliar substance, the exact name
                on the lab report matters more than ever.
              </p>

              <blockquote className="border-l-4 border-[#BA8E2D] bg-gray-50 p-5 italic text-gray-800 my-6">
                &ldquo;The first 24 hours decide more than people realize. Bond,
                the charge and the story the police report tells all get set at
                that first hearing, and most people walk in alone.&rdquo;
                <cite className="block mt-2 text-sm font-semibold text-gray-700 not-italic">
                  &mdash;{" "}
                  <strong className="text-[#1B2639]">Drew McCulloch,</strong>{" "}
                  McCulloch Law, P.A.
                </cite>
              </blockquote>
            </section>

            {/* Section 7: 5 Immediate Moves in Week One */}
            <section className="space-y-5 text-gray-700 leading-8 mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                5 Immediate Moves in Week One to Protect Yourself
              </h2>
              <p className="text-justify">
                Here&apos;s the short version, and it ties all 3 cases together.
              </p>
              <ul className="mt-4 grid gap-3">
                {weekOneMoves.map((move) => (
                  <li
                    key={move}
                    className="rounded-md border border-gray-200 bg-white p-4 text-gray-700 shadow-sm flex items-start gap-3 font-semibold text-justify"
                  >
                    <span className="text-[#BA8E2D] font-bold text-lg leading-none mt-0.5">
                      ✓
                    </span>
                    <span>{move}</span>
                  </li>
                ))}
              </ul>
              <p className="text-justify">
                McCulloch Law, P.A. is a Tampa firm built around that very
                sequence. As a prosecutor, Drew tried well over 100 cases to
                verdict and has done hundreds of trials in Florida since 2010.
                He&apos;s now the one reading your arrest affidavit, your lab
                report and your forfeiture notice from the defense end and he
                knows which one of those the State is hoping you&apos;ll skip.
              </p>
            </section>

            {/* Bottom Contact Box */}
            <section className="my-12 rounded-md bg-gray-50 border border-gray-200 p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Your Window Is Open Right Now
              </h2>
              <div className="mt-4 text-gray-800 space-y-1">
                <p className="font-bold text-lg text-[#1B2639]">
                  McCulloch Law, P.A.
                </p>
                <p>238 East Davis Boulevard, Suite 202, Tampa, FL 33606</p>
                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <a
                    href="tel:8134442817"
                    className="inline-flex items-center justify-center font-bold px-5 py-3 border border-[#BA8E2D] text-[#8A6516] rounded hover:bg-[#BA8E2D] hover:text-white transition-colors"
                  >
                    Call (813) 444-2817
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center font-bold px-5 py-3 bg-[#1B2639] text-white rounded hover:bg-[#1B2639]/90 transition-colors"
                  >
                    Schedule your free consultation
                  </Link>
                </div>
              </div>
            </section>

            {/* FAQ Section */}
            <section className="mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                FAQ
              </h2>
              <div className="mt-6 space-y-4">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-md border border-gray-200 p-5"
                  >
                    <h3 className="text-lg font-bold text-[#1B2639]">
                      {faq.question}
                    </h3>
                    <p className="mt-2 leading-7 text-gray-700 text-justify">
                      {faq.answerJsx}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <p className="mt-10 border-t border-gray-200 pt-6 text-sm leading-6 text-gray-500 italic text-justify">
              This article is for general informational purposes and does not
              form an attorney-client relationship. For help with a criminal
              defense matter in Florida, contact McCulloch Law, P.A.
            </p>
          </article>

          <aside className="w-full lg:max-w-[400px] lg:shrink-0 h-full lg:h-[1000px] overflow-y-auto p-3 rounded-lg">
            <h2 className="font-medium text-3xl md:text-4xl text-black border-b-2 pb-4 mb-6">
              Recent Blogs
            </h2>

            {recentBlogs.length > 0 ? (
              recentBlogs.map((blog: any) => (
                <Link
                  key={blog.slug}
                  href={`/blogs/${blog.slug}`}
                  className="flex items-start gap-3 ps-3 py-3 shadow bg-white my-3"
                >
                  <div className="relative w-[100px] h-[66px] shrink-0 overflow-hidden rounded bg-gray-50">
                    <Image
                      fill
                      sizes="100px"
                      src={
                        blog.featuredImage?.image?.url ||
                        "/images/placeholder.jpg"
                      }
                      alt={blog.featuredImage?.altText || blog.title}
                      className="object-cover"
                    />
                  </div>
                  <div className="font-bold text-black line-clamp-2">
                    {blog.title}
                  </div>
                </Link>
              ))
            ) : (
              <p className="text-sm text-gray-500">No blogs available</p>
            )}
          </aside>
        </div>
      </main>
    </>
  );
}
