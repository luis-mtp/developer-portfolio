import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { cn } from "@/lib/cn";

interface ContactProps {
  className?: string;
}

export function Contact({ className }: ContactProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={cn("px-6 py-20 md:px-[108px]", className)}
    >
      <div className="flex flex-col gap-16 lg:flex-row lg:gap-24">
        {/* Left Column — Info */}
        <div className="flex flex-col lg:w-1/2">
          <h2
            id="contact-heading"
            className="font-display text-[40px] leading-[1.0] text-text-primary transition-colors duration-300 hover:text-accent sm:text-[56px] lg:text-[76px]"
          >
            Let&apos;s connect
          </h2>

          <p className="mt-6 font-body text-[18px] leading-[1.5] text-text-secondary">
            Feel free to reach out if you want to collaborate on a project,
            have a question, or just want to connect.
          </p>

          <p className="mt-6 font-body text-[18px] leading-[1.5] text-text-secondary">
            Say hello at{" "}
            <a
              href="mailto:penabella.luismartin@gmail.com"
              className="font-medium text-accent underline underline-offset-4 transition-colors hover:text-blue-700"
            >
              penabella.luismartin@gmail.com
            </a>
          </p>

          {/* Social Icons */}
          <div className="mt-8 flex items-center gap-6">
            <SocialIcon href="https://www.linkedin.com/in/luis-mtp/" label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://github.com/luis-mtp" label="GitHub">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </SocialIcon>
          </div>

          {/* Copyright */}
          <footer className="mt-auto pt-16">
            <p className="font-body text-[16px] font-medium leading-[1.6] text-text-secondary">
              &copy; 2026 Luis Penabella
            </p>
          </footer>
        </div>

        {/* Right Column — Form */}
        <div className="lg:w-1/2">
          <form aria-label="Contact form" className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-body text-[16px] font-medium leading-[1.6] text-text-secondary">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="rounded-sm border border-border bg-bg-card px-4 py-3 font-body text-[18px] leading-[1.5] text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-2 focus:outline-offset-2 focus:outline-accent"
                placeholder="Your name"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-body text-[16px] font-medium leading-[1.6] text-text-secondary">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="rounded-sm border border-border bg-bg-card px-4 py-3 font-body text-[18px] leading-[1.5] text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-2 focus:outline-offset-2 focus:outline-accent"
                placeholder="your@email.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="subject" className="font-body text-[16px] font-medium leading-[1.6] text-text-secondary">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                className="rounded-sm border border-border bg-bg-card px-4 py-3 font-body text-[18px] leading-[1.5] text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-2 focus:outline-offset-2 focus:outline-accent"
                placeholder="Subject"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="font-body text-[16px] font-medium leading-[1.6] text-text-secondary">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                className="resize-none rounded-sm border border-border bg-bg-card px-4 py-3 font-body text-[18px] leading-[1.5] text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-2 focus:outline-offset-2 focus:outline-accent"
                placeholder="Your message..."
              />
            </div>

            <div className="mt-4">
              <Button variant="submit" type="submit">
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
