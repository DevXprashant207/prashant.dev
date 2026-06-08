import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { SectionShell } from "@/components/shared/section-shell";
import { Reveal } from "@/components/shared/reveal";
import { GlassCard } from "@/components/ui/glass-card";
import { testimonials } from "@/content/portfolio";

export function TestimonialsSection() {
  return (
    <SectionShell id="testimonials">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Testimonials"
          title="How collaborators experience the work."
          description="Replace these placeholders with real recommendations when available; the section structure is ready."
        />
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.name} delay={index * 0.08}>
            <GlassCard className="h-full p-6">
              <Quote className="size-8 text-accent" aria-hidden="true" />
              <p className="mt-5 text-lg leading-8 text-white">{testimonial.quote}</p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="font-bold text-white">{testimonial.name}</p>
                <p className="mt-1 text-sm text-muted">{testimonial.role}</p>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
