"use client";

import React from "react";
import { Compass, Palette, Code2, Rocket } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PROCESS_STEPS } from "@/lib/constants";

// Map icon string to Lucide component
const iconMap = {
  Compass: Compass,
  Palette: Palette,
  Code2: Code2,
  Rocket: Rocket,
};

export function ProcessSection() {
  return (
    <section id="process" className="relative w-full py-20 sm:py-28 bg-[#FFFFFF] dark:bg-[#0A0A0A] overflow-hidden">
      {/* Decorative background grid and glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container max-w-[1394px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionHeader
          badge="OUR PROCESS"
          title="The Braniax Formula"
          description="A battle-tested methodology engineered to transform complex business challenges into seamless, scalable, and high-converting digital products."
          align="center"
        />

        {/* Process Cards Grid (4 steps) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-12 sm:mt-16">
          {PROCESS_STEPS.map((step, index) => {
            const IconComponent = iconMap[step.icon as keyof typeof iconMap] || Compass;

            return (
              <ScrollReveal
                key={step.number}
                delay={index * 0.15}
                direction="up"
                className="h-full"
              >
                <div className="group relative h-full rounded-[28px] border border-blue-200/80 dark:border-blue-900/60 bg-[#F0F4FF]/60 dark:bg-[#111827]/70 backdrop-blur-xs p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[#2563EB] dark:hover:border-[#3B82F6] hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1">
                  {/* Top: Header with Icon and Big Number */}
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      {/* Icon */}
                      <div className="w-13 h-13 rounded-2xl bg-white dark:bg-gray-800/90 border border-blue-200 dark:border-blue-800 text-[#2563EB] dark:text-[#3B82F6] flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110">
                        <IconComponent className="w-6 h-6" />
                      </div>

                      {/* Number Watermark */}
                      <span className="text-4xl sm:text-5xl font-black font-mono tracking-tighter text-blue-200/70 dark:text-blue-950/80 select-none group-hover:text-blue-400/80 dark:group-hover:text-blue-800/80 transition-colors">
                        {step.number}
                      </span>
                    </div>

                    {/* Step Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-[#111827] dark:text-white mb-3 tracking-tight">
                      {step.title}
                    </h3>

                    {/* Step Description */}
                    <p className="text-sm sm:text-base text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed mb-6">
                      {step.description}
                    </p>
                  </div>

                  {/* Bullet Details */}
                  {step.details && step.details.length > 0 && (
                    <div className="pt-5 border-t border-blue-200/50 dark:border-blue-900/40 space-y-2">
                      {step.details.map((detail) => (
                        <div key={detail} className="flex items-start gap-2 text-xs text-[#4B5563] dark:text-[#9CA3AF]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] dark:bg-[#3B82F6] mt-1 shrink-0" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;
