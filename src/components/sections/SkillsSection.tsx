"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

const skillsRow1 = ["HTML", "CSS", "JavaScript", "SQL"];
const skillsRow2 = ["Power BI", "Figma", "Java"];

export function SkillsSection() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <section
      aria-labelledby="skills-heading"
      className="px-6 py-20 md:px-[108px]"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        {/* Circular image with hover tooltip + scale/glow */}
        <div
          className="relative"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <div
            className={cn(
              "relative h-[150px] w-[150px] overflow-hidden rounded-full transition-all duration-300 sm:h-[180px] sm:w-[180px]",
              showTooltip && "scale-110 shadow-[0_0_24px_rgba(37,99,235,0.4)]"
            )}
          >
            <Image
              src="/workshop1.jpg"
              alt="AWS Kiro Workshop"
              fill
              className="object-cover"
              sizes="180px"
            />
          </div>

          {/* Chat bubble tooltip */}
          <div
            className={cn(
              "absolute -top-14 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border-2 border-accent bg-white px-4 py-2 font-body text-[14px] font-medium text-text-primary shadow-sm transition-all duration-200",
              showTooltip
                ? "pointer-events-auto translate-y-0 opacity-100"
                : "pointer-events-none translate-y-2 opacity-0"
            )}
          >
            AWS Kiro Workshop
            {/* Arrow */}
            <div className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-accent bg-white" />
          </div>
        </div>

        <h2
          id="skills-heading"
          className="mt-8 font-display text-[40px] leading-[1.0] text-text-primary transition-colors duration-300 hover:text-accent sm:text-[56px] lg:text-[76px]"
        >
          Skills
        </h2>

        {/* 2-row skills layout */}
        <div className="mt-10 flex flex-col items-center gap-3">
          {/* Row 1 — 4 items */}
          <div className="flex flex-wrap justify-center gap-3">
            {skillsRow1.map((skill) => (
              <span
                key={skill}
                className="inline-flex w-auto items-center rounded-full border border-border px-5 py-2.5 font-body text-[14px] font-bold uppercase leading-none text-text-primary transition-all duration-200 hover:border-accent hover:text-accent hover:shadow-[0_0_12px_rgba(37,99,235,0.3)]"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Row 2 — 3 items */}
          <div className="flex flex-wrap justify-center gap-3">
            {skillsRow2.map((skill) => (
              <span
                key={skill}
                className="inline-flex w-auto items-center rounded-full border border-border px-5 py-2.5 font-body text-[14px] font-bold uppercase leading-none text-text-primary transition-all duration-200 hover:border-accent hover:text-accent hover:shadow-[0_0_12px_rgba(37,99,235,0.3)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
