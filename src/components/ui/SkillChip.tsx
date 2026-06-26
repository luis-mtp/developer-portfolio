import { cn } from "@/lib/cn";

interface SkillChipProps {
  children: React.ReactNode;
  className?: string;
}

export function SkillChip({ children, className }: SkillChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border px-10 py-5 font-body text-[16px] font-bold uppercase leading-none text-white",
        className
      )}
    >
      {children}
    </span>
  );
}
