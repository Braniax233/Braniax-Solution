"use client";

import React from "react";
import Link from "next/link";
import {
  Code2,
  Palette,
  PlayCircle,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Compass,
  Layout,
  Code,
  Rocket,
  Layers,
  ChevronRight,
  Cpu,
  Shield,
  Zap,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { SERVICES, PROCESS_STEPS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "innovative-software-solutions": <Code2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  "product-designs": <Palette className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  "motion-designs": <PlayCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  "brand-development": <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
};

const PROCESS_ICONS: Record<string, React.ReactNode> = {
  Compass: <Compass className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Palette: <Palette className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Layout: <Layout className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Code: <Code className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Code2: <Code2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Rocket: <Rocket className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32 bg-gradient-to-b from-blue-50/60 via-white to-white dark:from-zinc-950 dark:via-[#0A0A0A] dark:to-[#0A0A0A] border-b border-gray-100 dark:border-zinc-900">
        {/* Background ambient lighting */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-500/10 dark:bg-blue-500/15 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center max-w-4xl mx-auto flex flex-col items-center">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 bg-blue-100/80 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400 border border-blue-200 dark:border-blue-900/60 shadow-xs">
                <Layers className="w-3.5 h-3.5" />
                Services
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.12]">
                Scalable Digital &amp; Software Solutions{" "}
                <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                  Built for Growth
                </span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
                We design, build, and scale digital products that help businesses run
                smoother, capture attention, and drive measurable results.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Button
                  href="/contact"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="right"
                >
                  Start Your Project
                </Button>
                <Button
                  href="#innovative-software-solutions"
                  variant="outline"
                  size="lg"
                >
                  Explore Capabilities
                </Button>
              </div>

              {/* Quick Jump Bar */}
              <div className="mt-14 pt-8 border-t border-gray-200/80 dark:border-zinc-800 w-full flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm">
                <span className="text-gray-500 dark:text-gray-400 font-medium mr-2">
                  Jump to:
                </span>
                {SERVICES.map((s) => (
                  <a
                    key={s.slug}
                    href={`#${s.slug}`}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-blue-700 transition-all font-medium"
                  >
                    {s.title}
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4 Detailed Service Sections */}
      <div className="space-y-0">
        {SERVICES.map((service, index) => {
          const isReversed = index % 2 === 1;

          return (
            <section
              key={service.slug}
              id={service.slug}
              className={cn(
                "py-20 lg:py-32 scroll-mt-24 border-b border-gray-100 dark:border-zinc-900",
                index % 2 === 0
                  ? "bg-white dark:bg-[#0A0A0A]"
                  : "bg-blue-50/30 dark:bg-zinc-950/50"
              )}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div
                  className={cn(
                    "grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center",
                    isReversed && "lg:[&>*:first-child]:order-2"
                  )}
                >
                  {/* Visual Graphic / Showcase Card (Span 5 or 6) */}
                  <div className="lg:col-span-5 w-full">
                    <ScrollReveal direction={isReversed ? "right" : "left"}>
                      <div className="relative rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-white to-blue-50/50 dark:from-zinc-900 dark:to-zinc-950 border border-blue-200/80 dark:border-blue-900/50 shadow-xl shadow-blue-500/5 overflow-hidden">
                        {/* Glow orb */}
                        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

                        {/* Card Header */}
                        <div className="flex items-center justify-between pb-6 border-b border-gray-100 dark:border-zinc-800">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/80 flex items-center justify-center border border-blue-200 dark:border-blue-800">
                              {SERVICE_ICONS[service.slug]}
                            </div>
                            <div>
                              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                Pillar 0{index + 1}
                              </span>
                              <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                                {service.title}
                              </h3>
                            </div>
                          </div>
                          <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-semibold border border-blue-200/60 dark:border-blue-900/40">
                            PRO
                          </span>
                        </div>

                        {/* Interactive Pill Sub-services */}
                        <div className="mt-6">
                          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                            Included Disciplines
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {service.pills.map((pill) => (
                              <span
                                key={pill}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-800/80 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-zinc-700/80 shadow-2xs hover:border-blue-500 transition-colors"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                                {pill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Graphic metric highlight box */}
                        <div className="mt-8 p-4 rounded-xl bg-blue-500/5 dark:bg-blue-500/10 border border-blue-200/60 dark:border-blue-900/30 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-blue-600 text-white">
                              <Zap className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                                Engineering Velocity
                              </p>
                              <p className="text-sm font-bold text-gray-900 dark:text-white">
                                2x Faster Time to Market
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                              99.9% Uptime
                            </span>
                          </div>
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>

                  {/* Content Column (Span 7) */}
                  <div className="lg:col-span-7">
                    <ScrollReveal direction={isReversed ? "left" : "right"}>
                      <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 border border-blue-200/80 dark:border-blue-900/50">
                          {SERVICE_ICONS[service.slug]}
                          <span>Comprehensive Service</span>
                        </div>

                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                          {service.title}
                        </h2>

                        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                          {service.description}
                        </p>

                        {/* Feature checklist */}
                        <div className="pt-2 space-y-3">
                          <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-white">
                            Key Deliverables &amp; Capabilities:
                          </h4>
                          <div className="space-y-2.5">
                            {service.features?.map((feature, idx) => (
                              <div
                                key={idx}
                                className="flex items-start gap-3 text-sm sm:text-base text-gray-700 dark:text-gray-300"
                              >
                                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* CTAs */}
                        <div className="pt-4 flex flex-wrap items-center gap-4">
                          <Button
                            href="/contact"
                            size="md"
                            icon={<ArrowRight className="w-4 h-4" />}
                            iconPosition="right"
                          >
                            Inquire About This Service
                          </Button>
                          <Button
                            href="/solutions"
                            variant="outline"
                            size="md"
                          >
                            View Case Studies
                          </Button>
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Process Section: "The Braniax Formula" */}
      <section className="py-20 lg:py-32 bg-gray-50/60 dark:bg-black/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <SectionHeader
              badge="OUR PROCESS"
              title={
                <span>
                  The{" "}
                  <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                    Braniax Formula
                  </span>
                </span>
              }
              description="A battle-tested 4-step framework engineered to take your product from early discovery through flawless deployment with predictable timelines and precision execution."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <ScrollReveal
                key={step.number}
                direction="up"
                delay={idx * 0.1}
                className="h-full"
              >
                <div className="h-full p-6 sm:p-7 rounded-2xl bg-white dark:bg-zinc-900 border border-blue-200/70 dark:border-blue-900/50 shadow-sm hover:shadow-md hover:border-blue-500 transition-all duration-200 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-2xl font-black text-blue-600 dark:text-blue-400 font-mono">
                        {step.number}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                        {typeof step.icon === "string"
                          ? PROCESS_ICONS[step.icon] || <Rocket className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                          : React.createElement(step.icon as React.ComponentType<{ className?: string }>, { className: "w-6 h-6 text-blue-600 dark:text-blue-400" })}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                      {step.description}
                    </p>
                  </div>

                  {step.details && (
                    <ul className="pt-4 border-t border-gray-100 dark:border-zinc-800 space-y-2 text-xs text-gray-500 dark:text-gray-400">
                      {step.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-blue-600 to-blue-800 text-white relative overflow-hidden">
        {/* Decorative blur rings */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-900/40 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollReveal direction="up">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/15 text-white border border-white/20 mb-6">
              Ready to Accelerate?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Have a project in mind? Let&apos;s talk.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
              Whether you need full-cycle custom engineering, high-converting product
              designs, or impactful motion storytelling, our team is ready to deliver.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button
                href="/contact"
                size="lg"
                className="bg-white text-blue-700 hover:bg-blue-50 hover:text-blue-800 shadow-lg"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Schedule a Discovery Call
              </Button>
              <Button
                href="/solutions"
                variant="outline"
                size="lg"
                className="border-white/50 text-white hover:bg-white/10 hover:border-white"
              >
                Explore Solutions
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
