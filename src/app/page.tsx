import { HeroSection } from "@/features/hero";
import { AboutSection } from "@/features/about/about-section";
import { AchievementsSection } from "@/features/achievements/achievements-section";
import { ContactSection } from "@/features/contact/contact-section";
import { ExperienceSection } from "@/features/experience/experience-section";
import { Footer } from "@/features/footer/footer";
import { ProjectsSection } from "@/features/projects/projects-section";
import { SkillsSection } from "@/features/skills/skills-section";
import { TechStackSection } from "@/features/tech-stack/tech-stack-section";
import { TestimonialsSection } from "@/features/testimonials/testimonials-section";

export default function HomePage() {
  return (
    <>
      <main id="top">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <TechStackSection />
        <AchievementsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
