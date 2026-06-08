import { SectionHeading } from "@/components/shared/section-heading";
import { SectionShell } from "@/components/shared/section-shell";
import { Reveal } from "@/components/shared/reveal";
import { GlassCard } from "@/components/ui/glass-card";
import { projects } from "@/content/portfolio";

export function ProjectsSection() {
  return (
    <SectionShell id="projects">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Featured Projects"
          title="Selected work shaped for product impact."
          description="Project cards highlight the kind of systems, UI polish, and implementation scope expected from a premium developer portfolio."
        />
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <Reveal key={project.title} delay={index * 0.08}>
              <GlassCard className="group relative h-full overflow-hidden p-6 transition duration-500 hover:-translate-y-1 hover:border-accent/40">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent opacity-80" />
                <div className="flex items-center justify-between gap-4">
                  <div className="flex size-12 items-center justify-center rounded-md bg-white/[0.06] text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-sm border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    {project.category}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-black text-white">{project.title}</h3>
                <p className="mt-3 leading-7 text-muted">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="rounded-sm bg-accent/10 px-3 py-1 text-xs text-cyan-100">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex gap-3">
                  {project.links.map((link) => {
                    const LinkIcon = link.icon;
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        className="inline-flex items-center gap-2 rounded-sm border border-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:border-accent/50 hover:bg-accent/10"
                      >
                        <LinkIcon className="size-4" aria-hidden="true" />
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
