import { SectionHeading } from "@/components/shared/section-heading";
import { SectionShell } from "@/components/shared/section-shell";
import { Reveal } from "@/components/shared/reveal";
import { GlassCard } from "@/components/ui/glass-card";
import { experiences } from "@/content/portfolio";

export function ExperienceSection() {
  return (
    <SectionShell id="experience" className="bg-surface/35">
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Building through product practice and full-stack execution."
            description="The focus is on turning concepts into complete, maintainable web systems with enough polish to be useful in real hiring and collaboration conversations."
          />
        </Reveal>

        <div className="relative grid gap-5 before:absolute before:left-5 before:top-5 before:hidden before:h-[calc(100%-2.5rem)] before:w-px before:bg-white/10 sm:before:block">
          {experiences.map((item, index) => (
            <Reveal key={item.role} delay={index * 0.08}>
              <div className="relative sm:pl-14">
                <div className="absolute left-3 top-7 hidden size-4 rounded-full border border-accent bg-background shadow-[0_0_0_8px_rgba(6,182,212,0.08)] sm:block" />
                <GlassCard className="p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-xl font-extrabold text-white">{item.role}</h3>
                      <p className="mt-1 font-medium text-accent">{item.company}</p>
                    </div>
                    <p className="rounded-sm border border-white/10 px-3 py-1 text-sm text-muted">
                      {item.period}
                    </p>
                  </div>
                  <p className="mt-4 leading-7 text-muted">{item.description}</p>
                  <ul className="mt-5 grid gap-3">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-6 text-muted">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
