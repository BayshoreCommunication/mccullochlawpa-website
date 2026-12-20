import Image from "next/image";
import Link from "next/link";
import Reveal from "../motion/Reveal";
import Stagger from "../motion/Stagger";
import { IoIosArrowForward, IoMdCheckboxOutline } from "react-icons/io";

export default function About() {
  return (
    <section className="max-w-[1640px] mx-auto md:py-16 py-8 px-8">
      <div className="grid lg:grid-cols-2 items-center gap-10 md:gap-6">
        {/* Left Image */}
        <div className="overflow-hidden">
          <div className="lg:hidden">
            <Reveal x={-100} opacityFrom={0} duration={1}>
              <Image
                src="/images/optimized/about.webp"
                alt="McCulloch Law, P.A. legal team"
                className="w-full h-auto"
                width={690}
                height={616}
                sizes="100vw"
              />
            </Reveal>
          </div>
          <div className="lg:flex items-center gap-2 hidden">
            <Reveal x={-100} opacityFrom={0} duration={1}>
              <Image
                src="/images/optimized/mcculloch-law-1.webp"
                alt="McCulloch Law office and Tampa courtroom representation"
                className="w-auto h-auto"
                width={400}
                height={1100}
                sizes="(max-width: 1023px) 0px, 20vw"
              />
            </Reveal>
            <div className="flex flex-col items-center gap-2">
              <Reveal y={-100} opacityFrom={0} duration={1}>
                <Image
                  src="/images/optimized/mcculloch-law-2.webp"
                  alt="Attorney Drew McCulloch consulting with clients"
                  className="w-auto h-auto"
                  width={400}
                  height={407}
                  sizes="(max-width: 1023px) 0px, 20vw"
                />
              </Reveal>
              <Reveal y={100} opacityFrom={0} duration={1}>
                <Image
                  src="/images/optimized/mcculloch-law-3.webp"
                  alt="McCulloch Law criminal defense preparation"
                  className="w-auto h-auto"
                  width={400}
                  height={685}
                  sizes="(max-width: 1023px) 0px, 20vw"
                />
              </Reveal>
            </div>
            <div>
              <Reveal x={100} opacityFrom={0} duration={1}>
                <div className="flex flex-col items-center gap-2">
                  <Image
                    src="/images/optimized/mcculloch-law-4.webp"
                    alt="McCulloch Law personal injury advocacy"
                    className="w-auto h-auto"
                    width={400}
                    height={675}
                    sizes="(max-width: 1023px) 0px, 20vw"
                  />
                  <Image
                    src="/images/optimized/mcculloch-law-5.webp"
                    alt="McCulloch Law Tampa Bay legal team"
                    className="w-auto h-auto"
                    width={400}
                    height={411}
                    sizes="(max-width: 1023px) 0px, 20vw"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col">
          <Stagger>
            <Reveal y={100} opacityFrom={0} duration={1}>
              <p className="text-base font-normal text-[#666666] mb-4 border-b-1 border-primary inline-block">
                About Us
              </p>
            </Reveal>
            <Reveal y={100} opacityFrom={0} duration={1}>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                McCulloch Law, P.A.{" "}
                <span className="block text-[#BA8E2D] font-extrabold">
                  Over 15 Years Of Experience
                </span>
              </h2>
            </Reveal>
            <Reveal y={100} opacityFrom={0} duration={1}>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
                McCulloch Law, P.A. proudly serves the Greater Tampa Bay Area,
                providing trusted legal representation in personal injury and
                criminal defense. Led by Attorney Drew McCulloch, a former state
                prosecutor with more than 15 years of experience, the firm is
                committed to protecting your rights, guiding you through complex
                legal matters, and helping you work toward the best possible
                outcome.
              </p>
            </Reveal>
            <Reveal y={100} opacityFrom={0} duration={1}>
              <div className="grid grid-cols-2 gap-4 mt-4 mb-8">
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <IoMdCheckboxOutline
                      size={24}
                      color="#BA8E2D"
                      aria-hidden="true"
                    />
                    Former State Prosecutor
                  </li>
                  <li className="flex items-center gap-2">
                    <IoMdCheckboxOutline
                      size={24}
                      color="#BA8E2D"
                      aria-hidden="true"
                    />
                    Experienced Trial Attorney
                  </li>
                  <li className="flex items-center gap-2">
                    <IoMdCheckboxOutline
                      size={24}
                      color="#BA8E2D"
                      aria-hidden="true"
                    />
                    Proven Case Results
                  </li>
                  <li className="flex items-center gap-2">
                    <IoMdCheckboxOutline
                      size={24}
                      color="#BA8E2D"
                      aria-hidden="true"
                    />
                    Personalized Legal Strategies
                  </li>
                </ul>

                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <IoMdCheckboxOutline
                      size={24}
                      color="#BA8E2D"
                      aria-hidden="true"
                    />
                    24/7 Client Support
                  </li>
                  <li className="flex items-center gap-2">
                    <IoMdCheckboxOutline
                      size={24}
                      color="#BA8E2D"
                      aria-hidden="true"
                    />
                    Award-Winning Representation
                  </li>
                  <li className="flex items-center gap-2">
                    <IoMdCheckboxOutline
                      size={24}
                      color="#BA8E2D"
                      aria-hidden="true"
                    />
                    Free Consultations
                  </li>
                  <li className="flex items-center gap-2">
                    <IoMdCheckboxOutline
                      size={24}
                      color="#BA8E2D"
                      aria-hidden="true"
                    />
                    Strong Court Representation
                  </li>
                </ul>
              </div>
            </Reveal>
            <Reveal y={100} opacityFrom={0} duration={1}>
              <Link
                href="/contact"
                className="px-6 py-4 bg-[#BA8E2D] text-white inline-flex items-center gap-2 rounded-sm hover:bg-yellow-700 mt-4"
              >
                Free Consultation <IoIosArrowForward aria-hidden="true" />
              </Link>
            </Reveal>
          </Stagger>
        </div>
      </div>

      <div>
        <Reveal y={100} opacityFrom={0} duration={1}>
          <div className="flex flex-col md:flex-wrap lg:flex-row mx-auto mt-16 gap-8 justify-center items-center">
            <Image
              src="/images/about/achivements-1.png"
              alt="The National Trial Lawyers Top 100 Trial Lawyers"
              width={296}
              height={150}
              className="max-w-60 h-auto"
            />
            <Image
              src="/images/about/achivements-2.jpeg"
              alt="Super Lawyers Rising Stars recognition"
              width={180}
              height={150}
              className="max-w-36 h-auto"
            />
            <Image
              src="/images/about/achivements-3.png"
              alt="Avvo Rating 10.0 - Drew McCulloch Top Attorney"
              width={296}
              height={150}
              className="max-w-60 h-auto"
            />
            <Image
              src="/images/about/achivements-4.png"
              alt="Avvo 5-Star Client Reviews for Drew McCulloch"
              width={232}
              height={162}
              className="max-w-60 h-auto"
            />
            <Image
              src="/images/about/achivements-5.png"
              alt="5.0 Google average rating from client reviews"
              width={483}
              height={243}
              className="max-w-60 h-auto"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
