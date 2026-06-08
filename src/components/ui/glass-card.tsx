import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function GlassCard({ className, children, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-md border border-white/10 bg-white/[0.07] shadow-premium backdrop-blur-2xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
