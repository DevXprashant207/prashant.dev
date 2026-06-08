import Link from "next/link";
import { navItems } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href="#top" className="font-display text-lg font-black text-white">
            Prashant<span className="text-accent">.</span>
          </Link>
          <p className="mt-2 text-sm text-muted">
            Full Stack Developer building premium web experiences.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-sm px-2 py-1 text-sm text-muted transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
