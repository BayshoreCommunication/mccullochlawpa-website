import BreadcrumbSection from "@/components/shared/BreadcrumbSection";
import { commonCausesOfRideshareAccidentsTampaBlog } from "@/components/static-blogs/staticBlogData";
import GetAllPostData from "@/lib/GetPostData";
import Image from "next/image";
import Link from "next/link";

const keyPoints = [
  "The general public cannot know how often rideshare accidents cause injuries due to the lack of publicly available data. Only fatalities are reported.",
  "The 90% statistic is more well known but doesn't mean what most blogs suggest.",
  "Both Uber and Lyft are almost identical with regard to their statistics. In Florida, they also have identical coverage levels.",
  "Two Florida deadlines and one fault threshold decide most claims before a lawyer ever opens the file.",
];

const uberStats = [
  { value: "153", label: "Deaths in Uber-related crashes" },
  { value: "127", label: "Fatal crashes behind those deaths" },
  { value: "1.8B", label: "US trips in the same window" },
  { value: "+40%", label: "Jump in Uber's fatality rate over its prior report" },
];

const errorBreakdown = [
  { label: "Recognition errors (inattention)", width: "41%" },
  { label: "Decision errors (speed, gap misjudgment)", width: "33%" },
  { label: "Performance errors (overcorrection)", width: "11%" },
];

const hb837Stats = [
  { value: "51%", label: "Fault share that ends your claim" },
  { value: "2 yrs", label: "To file a negligence lawsuit, down from 4" },
  { value: "2023", label: "The year pure comparative fault ended in Florida" },
];

const pipStats = [
  { value: "$10,000", label: "Florida PIP medical and disability benefits" },
  { value: "80%", label: "Share of reasonable medical bills PIP pays" },
  { value: "14 days", label: "To receive initial care or risk losing PIP" },
];

const appStatusTable = [
  {
    status: "App off",
    coverage: "The driver's personal policy",
    meaning:
      "Off the clock it is an ordinary crash, though personal insurers may exclude rideshare work.",
  },
  {
    status: "App on, waiting for a request",
    coverage: "$50,000 per person. $100,000 per crash. And $25,000 for property",
    meaning: "Thin. One serious injury can outrun it.",
  },
  {
    status: "Ride accepted, driver en route or trip underway",
    coverage: "$1 million for death, injury, and property damage",
    meaning:
      "The tier worth fighting over, and the one lawmakers tried to shrink.",
  },
];

const roleTable = [
  {
    role: "Passenger",
    claim:
      "The at fault driver's policy, which may be the rideshare driver, the other driver, or both",
    hurdle: "Fault can split between two cars, so both sides need investigating.",
  },
  {
    role: "Other driver",
    claim: "The rideshare driver's coverage tier, set by app status",
    hurdle:
      "Proving what the app was doing at impact, since that sets the tier.",
  },
  {
    role: "Pedestrian or cyclist",
    claim: "The vehicle that struck you, plus PIP where it applies",
    hurdle: "Crosswalk and pickup pin arguments feed the fault percentage.",
  },
];

const uberLyftTable = [
  { measure: "Report window", uber: "2021 and 2022", lyft: "2020 through 2022" },
  { measure: "Published", uber: "August 2024", lyft: "July 2024" },
  {
    measure: "Approximate deaths per trip",
    uber: "One in 12 million (Uber's figure)",
    lyft: "One in 12.7 million (our arithmetic)",
  },
  { measure: "Publishes nonfatal crash counts", uber: "No", lyft: "No" },
  {
    measure: "Florida coverage once a ride is accepted",
    uber: "Same statutory tier",
    lyft: "Same statutory tier",
  },
];

const faqs = [
  {
    question: "Can I sue Uber or Lyft directly in Florida?",
    answer:
      "Sometimes. Most claims run through the driver and the coverage the company must carry, while direct claims against the company turn on facts a lawyer has to investigate.",
  },
  {
    question: "Should I report my rideshare accident to the police?",
    answer:
      "Yes. If any injuries or deaths occur, or if property damage appears to exceed $500. Be sure to get the report number.",
  },
  {
    question: "What if the rideshare driver did not cause the crash?",
    answer:
      "Your claim usually goes to the at fault driver's liability insurer, and uninsured or underinsured motorist coverage can step in when that driver carries too little.",
  },
  {
    question: "Can a pedestrian or cyclist claim after a rideshare crash?",
    answer:
      "Yes. The coverage tier still follows the app's status at impact, and PIP may apply through a household policy or the striking vehicle.",
  },
];

export default async function CommonCausesOfRideshareAccidentsTampa() {
  const blogPostData = await GetAllPostData();
  const sidebarBlogs = [
    commonCausesOfRideshareAccidentsTampaBlog,
    ...(blogPostData?.data?.filter(
      (blog: { slug?: string }) => blog?.slug !== commonCausesOfRideshareAccidentsTampaBlog.slug
    ) || []),
  ];
  const recentBlogs = sidebarBlogs
    .filter((blog: any) => blog?.published && blog?.slug)
    .slice(0, 10);

  return (
    <>
      <BreadcrumbSection
        title="Blogs"
        subtitle="Find informative posts written to help you stay informed and better understand the legal landscape, and more."
      />

      <main className="max-w-[1620px] mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12 xl:gap-20">
          <article className="w-full lg:flex-1">
            <div className="w-full overflow-hidden rounded-md bg-gray-50 mb-8">
              <Image
                src={commonCausesOfRideshareAccidentsTampaBlog.featuredImage.image.url}
                alt={commonCausesOfRideshareAccidentsTampaBlog.featuredImage.altText}
                width={1600}
                height={900}
                priority
                className="h-auto w-full"
              />
              <p className="px-4 py-3 text-sm text-gray-500 italic">
                {commonCausesOfRideshareAccidentsTampaBlog.featuredImage.caption}
              </p>
            </div>

            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#BA8E2D]">
                Rideshare Accidents | Tampa, Florida
              </p>
              <h1 className="mt-4 text-3xl md:text-5xl font-bold leading-tight text-[#1B2639]">
                {commonCausesOfRideshareAccidentsTampaBlog.title}
              </h1>
              <p className="mt-4 text-base text-gray-600">
                Published November 29, 2026 | Updated November 29, 2026 |
                McCulloch Law, P.A. | Tampa Personal Injury
              </p>
            </div>

            <section className="rounded-md border border-gray-200 bg-[#1B2639] p-6 md:p-8 text-white mb-10">
              <p className="text-xl md:text-2xl leading-relaxed">
                Distracted driving due to the use of apps and driver fatigue are
                common reasons for rideshare accidents in Tampa. Along with
                rushing to get passengers, abrupt stopping at curbs and impaired
                drivers.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Key Points
              </h2>
              <ul className="mt-5 grid gap-3">
                {keyPoints.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-gray-200 bg-white p-4 text-gray-700 shadow-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-5 text-gray-700 leading-8">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Are Uber and Lyft Accidents Common?
              </h2>
              <p>
                The only people who would know are those within these companies.
                By looking at{" "}
                <a
                  href="https://www.uber.com/us/en/about/reports/us-safety-report/"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  Uber's latest publicly published report (August 2024)
                </a>
                , we can see the following figures for 2021 and 2022:
              </p>
            </section>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-12">
              {uberStats.map((item) => (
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

            <section className="space-y-5 text-gray-700 leading-8">
              <p>
                Neither report counts the fractured wrist, the herniated disc,
                or the concussion that announces itself on the 3rd day. As far
                as we can find, no public Tampa breakdown exists either, which
                is a polite way of saying the data was never built for you.
              </p>
              <p>
                Hillsborough County fills part of the gap.{" "}
                <a
                  href="https://www.hillstpo.org/"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  Hillsborough Transportation Planning Organization
                </a>{" "}
                built our high injury network based on fatalities and injuries
                per mile. The main problem is that the same arterials come up
                again and again. Dale Mabry Highway, Hillsborough Ave, Fowler
                Ave, Busch Blvd, and Fletcher Ave. These corridors also happen
                to be the main ones connecting Westshore, USF, Ybor City and
                Tampa International Airport, which is where rideshare cars live
                and work.
              </p>
            </section>

            <section className="space-y-5 text-gray-700 leading-8 mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                What's Causing 90% of Accidents Nowadays?
              </h2>
              <p>
                This can be attributed to human error (94%). This was found
                through an{" "}
                <a
                  href="https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/811059"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  NHTSA conducted federal survey
                </a>{" "}
                into the causes of crashes. It looked at 5,470 crashes between
                2005 and 2007. Investigators assigned a critical reason, meaning
                the last link in the chain, to the driver in 94% of them. Then
                the agency did something most bloggers skip. It warned readers
                not to treat that label as a finding of fault.
              </p>
              <blockquote className="border-l-4 border-[#BA8E2D] bg-gray-50 p-5 italic text-gray-800">
                &ldquo;Not intended to be interpreted as the cause of the
                crash.&rdquo;
                <cite className="block mt-2 text-sm font-semibold text-gray-600 not-italic">
                  &mdash; NHTSA, on what its 94% label does not mean
                </cite>
              </blockquote>
              <p>
                Inside that 94%, recognition errors such as inattention led
                about 41% of crashes, decision errors such as misjudging speed
                or a gap led about 33%, and performance errors such as
                overcorrecting led about 11%.
              </p>
            </section>

            <section className="mb-12 mt-10">
              <h3 className="text-lg font-bold text-[#1B2639] uppercase tracking-wider mb-5">
                How the 94% Human Error Breaks Down
              </h3>
              <div className="mt-4 space-y-4">
                {errorBreakdown.map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm font-semibold text-gray-700">
                      <span>{item.label}</span>
                      <span className="text-xs text-[#BA8E2D]">{item.width}</span>
                    </div>
                    <div className="mt-2 h-3 rounded-full bg-gray-100">
                      <div
                        className="h-3 rounded-full bg-[#BA8E2D]"
                        style={{ width: item.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-5 text-gray-700 leading-8 mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                What Are the Top 5 Causes of Rideshare Accidents in Tampa?
              </h2>
              <p>
                No public dataset ranks them, so we ordered these by how much
                each one differs from an ordinary crash. That difference is what
                insurers and juries actually care about.
              </p>

              <h3 className="text-xl md:text-2xl font-bold text-[#1B2639]">
                1. The dispatch screen at eye level
              </h3>
              <p>
                A rideshare driver is the one commercial driver whose job
                instructions arrive as a lit rectangle on the dash. Accepting a
                request, confirming a pickup, and chasing a pin all happen on a
                phone. That is a recognition error with a payroll attached.
                Whether a given tap counts as part of the job is exactly the
                question your lawyer wants the app data to answer.
              </p>

              <h3 className="text-xl md:text-2xl font-bold text-[#1B2639]">
                2. Stacked shifts and tired eyes
              </h3>
              <p>
                Uber announced a six hour break after twelve hours online, and
                Lyft already ran a fourteen hour version. Both limits were built
                per app, and Uber said it would not count hours worked for a
                rival. Open the other app and the clock starts fresh, and
                fatigue does not read the terms of service.
              </p>

              <h3 className="text-xl md:text-2xl font-bold text-[#1B2639]">
                3. Surge pull and the event hullabaloo
              </h3>
              <p>
                Tampa runs on events. Amalie Arena on Lightning nights, Raymond
                James Stadium on Buccaneers days, Gasparilla in January. Or any
                weekend in Ybor City. Surge rates and bonus trips encourage
                drivers to head to the same few blocks.
              </p>

              <h3 className="text-xl md:text-2xl font-bold text-[#1B2639]">
                4. The pickup pin
              </h3>
              <p>
                The pickup pin will be dropped wherever you are on the map. Not
                necessarily where a car can park. Brake hard in a live lane for
                that pin and you invite a rear end crash. Florida starts from a
                presumption that the rear driver was negligent, yet a sudden and
                unexpected stop is the classic way to rebut it, which can shift
                real fault onto the rideshare driver. Sit in that back seat and
                your claim may run in two directions at once.
              </p>

              <h3 className="text-xl md:text-2xl font-bold text-[#1B2639]">
                5. Impaired and speeding strangers who never touched the app
              </h3>
              <p>
                Uber's own report ties one third of its fatalities to alcohol
                impaired drivers and 39% to speeding vehicles. It attributes
                every one of the alcohol cases and 93% of the speeding cases to
                third party drivers who were not on the platform. Take that
                framing with a pinch of Gulf salt, because it flatters the
                company, but the pattern holds up. After midnight near SoHo,
                Ybor, or Channelside, the most dangerous driver in a rideshare
                crash is often the stranger in the next lane. The app company is
                rarely the only pocket in the room.
              </p>
            </section>

            <section className="my-12 rounded-md bg-[#BA8E2D] p-6 md:p-8 text-white">
              <h2 className="text-2xl md:text-3xl font-bold">
                Hurt in a Tampa Rideshare Crash?
              </h2>
              <p className="mt-4 leading-8">
                Speak with a Tampa personal injury attorney who is also a former
                state prosecutor. Free consultation, available day or night.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center font-bold px-5 py-3 bg-[#1B2639] text-white rounded hover:bg-[#1B2639]/90 transition-colors"
                >
                  Schedule a Free Consultation
                </Link>
                <a
                  href="tel:8134442817"
                  className="inline-flex items-center justify-center font-bold px-5 py-3 border border-[#1B2639] text-[#1B2639] bg-white rounded hover:bg-[#1B2639] hover:text-white transition-colors"
                >
                  Call (813) 444-2817
                </a>
              </div>
            </section>

            <section className="space-y-5 text-gray-700 leading-8">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                The New Negligence Law in Florida
              </h2>
              <p>
                It is{" "}
                <a
                  href="https://www.flsenate.gov/Session/Bill/2023/837"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  House Bill 837
                </a>
                , signed on March 24, 2023, and it changed 3 things that touch
                every rideshare claim. It remained intact when the 2026
                legislative session closed in March.
              </p>
            </section>

            <section className="grid gap-4 md:grid-cols-3 mb-12 mt-8">
              {hb837Stats.map((item) => (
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

            <section className="space-y-5 text-gray-700 leading-8">
              <p>
                First, Florida swapped pure comparative negligence for a
                modified version. Under the old rule, a driver who was 90% at
                fault could still collect the other 10% of damages. Now anyone
                found more than 50% at fault for their own harm collects
                nothing. Second, the filing deadline for negligence suits was
                cut in half. Third, juries now see what medical providers were
                actually paid, under{" "}
                <a
                  href="https://www.flsenate.gov/Laws/Statutes/2023/768.0427"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  Florida Statutes section 768.0427
                </a>
                , rather than the sticker price they billed.
              </p>
            </section>

            <section className="mb-12 mt-10">
              <h3 className="text-lg font-bold text-[#1B2639] uppercase tracking-wider mb-5">
                How Your Fault Percentage Changes Your Recovery
              </h3>
              <div className="text-xs text-gray-500 flex justify-between font-semibold px-1">
                <span>FULL RECOVERY AT 0% FAULT</span>
                <span>BARRED ABOVE 50%</span>
              </div>
              <div className="mt-4 space-y-4">
                {[
                  { label: "0% at fault", width: "100%", value: "Full recovery" },
                  { label: "25% at fault", width: "75%", value: "75% recovery" },
                  { label: "49% at fault", width: "51%", value: "51% recovery" },
                  { label: "51% at fault", width: "4%", value: "$0 recovery" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm font-semibold text-gray-700">
                      <span>{item.label}</span>
                      <span className="text-xs text-[#BA8E2D]">{item.value}</span>
                    </div>
                    <div className="mt-2 h-3 rounded-full bg-gray-100">
                      <div
                        className={`h-3 rounded-full ${
                          item.label === "51% at fault"
                            ? "bg-red-500"
                            : "bg-[#BA8E2D]"
                        }`}
                        style={{ width: item.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm italic text-gray-500">
                Every percentage point of fault assigned to you is a point the
                defense gets to argue about.
              </p>
            </section>

            <section className="space-y-5 text-gray-700 leading-8">
              <p>
                The company's insurer has one dependable move, which is to hand
                a little fault to everyone else and watch the percentages creep.
                A passenger who chatted with the driver at the wrong second. A
                pedestrian who crossed outside the crosswalk to reach the pin. A
                cyclist who met an opening door. Each is a lever, and the goal
                is never to be nudged past the line.
              </p>
              <blockquote className="border-l-4 border-[#BA8E2D] bg-gray-50 p-5 italic text-gray-800">
                &ldquo;After House Bill 837, fault percentages decide rideshare
                cases. You cannot afford to learn in month twenty that the
                evidence vanished in month two.&rdquo;
                <cite className="block mt-2 text-sm font-semibold text-gray-600 not-italic">
                  &mdash; Drew McCulloch, Esq., McCulloch Law, P.A., Tampa
                </cite>
              </blockquote>
              <p>
                Wrongful death claims run on their own clock, which our firm
                explains in its guide to{" "}
                <Link
                  href="/blogs/time-limits-for-filing-wrongful-death-cases-in-florida"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  time limits for filing wrongful death cases in Florida
                </Link>
                .
              </p>
            </section>

            <section className="space-y-5 text-gray-700 leading-8 mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Who Pays After a Tampa Rideshare Crash?
              </h2>
              <p>
                It depends on what the driver's app was doing at the moment of
                impact, and Florida writes three different answers into{" "}
                <a
                  href="https://www.flsenate.gov/Laws/Statutes/2023/627.748"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  section 627.748 of the Florida Statutes
                </a>
                .
              </p>
            </section>

            <section className="my-10 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse border border-gray-200">
                <thead>
                  <tr className="bg-[#1B2639] text-white text-left text-sm font-semibold">
                    <th className="p-4 border border-gray-200">App Status</th>
                    <th className="p-4 border border-gray-200">Liability Coverage</th>
                    <th className="p-4 border border-gray-200">What It Means for You</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 text-sm">
                  {appStatusTable.map((row, index) => (
                    <tr key={row.status} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="p-4 border border-gray-200 font-bold">{row.status}</td>
                      <td className="p-4 border border-gray-200">{row.coverage}</td>
                      <td className="p-4 border border-gray-200">{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="space-y-5 text-gray-700 leading-8">
              <p>
                That last row bears the news of 2026. Bills in the House and
                Senate,{" "}
                <a
                  href="https://www.flsenate.gov/Session/Bill/2026/585"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  HB 585
                </a>{" "}
                and{" "}
                <a
                  href="https://www.flsenate.gov/Session/Bill/2026/632"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  SB 632
                </a>
                , would have cut the en route tier down to the thin numbers in
                row two, and both died on March 13, 2026.
              </p>
            </section>

            <section className="grid gap-4 md:grid-cols-3 mb-12 mt-8">
              {pipStats.map((item) => (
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

            <section className="space-y-5 text-gray-700 leading-8">
              <p>
                One more wrinkle the brochures skip. $1 million is per accident
                rather than per driver. If there are multiple drivers and
                passengers involved (driver, 3 passengers and a motorcyclist)
                they will all be using the same pool of money. HB 837 has also
                introduced a provision to split up the insurance money if there
                are conflicting claims above the limit. This means it's better
                to make a quick, organised claim.
              </p>
              <p>
                Your role in the crash also changes the playbook. If you were
                the one holding the phone, our guide on{" "}
                <Link
                  href="/blogs/can-you-sue-uber-or-lyft-after-an-accident-in-florida"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  whether you can sue Uber or Lyft after an accident in Florida
                </Link>{" "}
                covers the company side in more depth.
              </p>
            </section>

            <section className="my-10 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse border border-gray-200">
                <thead>
                  <tr className="bg-[#1B2639] text-white text-left text-sm font-semibold">
                    <th className="p-4 border border-gray-200">Your Role</th>
                    <th className="p-4 border border-gray-200">Where the Claim Usually Goes</th>
                    <th className="p-4 border border-gray-200">The Hurdle People Miss</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 text-sm">
                  {roleTable.map((row, index) => (
                    <tr key={row.role} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="p-4 border border-gray-200 font-bold">{row.role}</td>
                      <td className="p-4 border border-gray-200">{row.claim}</td>
                      <td className="p-4 border border-gray-200">{row.hurdle}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="space-y-5 text-gray-700 leading-8 mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Which Is Safer for You: Uber or Lyft?
              </h2>
              <p>
                On the public numbers it is a statistical tie, and Florida law
                hands both apps identical coverage tiers.{" "}
                <a
                  href="https://www.lyft.com/safety/report"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="font-semibold text-[#BA8E2D] underline"
                >
                  Lyft's own safety report
                </a>{" "}
                paints the same picture Uber's does.
              </p>
            </section>

            <section className="my-10 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse border border-gray-200">
                <thead>
                  <tr className="bg-[#1B2639] text-white text-left text-sm font-semibold">
                    <th className="p-4 border border-gray-200">Measure</th>
                    <th className="p-4 border border-gray-200">Uber</th>
                    <th className="p-4 border border-gray-200">Lyft</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 text-sm">
                  {uberLyftTable.map((row, index) => (
                    <tr key={row.measure} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="p-4 border border-gray-200 font-bold">{row.measure}</td>
                      <td className="p-4 border border-gray-200">{row.uber}</td>
                      <td className="p-4 border border-gray-200">{row.lyft}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="space-y-5 text-gray-700 leading-8">
              <p>
                Our view, and yes, we lean toward injured Tampa riders, is that
                you should stop shopping for the safer app and start shopping
                for the safer ride. Before buckling up, make sure to look at the
                plate and picture. The key factor here is who's holding onto the
                wheel.
              </p>
            </section>

            <section className="space-y-5 text-gray-700 leading-8 mt-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Why Tampa Riders Call McCulloch Law, P.A.
              </h2>
              <p>
                A former state prosecutor knows how investigations get built and
                how defenses get taken apart. That's the background Drew
                McCulloch brings to personal injury work at McCulloch Law, P.A.,
                with more than 15 years of experience across Tampa Bay and a
                team that answers the phone day or night. The team has earned
                recognition from The National Trial Lawyers and Super Lawyers
                Rising Stars.
              </p>
              <p>
                From our office on East Davis Boulevard, we handle auto accident
                claims for riders, drivers, pedestrians, and cyclists across
                Hillsborough County. Our surveys show that clients who reach us
                before they speak with any insurer feel far clearer about their
                options and far less rushed into a signature.
              </p>
            </section>

            <section className="my-12 rounded-md bg-gray-50 border border-gray-200 p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639]">
                Tampa Rideshare Accident Lawyer Near You &mdash; Get Help Today
              </h2>
              <p className="mt-4 leading-8 text-gray-700">
                Rideshare claims move on deadlines, app data, and fault
                percentages. The longer you wait, the higher the risk that the
                evidence you need disappears.
              </p>
              <div className="mt-6 text-gray-800">
                <p className="font-bold text-lg text-[#1B2639]">McCulloch Law, P.A. | Personal Injury &amp; Criminal Defense</p>
                <p className="mt-1">238 East Davis Boulevard, Ste 202, Tampa, FL</p>
                <p className="mt-1">Serving Tampa, Hillsborough County, and all of Tampa Bay</p>
                <div className="mt-4 flex flex-col sm:flex-row gap-4">
                  <a
                    href="tel:8134442817"
                    className="inline-flex items-center justify-center font-bold px-5 py-3 border border-[#BA8E2D] text-[#BA8E2D] rounded hover:bg-[#BA8E2D] hover:text-white transition-colors"
                  >
                    Call (813) 444-2817
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center font-bold px-5 py-3 bg-[#1B2639] text-white rounded hover:bg-[#1B2639]/90 transition-colors"
                  >
                    Contact Us Online
                  </Link>
                </div>
              </div>
            </section>

            <section className="mt-12">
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
                    <p className="mt-2 leading-7 text-gray-700">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <p className="mt-10 border-t border-gray-200 pt-6 text-sm leading-6 text-gray-500">
              Disclaimer: This article is for general informational purposes and
              does not form an attorney-client relationship. For help with any
              personal injury or criminal case, reach out to McCulloch Law.
            </p>
          </article>

          <aside className="w-full lg:max-w-[400px] lg:shrink-0 h-full lg:h-[1000px] overflow-y-auto p-3 rounded-lg">
            <h2 className="font-medium text-4xl text-black border-b-2 pb-4 mb-6">
              Recent Blogs
            </h2>

            {recentBlogs.length > 0 ? (
              recentBlogs.map((blog: any, index: number) => (
                <Link
                  key={index}
                  href={`/blogs/${blog.slug}`}
                  className="flex items-start gap-3 ps-3 py-3 shadow bg-white my-3"
                >
                  <div className="relative w-[100px] h-[66px] shrink-0 overflow-hidden rounded bg-gray-50">
                    <Image
                      fill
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
