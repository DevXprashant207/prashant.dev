import { SectionHeading } from "@/components/shared/section-heading";
import { SectionShell } from "@/components/shared/section-shell";
import { Reveal } from "@/components/shared/reveal";
import { techStack } from "@/content/portfolio";

export function TechStackSection() {
  return (
    <SectionShell id="tech-stack">
      <Reveal>
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools chosen for speed, clarity, and production readiness."
          description="The portfolio uses the same kind of stack I like for modern product work: typed, componentized, animated with restraint, and deployable."
        />
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {techStack.map((item) => (
            <div
              key={item}
              className="rounded-md border border-white/10 bg-white/[0.05] px-4 py-5 text-center text-sm font-semibold text-white shadow-premium backdrop-blur-2xl"
            >
              {item}
            </div>
          ))}
        </div>
      </Reveal>
    </SectionShell>
  );
}
