import { cn } from "@/lib/cn";

interface SectionDividerProps {
  className?: string;
}

export function SectionDivider({ className }: SectionDividerProps) {
  return (
    <hr
      className={cn("mx-6 h-px border-0 bg-border md:mx-[108px]", className)}
      aria-hidden="true"
    />
  );
}
