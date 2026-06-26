import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { SkillsSection } from "@/components/sections/SkillsSection";

export const metadata = {
  title: "About | Luis Penabella",
  description:
    "Learn more about Luis Martin T. Penabella — IT student, front-end developer, and UI/UX designer.",
};

const experiences = [
  {
    title: "National University - Manila",
    role: "IT Student",
    date: "2024 — Present",
    description:
      "Pursuing a Bachelor of Science in Information Technology with a specialization in Mobile and Web Application Development. Actively engaged in design thinking, software engineering, and collaborative team projects.",
  },
  {
    title: "GK College",
    role: "Intern",
    date: "2023 — 2024",
    description:
      "Contributed to team-based portfolio development to streamline client presentation assets. Produced high-impact promotional video content for digital marketing, and conducted UX/UI audits of industry websites to pitch strategic design improvements.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Hero / Intro Section */}
        <section
          aria-labelledby="about-page-heading"
          className="px-6 py-20 md:px-[108px]"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
            {/* Image with hover glow */}
            <div className="shrink-0">
              <div className="relative h-[350px] w-[280px] overflow-hidden rounded-lg transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] sm:h-[450px] sm:w-[340px]">
                <Image
                  src="/luis-portrait.jpg"
                  alt="Portrait of Luis Martin T. Penabella"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 280px, 340px"
                />
              </div>
            </div>

            {/* Text */}
            <div className="flex flex-1 flex-col">
              <h1
                id="about-page-heading"
                className="font-display text-[48px] leading-[0.9] text-text-primary transition-colors duration-300 hover:text-accent sm:text-[72px] lg:text-[101px]"
              >
                About me
              </h1>

              <h2 className="mt-8 font-body text-[24px] font-medium leading-[1.4] text-text-primary sm:text-[32px]">
                I am an Information Technology Student.
                <br />
                Specializing in Mobile and Web Application.
              </h2>

              <p className="mt-6 max-w-[640px] font-body text-[18px] leading-[1.5] text-text-secondary/80">
                I&apos;m{" "}
                <strong className="font-bold text-text-secondary">
                  Luis Martin T. Penabella
                </strong>
                , a{" "}
                <strong className="font-bold text-text-secondary">
                  20-year-old sophomore IT Student in National University-Manila
                </strong>{" "}
                with strong foundation in designs, system planning, and
                programming. I&apos;m dedicated in improving my skills for my
                future profession driven by pure enjoyment of building efficient
                technology and achieving a successful, high-impact career.
              </p>

              {/* Social Icons */}
              <div className="mt-6 flex items-center gap-4">
                <SocialIcon
                  href="https://github.com/luis-mtp"
                  label="Visit GitHub profile"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </SocialIcon>

                <SocialIcon
                  href="https://www.linkedin.com/in/luis-mtp/"
                  label="Visit LinkedIn profile"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </SocialIcon>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Skills Section — client component for tooltip */}
        <SkillsSection />

        <SectionDivider />

        {/* Experience Section */}
        <section
          aria-labelledby="experience-heading"
          className="px-6 py-20 md:px-[108px]"
        >
          <div className="mx-auto max-w-6xl">
            <h2
              id="experience-heading"
              className="font-display text-[40px] leading-[1.0] text-text-primary transition-colors duration-300 hover:text-accent sm:text-[56px] lg:text-[76px]"
            >
              Experience
            </h2>

            <div className="mt-10 flex flex-col gap-12">
              {experiences.map((exp) => (
                <div key={exp.title} className="border-t border-border pt-8">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <h3 className="font-body text-[24px] font-medium leading-[1.3] text-text-primary">
                      {exp.title}
                    </h3>
                    <span className="font-body text-[16px] font-medium text-text-secondary">
                      {exp.date}
                    </span>
                  </div>
                  <p className="mt-1 font-body text-[18px] font-semibold leading-[1.5] text-accent">
                    {exp.role}
                  </p>
                  <p className="mt-4 max-w-[700px] font-body text-[18px] leading-[1.5] text-text-secondary">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Back Link */}
        <section className="px-6 py-20 text-center md:px-[108px]">
          <Link
            href="/"
            className="inline-block font-body text-[16px] font-bold uppercase leading-[1.5] text-accent underline underline-offset-4 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            ← Back to Home
          </Link>
        </section>
      </main>
    </>
  );
}
