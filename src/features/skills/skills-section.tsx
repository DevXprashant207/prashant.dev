import { SectionHeading } from "@/components/shared/section-heading";
import { SectionShell } from "@/components/shared/section-shell";
import { Reveal } from "@/components/shared/reveal";
import { GlassCard } from "@/components/ui/glass-card";
import { skills } from "@/content/portfolio";

export function SkillsSection() {
  return (
    <SectionShell id="skills" className="bg-surface/35">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Skills"
          title="Modern full-stack toolkit"
          description="A practical stack for shipping product interfaces, server flows, databases, and deployment-ready experiences."
        />
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <Reveal key={skill.group} delay={index * 0.07}>
              <GlassCard className="h-full p-6">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{skill.group}</h3>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-sm border border-white/10 bg-white/[0.05] px-3 py-2 text-sm text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
