import { cn } from "@/lib/cn";

interface ButtonProps {
  variant: "primary" | "submit" | "icon";
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
}

export function Button({
  variant,
  children,
  className,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  if (variant === "icon") {
    return (
      <button
        type={type}
        aria-label={ariaLabel}
        className={cn(
          "flex size-[54px] items-center justify-center rounded-full bg-bg-icon text-text-primary",
          "transition-colors duration-200",
          "hover:bg-accent hover:text-text-dark",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
          className
        )}
      >
        {children}
      </button>
    );
  }

  if (variant === "submit") {
    return (
      <button
        type={type}
        aria-label={ariaLabel}
        className={cn(
          "h-[54px] rounded-full bg-accent px-10 font-body text-[16px] font-bold uppercase leading-none text-text-dark",
          "transition-all duration-200",
          "hover:bg-blue-700 hover:shadow-lg",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
          className
        )}
      >
        {children}
      </button>
    );
  }

  // primary variant with arrow icon
  return (
    <button
      type={type}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex h-[54px] items-center gap-3 rounded-full bg-accent pl-6 pr-1.5 font-body text-[16px] font-bold uppercase leading-none text-text-dark",
        "transition-all duration-200",
        "hover:bg-blue-700 hover:shadow-lg",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className
      )}
    >
      <span>{children}</span>
      <span className="flex size-[42px] items-center justify-center rounded-full bg-white text-accent">
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4.5 13.5L13.5 4.5M13.5 4.5H6M13.5 4.5V12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}
