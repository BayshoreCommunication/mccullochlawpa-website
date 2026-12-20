import BreadcrumbSection from "@/components/shared/BreadcrumbSection";
import GetAllPostData from "@/lib/GetPostData";
import BlogPage from "@/components/blog/BlogPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Florida Legal Tips on Injury Claims and Criminal Charges",
  description:
    "Read McCulloch Law's blog for clear guidance on Florida personal injury claims, DUI, drug arrests and your rights after an accident or charge. Updated often.",
  alternates: {
    canonical: "/blogs",
  },
};

export default async function Page() {
  const blogPostData = await GetAllPostData();

  return (
    <div>
      <BreadcrumbSection
        title="Blogs"
        subtitle="Find informative posts written to help you stay informed and better understand the legal landscape, and more."
      />

      {/* Blog listing component */}
      <BlogPage blogPost={blogPostData} />
    </div>
  );
}
