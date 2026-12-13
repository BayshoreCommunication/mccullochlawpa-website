import BreadcrumbSection from "@/components/shared/BreadcrumbSection";
import { howCriminalChargesAffectYourFutureEmploymentInFloridaBlog } from "@/components/static-blogs/staticBlogData";
import GetAllPostData from "@/lib/GetPostData";
import Image from "next/image";
import Link from "next/link";

const keyPoints = [
  "An arrest, a pending charge, and a conviction carry different weight with employers and different legal limits.",
  "The EEOC rescinded its 2012 arrest and conviction guidance on October 28, 2026.",
  "Florida has no statewide fair chance law for private employers.",
  "An adult adjudication of guilt closes the sealing door.",
  "A dismissal, no-file, acquittal, or withheld adjudication can keep it open.",
  "Domestic violence offenses, felony battery, and drug trafficking can never be sealed, even when a judge withholds adjudication.",
];

const statCards = [
  {
    value: "2 to 1",
    label: "EEOC vote on October 28, 2026 to rescind its arrest and conviction guidance",
  },
  {
    value: "7",
    label: "years a non-conviction arrest can be reported on jobs paying under $75,000",
  },
  {
    value: "1",
    label: "sealing or expunction generally available under Florida’s main statutes",
  },
  {
    value: "0",
    label: "sealing routes after an adult adjudication of guilt, outside narrow exceptions",
  },
];

const reportingLimitBars = [
  {
    label: "Arrest, no conviction (pay under $75,000)",
    valueText: "7 years",
    widthClass: "w-[68%]",
    barClass: "bg-[#1B2639] text-white",
    hasArrow: false,
  },
  {
    label: "Arrest, no conviction (pay $75,000 or more)",
    valueText: "No federal cap",
    widthClass: "w-full",
    barClass: "bg-[#BA8E2D] text-white",
    hasArrow: true,
  },
  {
    label: "Conviction (any pay level)",
    valueText: "No federal or Florida cap",
    widthClass: "w-full",
    barClass: "bg-[#8B2626] text-white",
    hasArrow: true,
  },
  {
    label: "Dismissed or acquitted then sealed",
    valueText: "Hidden from most employers once sealed",
    widthClass: "w-[14%] min-w-[28px]",
    barClass: "bg-[#1E6B73] text-white",
    inlineNote: true,
    hasArrow: false,
  },
];

const legalGuardrailsRows = [
  {
    layer: "EEOC 2012 guidance",
    whatItDoes: "Urged individualized review of arrest and conviction records",
    theGap: "Rescinded October 28, 2026",
  },
  {
    layer: "Title VII",
    whatItDoes:
      "Bars discrimination based on race, color, religion, sex, or national origin",
    theGap: "A criminal record is not itself a protected trait",
  },
  {
    layer: "Fair Credit Reporting Act",
    whatItDoes:
      "Requires notice before adverse action and caps non-conviction arrests at seven years under $75,000",
    theGap: "No cap on convictions",
  },
  {
    layer: "Florida Statute 112.011",
    whatItDoes:
      "Limits public employers to felonies and first-degree misdemeanors directly related to the job",
    theGap: "Does not reach private employers",
  },
  {
    layer: "Gainesville ordinance",
    whatItDoes:
      "Delays criminal history questions for private employers with 15 or more workers",
    theGap: "Applies only in Gainesville",
  },
];

const courtOutcomeRows = [
  {
    outcome: "Dismissed, no-filed, or acquitted",
    recordClearing:
      "Eligible for sealing or expunction, and some dismissals seal automatically",
    employerVisibility: "Visible until cleared, then hidden from most employers",
  },
  {
    outcome: "Diversion completed",
    recordClearing:
      "Charge dismissed on completion, then eligible if you otherwise qualify",
    employerVisibility: "Same as above once cleared",
  },
  {
    outcome: "Adjudication withheld",
    recordClearing: "Sealing available for most offenses",
    employerVisibility:
      "Visible until sealed, and some boards and agencies treat it like a conviction",
  },
  {
    outcome: "Adjudicated guilty",
    recordClearing: "No sealing or expunction",
    employerVisibility: "Permanent, with no Florida reporting limit",
  },
];

const unsealableOffenses = [
  "Assault or battery on a family or household member",
  "Aggravated assault",
  "Felony battery, domestic battery by strangulation, and aggravated battery",
  "Burglary of a dwelling, robbery",
  "Drug trafficking, manufacturing a controlled substance",
  "Violations of the Florida Communications Fraud Act",
];

const confinementBars = [
  {
    level: "2nd degree misdemeanor",
    maxText: "60 days",
    heightPx: 14,
    coveredByRule: false,
  },
  {
    level: "1st degree misdemeanor",
    maxText: "364 days",
    heightPx: 26,
    coveredByRule: true,
  },
  {
    level: "3rd degree felony",
    maxText: "5 years",
    heightPx: 54,
    coveredByRule: true,
  },
  {
    level: "2nd degree felony",
    maxText: "15 years",
    heightPx: 112,
    coveredByRule: true,
  },
  {
    level: "1st degree felony",
    maxText: "30 years",
    heightPx: 184,
    coveredByRule: true,
  },
];

const faqs = [
  {
    question: "Do pending charges show up on a background check?",
    answer:
      "Often, yes. Court records are public, and many screeners pull them. A pending charge can surface until the case ends and the record is cleared.",
  },
  {
    question:
      "Can I answer no to a conviction question after a withheld adjudication?",
    answer:
      "Often yes, because a withhold isn’t an adjudication of guilt. The exact wording controls, so confirm with your lawyer before you check the box.",
  },
  {
    question: "Who can still see a sealed record in Florida?",
    answer:
      "Most private employers can’t. Criminal justice agencies and certain state agencies can still access it, and some applications require you to disclose it.",
  },
  {
    question:
      "Can I get a professional license with a criminal record in Florida?",
    answer:
      "Often yes. Section 112.011 limits denials to felony and first-degree misdemeanor convictions directly related to the occupation, though regulated fields add their own rules.",
  },
];

const externalLinkRel = "nofollow noopener noreferrer";
const linkClass = "font-semibold text-[#BA8E2D] underline";

const PAGE_URL =
  "https://www.mcfloridalaw.com/blogs/how-criminal-charges-affect-your-future-employment-in-florida";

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
          name: howCriminalChargesAffectYourFutureEmploymentInFloridaBlog.title,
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
      headline: howCriminalChargesAffectYourFutureEmploymentInFloridaBlog.title,
      name: howCriminalChargesAffectYourFutureEmploymentInFloridaBlog.metaTitle,
      description:
        howCriminalChargesAffectYourFutureEmploymentInFloridaBlog.metaDescription,
      url: PAGE_URL,
      image: {
        "@type": "ImageObject",
        url: `https://www.mcfloridalaw.com${howCriminalChargesAffectYourFutureEmploymentInFloridaBlog.featuredImage.image.url}`,
        width: 1000,
        height: 510,
        caption:
          howCriminalChargesAffectYourFutureEmploymentInFloridaBlog.featuredImage
            .caption,
        description:
          howCriminalChargesAffectYourFutureEmploymentInFloridaBlog.featuredImage
            .description,
      },
      isPartOf: {
        "@type": "Blog",
        "@id": "https://www.mcfloridalaw.com/blogs#blog",
        name: "McCulloch Law Blog",
        url: "https://www.mcfloridalaw.com/blogs",
      },
      about: {
        "@type": "Thing",
        name: "Florida Criminal Records and Employment Law",
      },
      keywords: [
        "criminal charges and employment Florida",
        "Florida background check laws",
        "EEOC 2026 rescission",
        "Florida record sealing and expunction",
        "Florida Statute 943.0585",
        "Florida Statute 112.011",
        "adjudication withheld Florida",
        "Tampa criminal defense lawyer",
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
      datePublished: "2026-12-07",
      dateModified: "2026-12-07",
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default async function HowCriminalChargesAffectYourFutureEmploymentInFlorida() {
  const blogPostData = await GetAllPostData();
  const sidebarBlogs = [
    howCriminalChargesAffectYourFutureEmploymentInFloridaBlog,
    ...(blogPostData?.data?.filter(
      (blog: { slug?: string }) =>
        blog?.slug !==
        howCriminalChargesAffectYourFutureEmploymentInFloridaBlog.slug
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
                    howCriminalChargesAffectYourFutureEmploymentInFloridaBlog
                      .featuredImage.image.url
                  }
                  alt={
                    howCriminalChargesAffectYourFutureEmploymentInFloridaBlog
                      .featuredImage.altText
                  }
                  title={
                    howCriminalChargesAffectYourFutureEmploymentInFloridaBlog
                      .featuredImage.title
                  }
                  data-description={
                    howCriminalChargesAffectYourFutureEmploymentInFloridaBlog
                      .featuredImage.description
                  }
                  width={1000}
                  height={510}
                  priority
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm leading-6 text-gray-500">
                {
                  howCriminalChargesAffectYourFutureEmploymentInFloridaBlog
                    .featuredImage.caption
                }
              </figcaption>
            </figure>

            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#BA8E2D]">
                McCulloch Law P.A. | Tampa Bay Criminal Defense Attorneys
              </p>
              <h1 className="mt-4 text-3xl md:text-5xl font-bold leading-tight text-[#1B2639]">
                {howCriminalChargesAffectYourFutureEmploymentInFloridaBlog.title}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-gray-600">
                Published: December 7, 2026 | Updated: December 7, 2026 |
                McCulloch Law P.A. | Tampa Bay Criminal Defense Attorneys
              </p>
            </div>

            {/* Intro Summary Callout */}
            <section className="rounded-md border border-gray-200 bg-[#1B2639] p-6 md:p-8 text-white mb-10">
              <p className="text-lg md:text-2xl leading-relaxed text-justify">
                Depending on the outcome of the criminal charges (if they are
                dismissed, not guilty, or successfully diverted), it may be
                possible to seal them. If you&apos;re found guilty, then
                it&apos;s normally not possible to seal them. In Florida,
                private employers can ask about charges. Therefore depending on
                what result you reach in court is the best protection for you.
              </p>
            </section>

            {/* Key Points */}
            <section className="mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                KEY POINTS
              </h2>
              <ul className="mt-5 grid gap-3">
                {keyPoints.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-gray-200 bg-white p-4 text-gray-700 shadow-sm font-semibold text-justify"
                  >
                    ● {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* Stat Cards */}
            <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 mb-12">
              {statCards.map((item) => (
                <div
                  key={item.label}
                  className="rounded-md bg-[#1B2639] border border-gray-200 p-5 text-center text-white flex flex-col justify-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-[#BA8E2D]">
                    {item.value}
                  </div>
                  <p className="mt-2 text-xs leading-5 text-gray-200 font-medium">
                    {item.label}
                  </p>
                </div>
              ))}
            </section>

            {/* Section 1: Federal Hiring Guardrails Ended in October 2026 */}
            <section className="space-y-5 text-gray-700 leading-8 mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Federal Hiring Guardrails Ended in October 2026
              </h2>
              <p className="text-justify">
                On October 28, 2026, the EEOC voted 2 to 1 to{" "}
                <a
                  href="https://www.eeoc.gov/newsroom/eeoc-votes-rescind-enforcement-guidance-arrest-and-conviction-records"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  rescind its 2012 guidance
                </a>{" "}
                on arrest and conviction records, effective immediately. For 14
                years that guidance told employers that blanket bans and
                arrest-based rejections could violate Title VII. Title VII
                itself didn&apos;t change, but the roadmap did. Employers that
                built careful screening policies around it can keep them, and
                employers who found the old guidance annoying just got more
                room.
              </p>

              <div className="rounded-md border-l-4 border-[#BA8E2D] bg-gray-50 p-6 italic text-gray-800 my-6">
                <p className="text-lg text-justify">
                  &ldquo;&hellip;reaffirms the agency&apos;s commitment to
                  enforce Title VII consistent with the Constitution.&rdquo;
                </p>
                <p className="mt-3 font-semibold not-italic text-[#1B2639]">
                  Andrea Lucas, EEOC Chair, announcing the rescission
                </p>
              </div>

              <p className="text-justify">
                Florida never built its own cushion for private jobs.
                There&apos;s no statewide ban-the-box law covering private
                employers, so a Tampa company can ask about charges on the first
                application. Florida is an at-will state, which means a private
                employer can usually act on a pending charge without waiting for
                a verdict. Gainesville has its own fair chance ordinance.
                However, Tampa isn&apos;t Gainesville.
              </p>

              <p className="text-justify">
                What survives is the Fair Credit Reporting Act. When an employer
                uses a screening company, it has to{" "}
                <a
                  href="https://files.consumerfinance.gov/f/documents/cfpb_background-screening-report_handout_2021-08.pdf"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  hand you a copy of the report and a summary of your rights
                </a>{" "}
                before it acts on anything in there.
              </p>

              {/* Figure 1 Visual Chart */}
              <div className="my-8 rounded-md border border-gray-200 bg-white p-5 md:p-6 shadow-sm">
                <div className="space-y-4">
                  {reportingLimitBars.map((bar) => (
                    <div
                      key={bar.label}
                      className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center"
                    >
                      <div className="md:col-span-4 text-xs sm:text-sm font-semibold text-[#1B2639] leading-snug">
                        {bar.label}
                      </div>
                      <div className="md:col-span-8 flex items-center gap-3">
                        {bar.inlineNote ? (
                          <>
                            <div
                              className={`h-8 rounded-sm ${bar.barClass} ${bar.widthClass} shrink-0`}
                            />
                            <span className="text-xs sm:text-sm font-bold text-[#1E6B73]">
                              {bar.valueText}
                            </span>
                          </>
                        ) : (
                          <div className="w-full bg-gray-100 rounded-sm overflow-hidden">
                            <div
                              className={`h-9 px-3 flex items-center justify-end text-xs sm:text-sm font-bold rounded-sm ${bar.barClass} ${bar.widthClass}`}
                            >
                              <span>
                                {bar.valueText}
                                {bar.hasArrow ? " →" : ""}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 pt-3 border-t border-gray-100 text-xs text-gray-500 italic text-justify">
                  Figure 1. How long each record type can be reported to an
                  employer under the Fair Credit Reporting Act and Florida
                  sealing rules.
                </p>
              </div>

              {/* Legal Guardrails Table */}
              <div className="overflow-x-auto rounded-md border border-gray-200 my-6">
                <table className="w-full min-w-[600px] text-left border-collapse">
                  <thead>
                    <tr className="bg-[#1B2639] text-xs md:text-sm font-bold uppercase tracking-wide text-white">
                      <th className="p-3 md:p-4">Layer</th>
                      <th className="p-3 md:p-4">What it does</th>
                      <th className="p-3 md:p-4">The gap</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
                    {legalGuardrailsRows.map((row) => (
                      <tr key={row.layer} className="bg-white">
                        <td className="bg-gray-50 p-3 md:p-4 font-bold text-[#1B2639] align-top">
                          {row.layer}
                        </td>
                        <td className="p-3 md:p-4 font-semibold align-top">
                          {row.whatItDoes}
                        </td>
                        <td className="p-3 md:p-4 font-semibold text-[#1B2639] align-top">
                          {row.theGap}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 2: Your Court Outcome Controls What HR Sees */}
            <section className="space-y-5 text-gray-700 leading-8 mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Your Court Outcome Controls What HR Sees on a Background Check
              </h2>
              <p className="text-justify">
                Look, every Florida case ends 1 of 4 ways, and the employment
                equation changes completely with each one. Florida&apos;s
                sealing and expunction statutes,{" "}
                <a
                  href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0900-0999/0943/Sections/0943.0585.html"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  sections 943.059 and 943.0585
                </a>
                , hinge on whether you have ever been adjudicated guilty as an
                adult. If yes,{" "}
                <a
                  href="https://www.fdle.state.fl.us/Seal-and-Expunge-Process/Reasons-for-Denial"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  FDLE denies the certificate of eligibility
                </a>
                , and that includes DUI and other criminal driving offenses. A
                clean dismissal today can&apos;t be sealed if you were
                adjudicated guilty of something years ago.
              </p>

              {/* Court Outcomes Table */}
              <div className="overflow-x-auto rounded-md border border-gray-200 my-6">
                <table className="w-full min-w-[600px] text-left border-collapse">
                  <thead>
                    <tr className="bg-[#1B2639] text-xs md:text-sm font-bold uppercase tracking-wide text-white">
                      <th className="p-3 md:p-4">Outcome</th>
                      <th className="p-3 md:p-4">Record clearing</th>
                      <th className="p-3 md:p-4">What an employer can see</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
                    {courtOutcomeRows.map((row) => (
                      <tr key={row.outcome} className="bg-white">
                        <td className="bg-gray-50 p-3 md:p-4 font-bold text-[#1B2639] align-top">
                          {row.outcome}
                        </td>
                        <td className="p-3 md:p-4 font-semibold align-top">
                          {row.recordClearing}
                        </td>
                        <td className="p-3 md:p-4 font-semibold align-top">
                          {row.employerVisibility}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-justify">
                Florida also generally allows one sealing or expunction under
                those statutes. Burn it on a minor case and the next one has
                nothing to work with. A bill that would have loosened that
                one-shot rule, and let people seal certain nonviolent
                misdemeanor convictions,{" "}
                <a
                  href="https://flsenate.gov/Session/Bill/2026/810/ByVersion"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  died in committee on March 13, 2026
                </a>
                . So that&apos;s where the law stands heading into 2027.
                It&apos;s a one-shot system, and a conviction is the end of the
                line.
              </p>

              <p className="text-justify">
                Diversion deserves more attention than it gets. In Hillsborough
                County, the{" "}
                <a
                  href="https://sao13th.com/services/charged-with-a-crime/"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  Misdemeanor Intervention Program
                </a>{" "}
                serves first-time misdemeanor defendants, and nobody gets in
                without the State Attorney&apos;s consent. The assigned
                prosecutor decides eligibility. That makes the early weeks of a
                case the real battleground, because only the State Attorney
                decides whether a charge gets filed, kept, or dropped, a point
                we unpack in our guide on whether{" "}
                <Link
                  href="/blogs/can-domestic-violence-charges-be-dropped-in-florida"
                  className={linkClass}
                >
                  domestic violence charges can be dropped in Florida
                </Link>
                .
              </p>
            </section>

            {/* Mid-Page Gold CTA Box */}
            <section className="my-12 rounded-md bg-[#BA8E2D] p-6 md:p-8 text-white text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                FREE CONSULTATION
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-bold">
                Facing a Charge in Tampa Bay?
              </h2>
              <p className="mt-4 leading-8">
                Talk to a former Hillsborough County prosecutor. Confidential
                and available around the clock.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 items-center justify-center">
                <a
                  href="tel:8134442817"
                  className="inline-block bg-white px-6 py-3 font-semibold text-[#1B2639] rounded shadow-sm hover:bg-gray-100 transition"
                >
                  (813) 444-2817
                </a>
                <Link
                  href="/contact"
                  className="inline-block border-2 border-white px-6 py-3 font-semibold text-white rounded hover:bg-white/10 transition"
                >
                  Contact McCulloch Law, P.A. Today →
                </Link>
              </div>
            </section>

            {/* Section 3: Certain Offenses Permanently Scar Your Background Check */}
            <section className="space-y-5 text-gray-700 leading-8 mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Certain Offenses Permanently Scar Your Background Check Even
                Without a Conviction
              </h2>
              <p className="text-justify">
                Some offenses are locked out of sealing even when a judge
                withholds adjudication.{" "}
                <a
                  href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0900-0999/0943/Sections/0943.0584.html"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  FDLE&apos;s list under section 943.0584
                </a>{" "}
                includes:
              </p>

              <ul className="mt-4 grid gap-3">
                {unsealableOffenses.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-gray-200 bg-white p-4 text-gray-700 shadow-sm text-justify"
                  >
                    ● {item}
                  </li>
                ))}
              </ul>

              <p className="text-justify">
                You don&apos;t need to read that list as a warning label. For
                these charges, the plea is the employment decision. A domestic
                violence plea that looks like a quick exit permanently marks
                your background check, because of that you want a{" "}
                <Link
                  href="/domestic-violence-defense-lawyer-tampa"
                  className={linkClass}
                >
                  domestic violence defense lawyer in Tampa
                </Link>{" "}
                who treats dismissal, no-file, and diversion as the goal and a
                plea as the last resort.
              </p>

              <p className="text-justify">
                Same logic on drug cases, where trafficking can never be sealed,
                so a{" "}
                <Link href="/tampa-drug-crimes-lawyer" className={linkClass}>
                  drug crimes lawyer in Tampa
                </Link>{" "}
                has to build around the charge itself. Same goes for fraud,
                because a conviction for dishonesty is the one employers in
                finance, healthcare, and anything touching money weigh heaviest.
                That&apos;s the job of a{" "}
                <Link href="/fraud-defense-lawyer-tampa" className={linkClass}>
                  fraud defense lawyer in Tampa
                </Link>{" "}
                who fights the case before it becomes a record. McCulloch Law,
                P.A. works all three that way.
              </p>
            </section>

            {/* Section 4: Government Employers Face Strict Limits */}
            <section className="space-y-5 text-gray-700 leading-8 mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Government Employers Face Strict Limits That Private Companies
                Completely Ignore
              </h2>
              <p className="text-justify">
                Aiming at a city, county, or state job?{" "}
                <a
                  href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0100-0199/0112/Sections/0112.011.html"
                  target="_blank"
                  rel={externalLinkRel}
                  className={linkClass}
                >
                  Section 112.011
                </a>{" "}
                of the Florida Statutes is your rule. A public employer can deny
                you over a prior conviction only when the crime was a felony or
                a 1st-degree misdemeanor and it directly relates to the
                position. There are carve-outs, including certain drug offenses,
                and sensitive fields like education, healthcare, and law
                enforcement stack their own screening statutes on top. Still,
                it&apos;s the one place Florida law gives job seekers a genuine
                shield.
              </p>

              {/* Figure 2 Visual Bar Chart */}
              <div className="my-8 rounded-md border border-gray-200 bg-white p-5 md:p-6 shadow-sm">
                <div className="flex flex-wrap gap-4 mb-6 text-xs sm:text-sm">
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-4 h-3 rounded-sm bg-slate-500" />
                    <span className="text-gray-700 font-medium">
                      Outside the public employer rule
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-4 h-3 rounded-sm bg-[#1B2639]" />
                    <span className="text-gray-700 font-medium">
                      Public employer can deny if job related
                    </span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <div className="min-w-[460px] grid grid-cols-5 gap-3 sm:gap-4 items-end pt-4">
                    {confinementBars.map((bar) => (
                      <div
                        key={bar.level}
                        className="flex flex-col items-center justify-end"
                      >
                        <div className="w-full flex flex-col items-center justify-end border-b border-gray-300 pb-2 min-h-[230px]">
                          <span className="text-xs font-bold text-[#1B2639] mb-2 text-center">
                            {bar.maxText}
                          </span>
                          <div
                            style={{ height: `${bar.heightPx}px` }}
                            className={`w-full max-w-[72px] rounded-t-sm ${
                              bar.coveredByRule
                                ? "bg-[#1B2639]"
                                : "bg-slate-500"
                            }`}
                          />
                        </div>
                        <div className="pt-2 text-xs text-center font-medium text-gray-700 leading-tight">
                          {bar.level}
                          <span className="sr-only">
                            {bar.coveredByRule
                              ? " — Public employer can deny if job related"
                              : " — Outside the public employer rule"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-4 pt-3 border-t border-gray-100 text-xs text-gray-500 italic text-justify">
                  Figure 2. Maximum confinement by Florida charge level.
                </p>
              </div>

              <p className="text-justify">
                As a consequence, a reduction in charge level from a 1st-degree
                misdemeanor to a 2nd-degree misdemeanor pulls a conviction out
                of that rule&apos;s reach. Our breakdown of the{" "}
                <Link
                  href="/blogs/difference-between-misdemeanor-and-felony-in-florida"
                  className={linkClass}
                >
                  difference between a misdemeanor and a felony in Florida
                </Link>{" "}
                covers how those classifications work and how they can escalate.
              </p>
            </section>

            {/* Section 5: What We See in the First Weeks of a Hillsborough Case */}
            <section className="space-y-5 text-gray-700 leading-8 mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                What We See in the First Weeks of a Hillsborough Case
              </h2>
              <p className="text-justify">
                The clients who call within the first couple of days usually
                still have a no-file decision, diversion, or a charge reduction
                in play. The ones who call after the arraignment have fewer of
                those left.
              </p>

              <div className="rounded-md border-l-4 border-[#BA8E2D] bg-gray-50 p-6 italic text-gray-800 my-6">
                <p className="text-lg text-justify">
                  &ldquo;Employers read the ending of your case, not the middle.
                  Everything we do in the first weeks is about changing how that
                  ending reads.&rdquo;
                </p>
                <p className="mt-3 font-semibold not-italic text-[#1B2639]">
                  — Drew McCulloch, Founding Attorney, McCulloch Law, P.A.
                </p>
              </div>

              <p className="text-justify">
                <Link href="/about" className={linkClass}>
                  Drew McCulloch
                </Link>{" "}
                spent years as a Hillsborough County prosecutor and tried over
                100 cases to verdict before opening his own firm in 2014, so he
                has sat on the other side of that table. If the allegation is
                simply wrong, the first 48 hours matter even more, and we mapped
                them out on what to do if you&apos;re{" "}
                <Link
                  href="/blogs/falsely-accused-crime-florida-criminal-defense-lawyer"
                  className={linkClass}
                >
                  falsely accused of a crime in Florida
                </Link>
                .
              </p>
            </section>

            {/* Section 6: An Arrest Doesn't End Your Career */}
            <section className="space-y-5 text-gray-700 leading-8 mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                An Arrest Doesn&apos;t End Your Career, Unless You Accept the
                Wrong Plea
              </h2>
              <p className="text-justify">
                A charge doesn&apos;t necessarily end a career; however, an
                unfavorable conclusion might. If your case can still finish as a
                dismissal, a no-file, diversion, or a withhold, your job
                prospects are still negotiable. If it finishes as an
                adjudication of guilt, they mostly aren&apos;t.
              </p>
              <p className="text-justify">
                McCulloch Law, P.A. handles{" "}
                <Link
                  href="/criminal-defense-lawyer-tampa-fl"
                  className={linkClass}
                >
                  criminal defense across Tampa Bay
                </Link>{" "}
                from its office on East Davis Boulevard, and the first call
                costs nothing. If you&apos;re facing a charge in Hillsborough,
                Pinellas, or Pasco County, talk to a former prosecutor before
                you talk to the State Attorney&apos;s Office or your HR
                department.
              </p>
            </section>

            {/* Bottom CTA Banner */}
            <section className="my-12 rounded-md bg-[#1B2639] p-6 md:p-8 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#BA8E2D]">
                FREE CONSULTATION
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-bold">
                Charged With a Crime and Worried About Your Job?
              </h2>
              <p className="mt-4 leading-8 text-white/85">
                Talk to a former prosecutor who now defends Tampa Bay.
              </p>
              <div className="mt-5 flex flex-wrap gap-4 items-center">
                <a
                  href="tel:8134442817"
                  className="inline-block bg-white px-6 py-3 font-semibold text-[#1B2639] rounded hover:bg-gray-100 transition"
                >
                  (813) 444-2817
                </a>
                <Link
                  href="/contact"
                  className="inline-block border-2 border-white px-6 py-3 font-semibold text-white rounded hover:bg-white/10 transition"
                >
                  Contact McCulloch Law, P.A. Today →
                </Link>
              </div>
            </section>

            {/* FAQ Section */}
            <section className="my-12">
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
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <div className="mt-10 border-t border-gray-200 pt-6 space-y-3 text-sm leading-6 text-gray-500">
              <p className="italic text-justify">
                This article is for general informational purposes and does not
                form an attorney-client relationship. For help with a criminal
                defense matter in Florida, contact McCulloch Law, P.A.
              </p>
              <p className="font-semibold text-gray-700">
                McCulloch Law, P.A. | 238 East Davis Boulevard, Ste 202, Tampa,
                FL 33606 | Serving Tampa, Brandon, and all of Hillsborough
                County
              </p>
            </div>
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
