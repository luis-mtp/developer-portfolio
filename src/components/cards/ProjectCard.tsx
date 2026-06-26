"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

interface ProjectInfoItem {
  topic: string;
  value: string;
}

interface ProjectCardProps {
  title: string;
  description: string;
  tag?: string;
  imageUrl?: string;
  images?: string[];
  year: string;
  role: string;
  client?: string;
  liveUrl?: string;
  githubUrl?: string;
  className?: string;
}

export function ProjectCard({
  title,
  description,
  tag,
  imageUrl,
  images,
  year,
  role,
  client,
  liveUrl,
  githubUrl,
  className,
}: ProjectCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const imageList = images && images.length > 0 ? images : imageUrl ? [imageUrl] : [];

  useEffect(() => {
    if (imageList.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % imageList.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [imageList.length]);

  const infoItems: ProjectInfoItem[] = [
    { topic: "Year", value: year },
    { topic: "Role", value: role },
  ];

  if (client) {
    infoItems.push({ topic: "Client", value: client });
  }

  return (
    <article
      className={cn(
        "flex flex-col items-center gap-12 rounded-md border border-border bg-bg-card p-6 shadow-sm lg:flex-row lg:gap-12 lg:p-8",
        className
      )}
    >
      {/* Image Container with fade slideshow */}
      <div className="relative flex w-full flex-shrink-0 items-center justify-center overflow-hidden rounded-md bg-bg-primary p-4 lg:h-[500px] lg:w-[500px]">
        {tag && (
          <div className="absolute top-4 left-4 z-10">
            <Tag>{tag}</Tag>
          </div>
        )}
        <div className="relative aspect-square w-full overflow-hidden rounded-md">
          {imageList.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt={`Screenshot ${index + 1} of ${title} project`}
              fill
              className={cn(
                "object-cover transition-opacity duration-1000 ease-in-out",
                index === activeIndex ? "opacity-100" : "opacity-0"
              )}
              sizes="(max-width: 1024px) 100vw, 500px"
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col">
        <h3 className="font-body text-[24px] font-medium leading-[1.4] text-text-primary sm:text-[32px]">
          {title}
        </h3>

        <p className="mt-4 font-body text-[18px] leading-[1.5] text-text-secondary">
          {description}
        </p>

        {/* Project Info */}
        <div className="mt-8">
          <h4 className="font-body text-[16px] font-semibold uppercase leading-[1.5] text-text-primary">
            Project Info
          </h4>

          <ul className="mt-4">
            {infoItems.map((item) => (
              <li
                key={item.topic}
                className="flex items-center justify-between border-t border-border py-3"
              >
                <span className="font-body text-[16px] font-medium text-text-secondary">
                  {item.topic}
                </span>
                <span className="font-body text-[16px] font-medium text-text-primary">
                  {item.value}
                </span>
              </li>
            ))}
            <li className="border-t border-border" aria-hidden="true" />
          </ul>
        </div>

        {/* Action Links */}
        <div className="mt-8 flex items-center gap-6">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-[16px] font-bold uppercase leading-[1.5] text-accent underline underline-offset-4 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Live Demo
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-[16px] font-bold uppercase leading-[1.5] text-accent underline underline-offset-4 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              See on GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
