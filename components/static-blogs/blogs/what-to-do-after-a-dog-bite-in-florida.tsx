import BreadcrumbSection from "@/components/shared/BreadcrumbSection";
import {
  staticBlogs,
  whatToDoAfterADogBiteInFloridaBlog,
} from "@/components/static-blogs/staticBlogData";
import GetAllPostData from "@/lib/GetPostData";
import Image from "next/image";
import Link from "next/link";

const takeaways = [
  "Wash, get care the same day, and report the bite. Your medical record is also your first piece of evidence.",
  "Florida owners are liable for the first bite, so you never have to prove the dog was dangerous.",
  "Plan on a 2-year filing deadline and don't wait for it.",
  "Get the owner's policy limits in writing before you negotiate anything.",
];

const stats = [
  { value: "28,450", label: "dog injury claims paid by US insurers" },
  { value: "$65,450", label: "average claim payout" },
  { value: "2 years", label: "the filing window to plan around" },
];

const statuteRows = [
  { where: "Public park or sidewalk", covered: "Yes" },
  { where: "Owner's yard, invited guest", covered: "Yes" },
  { where: "Mail carrier on route", covered: "Yes" },
  { where: "Adult, Bad Dog sign posted", covered: "Usually no." },
  { where: "Trespasser", covered: "No" },
];

const faqs = [
  {
    question: "Can I sue if the owner is a friend or relative?",
    answer:
      "Yes. The claim goes against the owner's insurance policy, so the relationship rarely changes the process.",
  },
  {
    question: "What if I can't find the owner?",
    answer:
      "Call animal control right away. Tags, microchips, and neighbors' cameras often solve it. A truly ownerless stray usually leaves nobody to hold liable.",
  },
  {
    question: "Will my claim go to court?",
    answer:
      "Most settle with the insurer. A lawsuit gets filed when the offer is unfair or the deadline is close.",
  },
  {
    question: "What if the dog attacked my pet instead of me?",
    answer:
      "Section 767.04 covers bites to people. A pet is treated as property, so that is a separate and usually smaller claim.",
  },
];

const externalLinkRel = "nofollow noopener noreferrer";

export default async function WhatToDoAfterADogBiteInFlorida() {
  const blogPostData = await GetAllPostData();
  const staticSlugs = new Set(staticBlogs.map((blog) => blog.slug));
  const apiBlogs =
    blogPostData?.data?.filter(
      (blog: { slug?: string; published?: boolean }) =>
        blog?.published && blog?.slug && !staticSlugs.has(blog.slug)
    ) || [];
  const recentBlogs = [...staticBlogs, ...apiBlogs]
    .filter((blog: any) => blog?.published && blog?.slug)
    .slice(0, 10);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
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
                    name: "What to Do After a Dog Bite in Florida?",
                    item: "https://www.mcfloridalaw.com/blogs/what-to-do-after-a-dog-bite-in-florida",
                  },
                ],
              },
              {
                "@type": "BlogPosting",
                mainEntityOfPage: {
                  "@type": "WebPage",
                  "@id":
                    "https://www.mcfloridalaw.com/blogs/what-to-do-after-a-dog-bite-in-florida",
                },
                headline: "What to Do After a Dog Bite in Florida?",
                name: "What to Do After a Dog Bite in Florida",
                description:
                  "Bitten by a dog in Florida? See the exact steps to take, how strict liability works, and your filing deadline. Free Tampa Bay consultation, open 24/7.",
                url: "https://www.mcfloridalaw.com/blogs/what-to-do-after-a-dog-bite-in-florida",
                image:
                  "https://www.mcfloridalaw.com/images/static-blogs/mcculloch-law-what-to-do-after-dog-bite-in-florida.webp",
                isPartOf: {
                  "@type": "Blog",
                  "@id": "https://www.mcfloridalaw.com/blogs",
                },
                about: {
                  "@type": "Thing",
                  name: "Florida Dog Bite Law and Injury Claims",
                  description:
                    "Steps to take after a dog bite in Florida, including same-day medical care, animal control reporting, Florida Statute 767.04 strict liability, insurance disclosure under Statute 627.4137, and filing deadlines.",
                },
                keywords: [
                  "what to do after a dog bite in Florida",
                  "Florida dog bite law",
                  "Florida Statute 767.04",
                  "dog bite strict liability Florida",
                  "dog bite claim Tampa",
                  "Tampa dog bite lawyer",
                  "Florida Statute 627.4137",
                  "dog bite injury compensation Florida",
                  "report animal bite Hillsborough County",
                  "personal injury lawyer Tampa Bay",
                ],
                author: {
                  "@type": "Organization",
                  name: "McCulloch Law, P.A.",
                },
                publisher: {
                  "@type": "Organization",
                  name: "McCulloch Law, P.A.",
                  url: "https://www.mcfloridalaw.com/",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://www.mcfloridalaw.com/images/logo.png",
                  },
                },
                datePublished: "2026-12-21",
                dateModified: "2026-12-21",
              },
              {
                "@type": "FAQPage",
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
          }),
        }}
      />

      <BreadcrumbSection
        title="Blogs"
        subtitle="Find informative posts written to help you stay informed and better understand the legal landscape, and more."
      />

      <div className="max-w-[1620px] mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12 xl:gap-20">
          <article className="w-full lg:flex-1">
            <figure className="mb-8">
              <div className="w-full overflow-hidden rounded-md bg-gray-50">
                <Image
                  src={whatToDoAfterADogBiteInFloridaBlog.featuredImage.image.url}
                  alt={whatToDoAfterADogBiteInFloridaBlog.featuredImage.altText}
                  title={whatToDoAfterADogBiteInFloridaBlog.featuredImage.title}
                  width={800}
                  height={408}
                  sizes="(max-width: 1024px) 100vw, 1100px"
                  priority
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm leading-6 text-gray-500">
                {whatToDoAfterADogBiteInFloridaBlog.featuredImage.caption}
              </figcaption>
            </figure>

            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#BA8E2D]">
                McCulloch Law, P.A. | Tampa Bay Personal Injury Attorneys
              </p>
              <h1 className="mt-4 text-3xl md:text-5xl font-bold leading-tight text-[#1B2639]">
                What to Do After a Dog Bite in Florida?
              </h1>
              <p className="mt-4 text-base text-gray-600">
                Published: December 21, 2026 | Updated: December 21, 2026 |
                McCulloch Law, P.A.
              </p>
            </div>

            <section className="rounded-md border border-gray-200 bg-[#1B2639] p-6 md:p-8 text-white mb-10">
              <p className="text-lg md:text-xl leading-relaxed">
                Clean the wound after a dog bite to stop bleeding and get
                same-day medical care first. Take photos of any swelling,
                bruising and scars. Report to animal control and county health,
                gather owner and witness details and talk to a Florida injury
                attorney before calling the insurance company. Under Florida
                law, owners face strict liability if you were lawfully present.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Key Takeaways
              </h2>
              <ul className="mt-5 grid gap-3">
                {takeaways.map((item, idx) => (
                  <li
                    key={idx}
                    className="rounded-md border border-gray-200 bg-white p-4 text-gray-700 shadow-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-5 text-gray-700 leading-8 mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                What Should You Do in the First Hour After a Dog Bite?
              </h2>
              <p>
                Wash the bite wound thoroughly with mild soap and plenty of
                running water for 10 to 15 minutes. If it bleeds, apply gentle
                pressure with a clean cloth to stop the bleeding. Don&apos;t
                scrub so hard that you tear the skin.
              </p>
              <p>
                Then get seen the same day. A dog&apos;s mouth carries bacteria,
                and a small puncture can hide a deep problem. Doctors often add
                a tetanus booster when your last shot was over five years ago,
                and they may start rabies shots if the dog can&apos;t be found.
                Bites to the face, hands, or joints belong in an ER. If a child
                was bitten, the{" "}
                <a
                  href="https://www.healthychildren.org/English/safety-prevention/all-around/Pages/Dog-Bite-Prevention-Tips.aspx"
                  target="_blank"
                  rel={externalLinkRel}
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  American Academy of Pediatrics
                </a>{" "}
                has a solid checklist.
              </p>
              <p>
                Watch for spreading redness, pus, fever, or pain that grows
                instead of fading. Infection often shows up within one to three
                days. Go back the day it starts. Kids often can&apos;t explain
                what happened, so ask early and write down their exact words the
                same day. ER chart is your first exhibit, so say exactly how and
                where it happened.
              </p>
            </section>

            <section className="grid gap-4 md:grid-cols-3 mb-12">
              {stats.map((item) => (
                <div
                  key={item.value}
                  className="rounded-md bg-gray-50 border border-gray-200 p-5"
                >
                  <div className="text-3xl font-bold text-[#BA8E2D]">
                    {item.value}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {item.label}
                  </p>
                </div>
              ))}
            </section>

            <section className="space-y-5 text-gray-700 leading-8 mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                How Do You Report and Document the Bite?
              </h2>
              <p>
                Call animal control in the county where it happened. Bites are
                also reportable under Florida health rules, so notify the county
                health department too. In Hillsborough County that means the{" "}
                <a
                  href="https://hillsborough.floridahealth.gov/programs-and-services/environmental-public-health/animal-bites-and-scratches/report-an-animal-bite/"
                  target="_blank"
                  rel={externalLinkRel}
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  Florida Department of Health
                </a>{" "}
                at 813-307-8059.
              </p>
              <p>
                Owned dogs are usually watched for 10 days instead of tested. A
                dog that stays healthy can end the rabies worry. Report fast,
                because animal control can only verify a dog it can still find.
              </p>

              <div className="space-y-4 pt-2">
                <h3 className="text-xl md:text-2xl font-bold text-[#1B2639]">
                  Get the owner&apos;s name, address and phone number
                </h3>
                <p>
                  Ask for the dog&apos;s rabies certificate, since Florida law
                  entitles you or your doctor to the vaccination information on
                  the dog that bit you. Ask for the homeowner&apos;s or
                  renter&apos;s insurance while you&apos;re there.
                </p>

                <h3 className="text-xl md:text-2xl font-bold text-[#1B2639] pt-2">
                  What if the dog ran off after a bite?
                </h3>
                <p>
                  Note the breed, color, size, collar, and the direction it
                  went. Knock on a few doors. Neighbors usually know whose dog
                  it is, and animal control can check tags and microchips.
                </p>

                <h3 className="text-xl md:text-2xl font-bold text-[#1B2639] pt-2">
                  Photograph the wound
                </h3>
                <p>
                  Track daily as it changes, plus the spot, the dog, and your
                  clothes. Bag torn clothing and don&apos;t wash it. Take
                  witness numbers, keep every receipt, and jot down pain and
                  missed work as it happens.
                </p>
              </div>
            </section>

            <section className="space-y-5 text-gray-700 leading-8 my-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Does Florida Law Make the Owner Pay?
              </h2>
              <p>
                Yes. Under{" "}
                <a
                  href="https://m.flsenate.gov/statutes/767.04"
                  target="_blank"
                  rel={externalLinkRel}
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  Florida Statute 767.04
                </a>
                , an owner is liable when a dog bites someone in a public place
                or lawfully on private property, whatever the dog&apos;s history
                and whatever the owner knew.
              </p>
              <p>
                Florida follows a strict liability rule for dog bites, so an
                owner generally can&apos;t avoid responsibility by claiming the
                dog has never bitten anyone before. This means you do not have
                to prove that the owner knew the dog was dangerous or had a
                history of aggression. Instead, the focus shifts to the
                circumstances of the bite, your injuries and the losses you
                suffered. Medical bills, lost income and other damages may all
                become part of your claim.
              </p>
              <p>
                Trespassers can&apos;t use the statute. If you helped cause the
                bite, your damages shrink by your share of fault. A Bad Dog sign
                helps owners, except when the victim is under six or the owner
                was negligent.
              </p>

              <div className="overflow-x-auto rounded-md border border-gray-200 my-6">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-[#1B2639] text-sm font-bold uppercase tracking-wide text-white">
                      <th scope="col" className="p-4">
                        Where it happened
                      </th>
                      <th scope="col" className="p-4">
                        Does the statute cover you?
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {statuteRows.map((row) => (
                      <tr
                        key={row.where}
                        className="border-t border-gray-200 text-gray-700"
                      >
                        <td className="bg-gray-50 p-4 font-semibold text-[#1B2639]">
                          {row.where}
                        </td>
                        <td className="p-4">{row.covered}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p>
                An implied invitation covers delivery drivers, utility workers
                and anyone who walks up to a front door the way visitors
                normally do. Dog parks count as public places, so another
                visitor&apos;s dog is covered. Apartments and rentals can add a{" "}
                <Link
                  href="/practice/premises-liability"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  premises liability
                </Link>{" "}
                claim against the landlord.
              </p>
            </section>

            <section className="space-y-5 text-gray-700 leading-8 my-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Who Pays the Bills and What Is a Claim Worth?
              </h2>
              <p>
                Usually the owner&apos;s homeowners or renters insurance
                companies up to the policy limit.{" "}
                <Link
                  href="/best-tampa-personal-injury-lawyer"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  Tampa&rsquo;s best firms
                </Link>{" "}
                can put typical limits and insurance companies are liable to pay
                on dog injury claims. Our research says the average claim was
                $65,450.
              </p>
              <p>
                Do not assume what insurance coverage may be available. Submit a
                written request under{" "}
                <a
                  href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0627/Sections/0627.4137.html"
                  target="_blank"
                  rel={externalLinkRel}
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  Florida Statute 627.4137.
                </a>{" "}
                The insurance company must disclose policy limits, coverage
                defenses and a copy of the policy within 30 days. This includes
                applicable umbrella policies. Many victims are unaware of this
                disclosure right. This can be such a burden to anybody without
                any legal help.
              </p>

              <h3 className="text-xl md:text-2xl font-bold text-[#1B2639] pt-2">
                Is There Any Policy
              </h3>
              <p>
                Some policies exclude certain breeds or dogs with a bite
                history. When that happens, the claim reaches the owner&apos;s
                assets and the strategy changes completely. You only learn this
                if you ask early.
              </p>
              <p>
                A claim can include medical bills, lost pay, scarring,
                counseling and future surgery. Faces and hands carry the biggest
                numbers. Scarring or fear of dogs counts even when the bills
                look small. A child&apos;s scars grow with them, so those claims
                need patience.
              </p>
            </section>

            <section className="space-y-5 text-gray-700 leading-8 my-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Which Mistakes Hurt a Dog Bite Claim, and When Must You File?
              </h2>
              <p>
                Give the adjuster your name and the date, then stop. They work
                for the company defending the owner, and a recorded statement is
                built to shrink your claim. Expect a friendly, fast offer and a
                request for a broad medical release.
              </p>
              <p>
                Don&apos;t skip follow-up care because you&apos;re unsure who
                pays. Use your health insurance now and sort out reimbursement
                later. The treatment gap gives them the chance to say your
                favorite argument that you weren&rsquo;t really hurt.
              </p>
              <p>
                Skip social media too, and never sign a release before treatment
                ends. A release closes the door on a second surgery. In our own
                client surveys, people who called us before talking to anyone
                described the process as calmer and more predictable. Our guide
                on{" "}
                <Link
                  href="/blogs/should-you-talk-to-insurance-after-a-crash-without-a-lawyer"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  talking to insurance without a lawyer
                </Link>{" "}
                covers the same rules.
              </p>

              <div className="rounded-md border border-amber-200 bg-amber-50 p-6 text-amber-950 my-6">
                <h3 className="text-xl font-bold text-[#1B2639]">
                  Plan on Two Years
                </h3>
                <p className="mt-3 leading-7 text-gray-800">
                  HB 837 cut Florida&apos;s general negligence deadline from
                  four years to two for claims after March 24, 2023. Some
                  lawyers argue a strict liability{" "}
                  <a
                    href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0767/Sections/0767.04.html"
                    target="_blank"
                    rel={externalLinkRel}
                    className="font-semibold text-[#BA8E2D] underline"
                  >
                    claim under 767.04
                  </a>{" "}
                  still gets four, but we wouldn&apos;t bet your case on it. A
                  bite on March 3, 2026 should be filed by March 3, 2028.
                  Evidence goes stale faster than the clock runs. Dogs get
                  rehomed, doorbell video gets overwritten, and witnesses move.
                  Minors may get extra time, though nobody should count on it.
                </p>
              </div>
            </section>

            <section className="space-y-5 text-gray-700 leading-8 my-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Why Do Tampa Bay Victims Choose McCulloch Law?
              </h2>
              <p>
                Drew McCulloch is a former state prosecutor with more than 15
                years of experience, and the firm works on contingency.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  We meet clients at home or in the hospital, answer calls 24/7
                  and handle cases across Tampa, St. Petersburg, Clearwater,
                  Brandon, and Riverview.
                </li>
                <li>
                  The National Trial Lawyers and Super Lawyers Rising Stars have
                  recognized the firm.
                </li>
                <li>
                  Bite claims get undervalued because the first offer lands
                  while treatment is still going. So the early work on a bite
                  file is almost boring. We lock down evidence, send the
                  coverage request, and track your treatment.
                </li>
                <li>
                  The demand comes only after you know the full damage. See how
                  we handle{" "}
                  <Link
                    href="/practice/dog-bites"
                    className="font-semibold text-[#BA8E2D] underline"
                  >
                    dog bite cases
                  </Link>
                  , or learn more{" "}
                  <Link
                    href="/about"
                    className="font-semibold text-[#BA8E2D] underline"
                  >
                    about Drew
                  </Link>
                  .
                </li>
              </ul>

              <div className="rounded-md border-l-4 border-[#BA8E2D] bg-gray-50 p-6 my-6">
                <p className="text-lg font-semibold text-[#1B2639]">
                  <a
                    href="https://www.youtube.com/shorts/xCL-_2ahMuA"
                    target="_blank"
                    rel={externalLinkRel}
                    className="text-[#BA8E2D] underline"
                  >
                    Cameras Are Everywhere. How Can That Footage Affect Your
                    Case?
                  </a>
                </p>
                <p className="mt-2 text-gray-700 leading-7">
                  This short video from McCulloch Law, P.A. shows the
                  firm&apos;s voice and local Florida legal focus around camera
                  footage and cases.
                </p>
              </div>
            </section>

            <section className="my-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Frequently Asked Questions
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
                    <p className="mt-2 leading-7 text-gray-700">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-12 rounded-md bg-[#1B2639] p-6 md:p-8 text-white">
              <h2 className="text-2xl md:text-3xl font-bold">
                Hurt by a dog in Tampa Bay?
              </h2>
              <p className="mt-4 leading-8 text-white/85">
                Talk to a lawyer before the adjuster calls. Call (813) 444-2817{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#E5B84B] underline"
                >
                  or book online at mcfloridalaw.com
                </Link>
              </p>
              <div className="mt-5 flex flex-wrap gap-4 items-center">
                <a
                  href="tel:+18134442817"
                  className="inline-block bg-white px-6 py-3 font-semibold text-[#1B2639] rounded hover:bg-gray-100 transition"
                >
                  Call (813) 444-2817
                </a>
                <Link
                  href="/contact"
                  className="inline-block border-2 border-white px-6 py-3 font-semibold text-white rounded hover:bg-white/10 transition"
                >
                  Book Online at mcfloridalaw.com
                </Link>
              </div>
            </section>

            <p className="mt-10 border-t border-gray-200 pt-6 text-sm leading-6 text-gray-500">
              Disclaimer: This article is for informational purposes only and
              does not constitute legal advice. Every case is different. If you
              need legal guidance regarding your situation, contact McCulloch
              Law, P.A.
            </p>
          </article>

          <aside className="w-full lg:max-w-[400px] lg:shrink-0 h-full lg:h-[1000px] overflow-y-auto p-3 rounded-lg">
            <h2 className="font-medium text-4xl text-black border-b-2 pb-4 mb-6">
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
                        blog.featuredImage?.image?.url || "/placeholder.png"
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
      </div>
    </>
  );
}
