import { SectionHeading } from "@/components/shared/section-heading";
import { SectionShell } from "@/components/shared/section-shell";
import { Reveal } from "@/components/shared/reveal";
import { GlassCard } from "@/components/ui/glass-card";
import { achievements } from "@/content/portfolio";

export function AchievementsSection() {
  return (
    <SectionShell id="achievements" className="bg-surface/35">
      <Reveal>
        <SectionHeading
          eyebrow="Achievements"
          title="Signals that matter for a modern web portfolio."
          description="The current version emphasizes measurable performance goals, a 3D visual identity, and broad full-stack coverage."
        />
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {achievements.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.label} delay={index * 0.08}>
              <GlassCard className="h-full p-6">
                <Icon className="size-7 text-accent" aria-hidden="true" />
                <p className="mt-5 text-4xl font-black text-white">{item.value}</p>
                <h3 className="mt-2 text-lg font-bold text-white">{item.label}</h3>
                <p className="mt-3 leading-7 text-muted">{item.description}</p>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
