"use client";

import React from "react";
import { Star, Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { TESTIMONIALS } from "@/lib/constants";

// Helper to get initials from name
function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative w-full py-20 sm:py-28 bg-[#F0F4FF]/40 dark:bg-[#0A0A0A]/90 overflow-hidden">
      {/* Background Gradient elements */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-500/5 dark:bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-indigo-500/5 dark:bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container max-w-[1394px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionHeader
          badge="TESTIMONIALS"
          title="What Our Clients Say"
          description="Hear firsthand from founders, CTOs, and digital leaders who partner with Braniax Solutions to build high-performance products."
          align="center"
        />

        {/* Testimonials Grid (6 cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12 sm:mt-16">
          {TESTIMONIALS.map((testimonial, index) => {
            const initials = getInitials(testimonial.name);

            return (
              <ScrollReveal
                key={testimonial.name}
                delay={index * 0.1}
                direction="up"
                className="h-full"
              >
                <div className="group relative h-full rounded-[28px] border border-blue-200/80 dark:border-blue-900/60 bg-white dark:bg-[#111827]/80 backdrop-blur-xs p-7 sm:p-8 flex flex-col justify-between shadow-lg shadow-blue-500/5 transition-all duration-300 hover:border-[#2563EB] dark:hover:border-[#3B82F6] hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1">
                  {/* Top: Star Rating & Decorative Quote */}
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      {/* Star Rating */}
                      <div className="flex items-center gap-1">
                        {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>

                      {/* Small Quote Mark */}
                      <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-[#3B82F6] flex items-center justify-center">
                        <Quote className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Testimonial Quote */}
                    <p className="text-[#111827] dark:text-gray-100 font-medium text-base sm:text-lg leading-relaxed mb-6 italic">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                  </div>

                  {/* Bottom: Client Profile */}
                  <div className="flex items-center gap-3.5 pt-4 border-t border-gray-100 dark:border-gray-800">
                    {/* Avatar Circle with initials */}
                    <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#2563EB] to-indigo-600 text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
                      {initials}
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-base font-bold text-[#111827] dark:text-white truncate">
                        {testimonial.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#9CA3AF] truncate">
                        {testimonial.role} &middot; <span className="text-[#2563EB] dark:text-[#3B82F6] font-medium">{testimonial.company}</span>
                      </p>
                    </div>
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

export default TestimonialsSection;
