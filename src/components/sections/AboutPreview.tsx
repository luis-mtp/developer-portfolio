import Link from "next/link";
import { cn } from "@/lib/cn";

interface AboutPreviewProps {
  className?: string;
}

export function AboutPreview({ className }: AboutPreviewProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={cn("px-6 py-20 md:px-[108px]", className)}
    >
      <div className="mx-auto flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-center lg:gap-24">
        {/* Left Column — Heading */}
        <div className="shrink-0 lg:w-auto">
          <h2
            id="about-heading"
            className="font-display text-[48px] leading-[0.9] text-text-primary transition-colors duration-300 hover:text-accent sm:text-[72px] lg:text-[101px]"
          >
            About me
          </h2>
        </div>

        {/* Right Column — Subtitle, description, link */}
        <div className="flex flex-1 flex-col lg:max-w-[700px]">
          <h3 className="font-body text-[24px] font-medium leading-[1.4] text-text-primary sm:text-[32px]">
            I am an Information Technology Student.
            <br />
            Specializing in Mobile and Web Application.
          </h3>

          <p className="mt-6 font-body text-[18px] leading-[1.5] text-text-secondary/80">
            I&apos;m <strong className="font-bold text-text-secondary">Luis Martin T. Penabella</strong>, a{" "}
            <strong className="font-bold text-text-secondary">20-year-old sophomore IT Student in National University-Manila</strong>{" "}
            with strong foundation in designs, system planning, and programming.
            I&apos;m dedicated in improving my skills for my future profession driven
            by pure enjoyment of building efficient technology and achieving a
            successful, high-impact career.
          </p>

          <Link
            href="/about"
            className="mt-10 inline-block font-body text-[16px] font-bold uppercase leading-[1.5] text-accent underline underline-offset-4 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            More about me
          </Link>
        </div>
      </div>
    </section>
  );
}
