"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { heroCopy } from "./hero-copy";
import { HeroGlobe } from "./hero-globe";
import profilePhoto from "./profile.jpeg";

const entrance = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 }
};

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative isolate flex min-h-screen overflow-hidden bg-background pt-16"
      aria-labelledby="hero-heading"
    >
      <HeroGlobe />

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,rgba(5,8,22,0.98)_0%,rgba(5,8,22,0.86)_46%,rgba(5,8,22,0.72)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(103,232,249,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(103,232,249,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_72%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

      <div className="container relative z-10 grid min-h-[calc(100vh-4rem)] items-center gap-10 py-14 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,0.48fr)] lg:gap-12">
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.08
              }
            }
          }}
          className="max-w-3xl"
        >
          <motion.p
            variants={entrance}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex rounded-sm border border-cyan-300/20 bg-cyan-300/[0.07] px-4 py-2 text-sm font-medium text-cyan-100 backdrop-blur-xl"
          >
            {heroCopy.role}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={entrance}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl font-display text-5xl font-black leading-[0.96] tracking-normal text-white sm:text-7xl lg:text-[6.25rem]"
          >
            <span className="bg-[linear-gradient(120deg,#FFFFFF_0%,#C7D2FE_38%,#67E8F9_72%,#FFFFFF_100%)] bg-clip-text text-transparent">
              {heroCopy.heading}
            </span>
          </motion.h1>

          <motion.p
            variants={entrance}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg"
          >
            {heroCopy.description}
          </motion.p>

          <motion.div
            variants={entrance}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button href={heroCopy.actions.projects.href}>
              <span>{heroCopy.actions.projects.label}</span>
              <ArrowDownRight className="ml-2 size-4" aria-hidden="true" />
            </Button>
            <Button href={heroCopy.actions.resume.href} variant="secondary" download>
              <span>{heroCopy.actions.resume.label}</span>
              <Download className="ml-2 size-4" aria-hidden="true" />
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto grid w-full max-w-md gap-4 sm:max-w-none sm:grid-cols-[minmax(16rem,0.72fr)_1fr] lg:max-w-[26rem] lg:grid-cols-1"
          aria-label="Portfolio positioning"
        >
          <GlassCard className="relative overflow-hidden p-2.5">
            <div className="absolute inset-x-8 top-6 h-28 rounded-full bg-accent/15 blur-3xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-white/10 bg-surface">
              <Image
                src={profilePhoto}
                alt="Portrait of Prashant Thakur"
                fill
                priority
                sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent" />
            </div>
          </GlassCard>

          <div className="grid grid-cols-3 gap-3">
            {heroCopy.stats.map((stat) => (
              <GlassCard
                key={stat.label}
                className="min-h-24 p-4 sm:min-h-28 sm:p-5 lg:min-h-24"
              >
                <p className="text-xl font-extrabold leading-none text-white sm:text-2xl lg:text-xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs leading-5 text-muted sm:text-sm">{stat.label}</p>
              </GlassCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
