import BreadcrumbSection from "@/components/shared/BreadcrumbSection";
import Image from "next/image";
import Link from "next/link";
import parse from "html-react-parser";
import GetAllPostData from "@/lib/GetPostData";
import DuiAccidentInjuryClaim from "@/components/static-blogs/blogs/dui-accident-injury-claim";
import WhatAreOutstandingWarrants from "@/components/static-blogs/blogs/what-are-outstanding-warrants";
import YourFirstCourtAppearanceExplainedBy from "@/components/static-blogs/blogs/your-first-court-appearance-explained-by";
import WhatRefusingABreathTest from "@/components/static-blogs/blogs/what-refusing-a-breath-test";
import UnderageDuiChargesValricoFloridaLawyer from "@/components/static-blogs/blogs/underage-dui-charges-valrico-florida-lawyer";
import AssaultChargesExplained from "@/components/static-blogs/blogs/Assault Charges Explained";
import WhatMakesAnAssaultChargeAggravated from "@/components/static-blogs/blogs/what-makes-an-assault-charge-aggravated";
import BatteryChargesAndDefensesClearwater from "@/components/static-blogs/blogs/battery-charges-and-defenses-explained-by-a-battery-defense-attorney-in-clearwater";
import CommonCausesOfRideshareAccidentsTampa from "@/components/static-blogs/blogs/common-causes-of-rideshare-accidents-in-tampa-and-who-pays-for-them";
import ViolatingRestrainingOrder from "@/components/static-blogs/blogs/What Violating a Restraining Order Means According to a Restraining Order Lawyer in Pinellas County";
import InjunctionHearingsTampa from "@/components/static-blogs/blogs/Injunction Hearings Explained by an Injunction Defense Attorney in Tampa";
import DomesticViolenceNoContactOrders from "@/components/static-blogs/blogs/How a Domestic Violence Lawyer in Hillsborough County Handles No-Contact Orders";
import DomesticBatteryChargesAttorneyRiverview from "@/components/static-blogs/blogs/domestic-battery-charges-attorney-riverview";
import FalselyAccusedCrimeFlorida from "@/components/static-blogs/blogs/falsely-accused-crime-florida-criminal-defense-lawyer";
import WhoCanFileWrongfulDeathLawsuit from "@/components/static-blogs/blogs/who-can-file-wrongful-death-lawsuit-in-florida-law";
import KnowMedicalNegligenceCaseIndicators from "@/components/static-blogs/blogs/know-medical-negligence-case-indicators";
import DatingViolenceDefenseStrategiesBrandonFl from "@/components/static-blogs/blogs/dating-violence-defense-strategies-brandon-fl";
import WhatIsWrongfulDeathClaimFlorida from "@/components/static-blogs/blogs/what-is-a-wrongful-death-claim-in-florida-law";
import DifferenceBetweenMisdemeanorAndFelonyInFlorida from "@/components/static-blogs/blogs/difference-between-misdemeanor-and-felony-in-florida";
import HowADuiAffectsYourJobAndLicenseInFlorida from "@/components/static-blogs/blogs/how-a-dui-affects-your-job-and-license-in-florida";
import TimeLimitsForFilingWrongfulDeathCasesInFlorida from "@/components/static-blogs/blogs/time-limits-for-filing-wrongful-death-cases-in-florida";
import WhatHappensAfterADuiArrestInFlorida from "@/components/static-blogs/blogs/what-happens-after-a-dui-arrest-in-florida";
import CanAFirstTimeDuiBeDismissedInFlorida from "@/components/static-blogs/blogs/can-a-first-time-dui-be-dismissed-in-florida";
import ShouldYouTalkToInsuranceAfterACrashWithoutALawyer from "@/components/static-blogs/blogs/should-you-talk-to-insurance-after-a-crash-without-a-lawyer";
import CanYouSueUberOrLyftAfterAnAccidentInFlorida from "@/components/static-blogs/blogs/can-you-sue-uber-or-lyft-after-an-accident-in-florida";
import DuiVsDwiWhatsTheDifferenceInFloridaLaw from "@/components/static-blogs/blogs/dui-vs-dwi-whats-the-difference-in-florida-law";
import CanDomesticViolenceChargesBeDroppedInFlorida from "@/components/static-blogs/blogs/can-domestic-violence-charges-be-dropped-in-florida";
import CommonMistakesThatReduceYourAccidentSettlementInFlorida from "@/components/static-blogs/blogs/common-mistakes-that-reduce-your-accident-settlement-in-florida";
import HowCriminalChargesAffectYourFutureEmploymentInFlorida from "@/components/static-blogs/blogs/how-criminal-charges-affect-your-future-employment-in-florida";
import WhatHappensAfterADrugArrestInFlorida from "@/components/static-blogs/blogs/what-happens-after-a-drug-arrest-in-florida";
import WhatToDoAfterADogBiteInFlorida from "@/components/static-blogs/blogs/what-to-do-after-a-dog-bite-in-florida";
import WhatToDoAfterADeliveryTruckAccidentInTampa from "@/components/static-blogs/blogs/what-to-do-after-a-delivery-truck-accident-in-tampa";
import { staticBlogs } from "@/components/static-blogs/staticBlogData";

// ---------- Styling ----------
const css = `
 h1, h2, p, br, nav {
  padding-top: 10px;
  padding-bottom: 10px;
  line-height: normal;
}
h1 { font-size: 40px; }
h2 { font-size: 25px; }
p { font-size: 17px; padding: 6px 0; }
ul { list-style-type: disc; }
`;

// ---------- Helpers ----------
function extractTextFromHtml(htmlString: string): string {
  return htmlString.replace(/<\/?[^>]+(>|$)/g, "");
}

function truncateText(text: string, wordLimit: number): string {
  const words = text.split(/\s+/);
  return words.length > wordLimit
    ? words.slice(0, wordLimit).join(" ") + "..."
    : text;
}

const SLUG_ALIASES: Record<string, string> = {
  "dui-vs-dwi-florida-law-difference-explained": "dui-vs-dwi-whats-the-difference-in-florida-law",
  "can-domestic-violence-charges-be-dropped-in-fl": "can-domestic-violence-charges-be-dropped-in-florida",
  "common-mistakes-that-reduce-accident-settlement-fl":
    "common-mistakes-that-reduce-your-accident-settlement-in-florida",
  "common-causes-of-rideshare-accidents-in-tampa-and-who-pays-for-them":
    "common-causes-of-rideshare-accidents-in-tampa-fl",
  "how-criminal-charges-affect-future-employment-fl":
    "how-criminal-charges-affect-your-future-employment-in-florida",
  "mcculloch-law-what-happens-after-drug-arrest-florida":
    "what-happens-after-a-drug-arrest-in-florida",
  "mcculloch-law-what-to-do-after-dog-bite-in-florida":
    "what-to-do-after-a-dog-bite-in-florida",
  "mcculloch-law-delivery-truck-accident-in-tampa-guide":
    "what-to-do-after-a-delivery-truck-accident-in-tampa",
};

function resolveStaticSlug(rawSlug: string): string {
  const normalized = decodeURIComponent(rawSlug)
    .trim()
    .toLowerCase()
    .replace(/\.tsx$/, "")
    .replace(/['’:?]/g, "")
    .replace(/\s+/g, "-");
  return SLUG_ALIASES[normalized] ?? normalized;
}

// ---------- SEO / OpenGraph ----------
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const resolvedSlug = resolveStaticSlug(params.slug);

  const staticBlog = staticBlogs.find(
    (item) =>
      item.slug === params.slug ||
      item.slug === params.slug.replace(/\.tsx$/, "") ||
      item.slug === resolvedSlug
  );

  if (staticBlog) {
    const title = staticBlog.metaTitle || staticBlog.title;
    const description = staticBlog.metaDescription || staticBlog.excerpt;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        images: staticBlog.featuredImage.image.url,
        url: `https://www.mcfloridalaw.com/blogs/${staticBlog.slug}`,
        type: "article",
        site_name: "McCulloch Law, P.A.",
      },
      alternates: {
        canonical: `https://www.mcfloridalaw.com/blogs/${staticBlog.slug}`,
      },
    };
  }

  const blogPostData = await GetAllPostData();

  const blog = blogPostData?.data?.find(
    (item: any) => item.slug === params.slug
  );

  if (!blog) {
    return {
      title: "Blog Not Found",
      description: "The blog you are looking for does not exist.",
    };
  }

  const plain = extractTextFromHtml(blog.body || "");
  const shortDescription = truncateText(plain, 120);

  return {
    title: blog.title,
    description: shortDescription,
    openGraph: {
      title: blog.title,
      description: shortDescription,
      images: blog?.featuredImage?.image?.url,
      url: `https://www.mcfloridalaw.com/blogs/${blog.slug}`,
      type: "article",
      site_name: "McCulloch Law, P.A.",
    },
    alternates: {
      canonical: `https://www.mcfloridalaw.com/blogs/${blog.slug}`,
    },
  };
}

// ---------- MAIN PAGE ----------
export default async function Page({ params }: { params: { slug: string } }) {
  const resolvedParamSlug = resolveStaticSlug(params.slug);

  if (
    resolvedParamSlug === "what-to-do-after-a-delivery-truck-accident-in-tampa"
  ) {
    return <WhatToDoAfterADeliveryTruckAccidentInTampa />;
  }

  if (resolvedParamSlug === "what-to-do-after-a-dog-bite-in-florida") {
    return <WhatToDoAfterADogBiteInFlorida />;
  }

  if (resolvedParamSlug === "what-happens-after-a-drug-arrest-in-florida") {
    return <WhatHappensAfterADrugArrestInFlorida />;
  }

  if (
    resolvedParamSlug ===
    "how-criminal-charges-affect-your-future-employment-in-florida"
  ) {
    return <HowCriminalChargesAffectYourFutureEmploymentInFlorida />;
  }

  if (
    resolvedParamSlug ===
    "common-mistakes-that-reduce-your-accident-settlement-in-florida"
  ) {
    return <CommonMistakesThatReduceYourAccidentSettlementInFlorida />;
  }

  if (resolvedParamSlug === "can-domestic-violence-charges-be-dropped-in-florida") {
    return <CanDomesticViolenceChargesBeDroppedInFlorida />;
  }

  if (resolvedParamSlug === "dui-vs-dwi-whats-the-difference-in-florida-law") {
    return <DuiVsDwiWhatsTheDifferenceInFloridaLaw />;
  }

  if (
    params.slug === "should-you-talk-to-insurance-after-a-crash-without-a-lawyer" ||
    params.slug === "should-you-talk-to-insurance-after-a-crash-without-a-lawyer.tsx" ||
    params.slug === "Should You Talk to Insurance After a Crash Without a Lawyer" ||
    params.slug === "Should%20You%20Talk%20to%20Insurance%20After%20a%20Crash%20Without%20a%20Lawyer" ||
    params.slug === "talk-to-insurance-after-a-crash-without-lawyer" ||
    params.slug === "talk-to-insurance-after-a-crash-without-lawyer.tsx" ||
    decodeURIComponent(params.slug).trim().toLowerCase().replace(/\.tsx$/, "").replace(/\s+/g, "-") === "should-you-talk-to-insurance-after-a-crash-without-a-lawyer"
  ) {
    return <ShouldYouTalkToInsuranceAfterACrashWithoutALawyer />;
  }

  if (
    params.slug === "can-you-sue-uber-or-lyft-after-an-accident-in-florida" ||
    params.slug === "can-you-sue-uber-or-lyft-after-an-accident-in-florida.tsx" ||
    params.slug === "Can You Sue Uber or Lyft After an Accident in Florida" ||
    params.slug === "Can%20You%20Sue%20Uber%20or%20Lyft%20After%20an%20Accident%20in%20Florida" ||
    params.slug === "can-you-sue-uber-or-lyft-after-accident-in-fl" ||
    params.slug === "can-you-sue-uber-or-lyft-after-accident-in-fl.tsx" ||
    decodeURIComponent(params.slug).trim().toLowerCase().replace(/\.tsx$/, "").replace(/\s+/g, "-") === "can-you-sue-uber-or-lyft-after-an-accident-in-florida"
  ) {
    return <CanYouSueUberOrLyftAfterAnAccidentInFlorida />;
  }

  if (
    params.slug === "can-a-first-time-dui-be-dismissed-in-florida" ||
    params.slug === "can-a-first-time-dui-be-dismissed-in-florida.tsx" ||
    params.slug === "Can a First-Time DUI Be Dismissed in Florida" ||
    params.slug === "Can%20a%20First-Time%20DUI%20Be%20Dismissed%20in%20Florida" ||
    decodeURIComponent(params.slug).trim().toLowerCase().replace(/\.tsx$/, "").replace(/\s+/g, "-") === "can-a-first-time-dui-be-dismissed-in-florida"
  ) {
    return <CanAFirstTimeDuiBeDismissedInFlorida />;
  }

  if (
    params.slug === "what-happens-after-a-dui-arrest-in-florida" ||
    params.slug === "what-happens-after-a-dui-arrest-in-florida.tsx" ||
    params.slug === "What Happens After a DUI Arrest in Florida" ||
    params.slug === "What%20Happens%20After%20a%20DUI%20Arrest%20in%20Florida" ||
    decodeURIComponent(params.slug).trim().toLowerCase().replace(/\.tsx$/, "").replace(/\s+/g, "-") === "what-happens-after-a-dui-arrest-in-florida"
  ) {
    return <WhatHappensAfterADuiArrestInFlorida />;
  }

  if (
    params.slug === "time-limits-for-filing-wrongful-death-cases-in-florida" ||
    params.slug === "time-limits-for-filing-wrongful-death-cases-in-florida.tsx"
  ) {
    return <TimeLimitsForFilingWrongfulDeathCasesInFlorida />;
  }

  if (
    params.slug === "how-a-dui-affects-your-job-and-license-in-florida" ||
    params.slug === "how-a-dui-affects-your-job-and-license-in-florida.tsx"
  ) {
    return <HowADuiAffectsYourJobAndLicenseInFlorida />;
  }

  if (
    params.slug === "difference-between-misdemeanor-and-felony-in-florida" ||
    params.slug === "difference-between-misdemeanor-and-felony-in-florida"
  ) {
    return <DifferenceBetweenMisdemeanorAndFelonyInFlorida />;
  }

  if (
    params.slug === "what-is-a-wrongful-death-claim-in-florida-law" ||
    params.slug === "what-is-a-wrongful-death-claim-in-florida"
  ) {
    return <WhatIsWrongfulDeathClaimFlorida />;
  }

  if (
    params.slug === "dating-violence-defense-strategies-brandon-fl" ||
    params.slug === "dating-violence-allegations-and-defense-strategies-in-brandon"
  ) {
    return <DatingViolenceDefenseStrategiesBrandonFl />;
  }

  if (
    params.slug === "know-medical-negligence-case-indicators" ||
    params.slug === "how-to-know-if-you-have-a-medical-negligence-case"
  ) {
    return <KnowMedicalNegligenceCaseIndicators />;
  }

  if (
    params.slug === "who-can-file-wrongful-death-lawsuit-in-florida-law" ||
    params.slug === "who-can-file-a-wrongful-death-lawsuit-in-florida"
  ) {
    return <WhoCanFileWrongfulDeathLawsuit />;
  }

  if (
    params.slug === "falsely-accused-crime-florida-criminal-defense-lawyer" ||
    params.slug === "what-to-do-if-you-are-falsely-accused-of-a-crime-in-florida"
  ) {
    return <FalselyAccusedCrimeFlorida />;
  }

  if (params.slug === "domestic-battery-charges-attorney-riverview") {
    return <DomesticBatteryChargesAttorneyRiverview />;
  }

  if (params.slug === "how-a-domestic-violence-lawyer-handles-no-contact-orders-hillsborough-county") {
    return <DomesticViolenceNoContactOrders />;
  }

  if (params.slug === "injunction-hearings-defense-attorney-tampa") {
    return <InjunctionHearingsTampa />;
  }

  if (params.slug === "violating-restraining-order-pinellas-county-lawyer") {
    return <ViolatingRestrainingOrder />;
  }

  if (params.slug === "battery-charges-and-defenses-explained-by-a-battery-defense-attorney-in-clearwater") {
    return <BatteryChargesAndDefensesClearwater />;
  }

  if (
    params.slug === "common-causes-of-rideshare-accidents-in-tampa-fl" ||
    params.slug === "common-causes-of-rideshare-accidents-in-tampa-fl.tsx" ||
    params.slug === "Common Causes of Rideshare Accidents in Tampa and Who Pays for Them" ||
    decodeURIComponent(params.slug).trim().toLowerCase().replace(/\.tsx$/, "").replace(/\s+/g, "-") ===
    "common-causes-of-rideshare-accidents-in-tampa-and-who-pays-for-them"
  ) {
    return <CommonCausesOfRideshareAccidentsTampa />;
  }

  if (params.slug === "dui-accident-injury-claim") {
    return <DuiAccidentInjuryClaim />;
  }

  if (params.slug === "what-makes-an-assault-charge-aggravated") {
    return <WhatMakesAnAssaultChargeAggravated />;
  }

  if (params.slug === "assault-charges-defense-lawyer-tampa") {
    return <AssaultChargesExplained />;
  }

  if (params.slug === "what-are-outstanding-warrants") {
    return <WhatAreOutstandingWarrants />;
  }

  if (params.slug === "your-first-court-appearance-explained-by") {
    return <YourFirstCourtAppearanceExplainedBy />;
  }

  if (params.slug === "what-refusing-a-breath-test") {
    return <WhatRefusingABreathTest />;
  }

  if (params.slug === "underage-dui-charges-valrico-florida-lawyer") {
    return <UnderageDuiChargesValricoFloridaLawyer />;
  }

  const blogPostData = await GetAllPostData();

  // FIXED: Use .find(), not .filter()
  const blog = blogPostData?.data?.find(
    (item: any) => item.slug === params.slug
  );

  const postDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  if (!blog) {
    return (
      <>
        <style>{css}</style>
        <BreadcrumbSection
          title="Blogs"
          subtitle="Find informative posts written to help you stay informed and better understand the legal landscape, and more."
        />
        <div className="max-w-[1640px] mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900">No Blog Found</h2>
          <p className="text-gray-600 mt-4">
            The blog you are looking for does not exist.
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{css}</style>

      <BreadcrumbSection
        title="Blogs"
        subtitle="Find informative posts written to help you stay informed and better understand the legal landscape, and more."
      />
      <div>
        <div className="max-w-[1640px] mx-auto px-8  w-full  py-10  ">
          {" "}
          <div className="grid gap-12 mb-10 grid-col-1 sm:grid-cols-3 max-w-[1640px] mx-auto">
            {/* ------- MAIN CONTENT ------- */}
            <div className="col-span-2">
              <p className="text-sm italic text-black mt-4">{blog.category}</p>

              <Image
                width={1000}
                height={500}
                src={blog.featuredImage?.image?.url}
                alt={blog.featuredImage?.altText}
                className="w-full h-auto rounded-2xl mt-4"
              />

              <p className="text-sm italic text-black mt-4">
                {postDate(blog.createdAt)}
              </p>

              <h1 className="text-2xl md:text-4xl font-bold text-[#1B2639] my-6">
                {blog.title}
              </h1>

              <div className="mt-4 text-md">{parse(blog.body)}</div>
            </div>

            {/* ------- SIDEBAR (Recent Blogs) ------- */}
            <div className="col-span-2 sm:col-span-1 h-full md:h-[1000px] overflow-y-scroll p-3 rounded-lg">
              <h2 className="font-medium text-4xl text-black border-b-2 pb-4 mb-6">
                Recent Blogs
              </h2>

              {blogPostData?.data
                ?.filter((b: any) => b.published)
                .map((item: any, i: number) => (
                  <Link
                    key={i}
                    href={`/blogs/${item.slug}`}
                    className="flex items-start gap-3 ps-3 py-3 shadow bg-white my-3"
                  >
                    <div className="relative w-[100px] h-[66px] shrink-0 overflow-hidden rounded bg-gray-50">
                      <Image
                        fill
                        src={item.featuredImage?.image?.url}
                        alt={item.featuredImage?.altText}
                        className="object-cover"
                      />
                    </div>
                    <div className="font-bold text-black line-clamp-2">
                      {item.title}
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
