import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-cyan-300 text-slate-950 shadow-[0_16px_42px_rgba(6,182,212,0.26)] hover:bg-cyan-200 focus-visible:outline-cyan-200",
  secondary:
    "border border-white/14 bg-white/[0.06] text-white backdrop-blur-2xl hover:border-cyan-300/60 hover:bg-cyan-300/[0.08] focus-visible:outline-cyan-200"
};

export function Button({
  className,
  variant = "primary",
  children,
  ...props
}: ButtonProps) {
  return (
    <Link
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-sm px-5 text-sm font-semibold transition duration-300 ease-premium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:min-h-12 sm:px-6",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
