import { ProjectCard } from "@/components/cards/ProjectCard";
import { cn } from "@/lib/cn";

interface FeaturedProjectsProps {
  className?: string;
}

const project = {
  title: "Localized Weather Assistant for Citizens in the Philippines",
  description:
    "Thrive was born from the need to address SDG 13: Climate Action. Many urban and coastal communities face increasing weather risks without the tools to act quickly.",
  tag: "Web App",
  images: ["/thrive1.jpg", "/thrive2.jpg", "/thrive3.jpg", "/thrive4.jpg"],
  year: "2026",
  role: "Front-end Developer",
  liveUrl: "https://imnateliwanag.github.io/news/",
  githubUrl: "https://github.com/ImNateLiwanag/news",
};

export function FeaturedProjects({ className }: FeaturedProjectsProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={cn("px-6 py-20 md:px-[108px]", className)}
    >
      <div className="text-center">
        <h2
          id="projects-heading"
          className="font-display text-[40px] leading-[1.0] text-text-primary transition-colors duration-300 hover:text-accent sm:text-[56px] lg:text-[76px]"
        >
          Featured Project
        </h2>
        <p className="mx-auto mt-4 max-w-[600px] font-body text-[18px] leading-[1.5] text-text-secondary">
          A highlight project that showcases my passion for building beautiful,
          functional, and user-centered digital experiences.
        </p>
      </div>

      <div className="mx-auto mt-16 max-w-5xl">
        <ProjectCard {...project} />
      </div>
    </section>
  );
}
