"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function CTASection() {
  return (
    <section className="relative w-full py-20 sm:py-28 overflow-hidden bg-gradient-to-br from-[#1E40AF] via-[#2563EB] to-[#1D4ED8] text-white">
      {/* Background Decorative Ripples and Glow */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-indigo-900/40 blur-3xl pointer-events-none" />

      {/* SVG Decorative Grid lines */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none"
        style={{
          maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, #000 60%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, #000 60%, transparent 100%)",
        }}
      />

      <div className="container max-w-[1394px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <ScrollReveal direction="up" className="max-w-3xl mx-auto flex flex-col items-center">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/25 bg-white/10 backdrop-blur-md text-xs sm:text-sm font-semibold tracking-wider uppercase mb-6 shadow-xs">
            <Sparkles className="w-4 h-4 text-blue-200" />
            <span>Let&apos;s Build Something Extraordinary</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12]">
            Ready to Transform Your Business?
          </h2>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Whether you need a high-impact digital product built from scratch, an enterprise platform scaled, or a brand experience reimagined — Braniax Solutions is your trusted technology partner.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-[#1D4ED8] bg-white hover:bg-blue-50 shadow-2xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] group"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact#schedule"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-white border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule a Call</span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default CTASection;
