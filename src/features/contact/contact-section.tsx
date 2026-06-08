import { Send } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { SectionShell } from "@/components/shared/section-shell";
import { Reveal } from "@/components/shared/reveal";
import { GlassCard } from "@/components/ui/glass-card";
import { contactChannels } from "@/content/portfolio";

export function ContactSection() {
  return (
    <SectionShell id="contact" className="bg-surface/35">
      <div className="grid gap-10 lg:grid-cols-[0.82fr_1fr] lg:items-start">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Have a product, role, or collaboration in mind?"
            description="Send a focused message with the problem, scope, and timeline. I’m open to full-stack roles, frontend-heavy product work, and startup collaborations."
          />
          <div className="mt-8 grid gap-3">
            {contactChannels.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="flex items-center gap-4 rounded-md border border-white/10 bg-white/[0.05] p-4 transition hover:border-accent/45 hover:bg-accent/10"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-white">{channel.label}</span>
                    <span className="block truncate text-sm text-muted">{channel.value}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard className="p-6">
            <form className="grid gap-4" action="mailto:hello@prashantthakur.dev" method="post">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold text-white">
                  Name
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    className="min-h-12 rounded-sm border border-white/10 bg-background/70 px-4 text-white outline-none transition placeholder:text-muted/70 focus:border-accent"
                    placeholder="Your name"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-white">
                  Email
                  <input
                    name="email"
                    required
                    type="email"
                    autoComplete="email"
                    className="min-h-12 rounded-sm border border-white/10 bg-background/70 px-4 text-white outline-none transition placeholder:text-muted/70 focus:border-accent"
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-semibold text-white">
                Subject
                <input
                  name="subject"
                  required
                  className="min-h-12 rounded-sm border border-white/10 bg-background/70 px-4 text-white outline-none transition placeholder:text-muted/70 focus:border-accent"
                  placeholder="Project or role"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-white">
                Message
                <textarea
                  name="message"
                  required
                  rows={6}
                  className="resize-none rounded-sm border border-white/10 bg-background/70 px-4 py-3 text-white outline-none transition placeholder:text-muted/70 focus:border-accent"
                  placeholder="Tell me what you want to build."
                />
              </label>
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-5 text-sm font-bold text-background transition duration-300 hover:bg-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <Send className="size-4" aria-hidden="true" />
                Send Message
              </button>
            </form>
          </GlassCard>
        </Reveal>
      </div>
    </SectionShell>
  );
}
