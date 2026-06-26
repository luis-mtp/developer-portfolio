import Link from "next/link";
import { cn } from "@/lib/cn";

interface NavbarProps {
  className?: string;
}

const navLinks = [
  { href: "/#hero", label: "Home" },
  { href: "/#projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar({ className }: NavbarProps) {
  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 flex h-24 items-center justify-between px-6 md:px-[60px]",
        "bg-bg-primary/90 backdrop-blur-md border-b border-border/50",
        className
      )}
    >
      <Link
        href="/"
        className="font-display text-[32px] leading-[1.5] tracking-[-0.32px] text-accent transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Luis Penabella
      </Link>

      <nav aria-label="Main navigation">
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="rounded-full px-4 py-2 font-body text-[16px] font-medium leading-[1.6] text-text-secondary transition-all duration-300 hover:bg-accent/10 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
