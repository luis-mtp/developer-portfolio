import { cn } from "@/lib/cn";

interface SocialIconProps {
  href: string;
  label: string;
  children: React.ReactNode;
  className?: string;
}

export function SocialIcon({ href, label, children, className }: SocialIconProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        "flex size-[54px] items-center justify-center rounded-full bg-bg-icon text-text-secondary",
        "transition-colors duration-200",
        "hover:bg-accent hover:text-text-dark",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className
      )}
    >
      {children}
    </a>
  );
}
