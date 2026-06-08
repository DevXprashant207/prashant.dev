import { SectionHeading } from "@/components/shared/section-heading";
import { SectionShell } from "@/components/shared/section-shell";
import { Reveal } from "@/components/shared/reveal";
import { GlassCard } from "@/components/ui/glass-card";
import { aboutHighlights } from "@/content/portfolio";

export function AboutSection() {
  return (
    <SectionShell id="about">
      <div className="grid gap-10 lg:grid-cols-[0.78fr_1fr] lg:items-start">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="I build useful products with polished interfaces and reliable systems."
            description="My work sits at the intersection of frontend craft, backend fundamentals, and product thinking. I prefer clear architecture, fast feedback, and interfaces that feel intentional on every screen size."
          />
        </Reveal>

        <div className="grid gap-4">
          {aboutHighlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <GlassCard className="p-6">
                  <div className="flex gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{item.title}</h3>
                      <p className="mt-2 leading-7 text-muted">{item.description}</p>
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
