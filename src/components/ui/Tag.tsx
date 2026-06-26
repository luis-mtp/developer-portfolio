import { cn } from "@/lib/cn";

interface TagProps {
  children: React.ReactNode;
  className?: string;
}

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-bg-tag px-4 py-2 font-body text-[14px] font-medium leading-normal text-white",
        className
      )}
    >
      {children}
    </span>
  );
}
