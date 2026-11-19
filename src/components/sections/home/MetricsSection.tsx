"use client";

import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CountUp } from "@/components/animations/CountUp";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { METRICS } from "@/lib/constants";

export function MetricsSection() {
  return (
    <section className="relative w-full py-20 sm:py-28 bg-white dark:bg-[#0A0A0A] overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-blue-500/5 dark:bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container max-w-[1394px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionHeader
          badge="PERFORMANCE METRICS"
          title="Our Track Record"
          description="Numbers speak louder than promises. We have continuously engineered robust software and digital experiences that drive real business growth."
          align="center"
        />

        {/* Stat Cards Grid: stacked zigzag mobile → 2-col tablet → horizontal row desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-12 sm:mt-16">
          {METRICS.map((metric, index) => {
            const isZigzagMobile = index % 2 === 1 ? "sm:translate-y-0 translate-x-2" : "-translate-x-2 sm:translate-x-0";

            return (
              <ScrollReveal
                key={metric.label}
                delay={index * 0.12}
                direction="up"
                className={`w-full ${isZigzagMobile}`}
              >
                <div className="relative h-full rounded-[43px] border border-blue-300 dark:border-blue-800 bg-[#F0F4FF] dark:bg-gray-900 p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-500 dark:hover:border-blue-500 group">
                  {/* Decorative faint corner accent */}
                  <div className="absolute top-6 right-6 w-3 h-3 rounded-full bg-blue-300 dark:bg-blue-700/60 group-hover:bg-[#2563EB] dark:group-hover:bg-[#3B82F6] transition-colors" />

                  {/* Top: Large Animated Counter Number */}
                  <div className="mb-6">
                    <div className="text-[80px] sm:text-[96px] lg:text-[112px] xl:text-[128px] font-medium italic text-[#2563EB] dark:text-[#3B82F6] leading-none tracking-tighter select-none font-sans">
                      <CountUp end={metric.value} suffix={metric.suffix} duration={2200} />
                    </div>
                  </div>

                  {/* Bottom: Label and Description */}
                  <div className="pt-4 border-t border-blue-200/60 dark:border-blue-800/60">
                    <h3 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white mb-2 tracking-tight">
                      {metric.label}
                    </h3>
                    <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
                      {metric.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default MetricsSection;
