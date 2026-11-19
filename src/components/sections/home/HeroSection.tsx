"use client";

import React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Phone, Sparkles, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

export function HeroSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative w-full min-h-screen lg:h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-[#0A0A0A] pt-24 pb-16 lg:py-0">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-400/15 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-600/15 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(37,99,235,0.12),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.15),rgba(0,0,0,0))] pointer-events-none" />

      {/* Decorative Grid overlay */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"
        style={{
          maskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)",
        }}
      />

      <div className="container max-w-[1394px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Badge Pill */}
            <motion.div variants={itemVariants} className="mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-200 dark:border-blue-800/80 bg-blue-50/80 dark:bg-blue-950/40 text-xs sm:text-sm font-medium text-[#2563EB] dark:text-[#3B82F6] shadow-xs backdrop-blur-xs">
                <span>Secure</span>
                <span className="w-1.5 h-1.5 rotate-45 bg-[#2563EB] dark:bg-[#3B82F6] shrink-0" />
                <span>Reliable</span>
                <span className="w-1.5 h-1.5 rotate-45 bg-[#2563EB] dark:bg-[#3B82F6] shrink-0" />
                <span>Professional</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-extrabold tracking-tight text-[#111827] dark:text-white leading-[1.08] mb-6"
            >
              Transform Your Business With{" "}
              <span className="bg-gradient-to-b from-[#2563EB] to-[#1D4ED8] bg-clip-text text-transparent block mt-1">
                Braniax Solutions
              </span>
            </motion.h1>

            {/* Description Paragraph */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-[#4B5563] dark:text-[#9CA3AF] max-w-xl leading-relaxed mb-8"
            >
              Innovative Software Solutions, Motion Designs, Product Designs, Brand Development?
              We build what inspires us, with you in mind. Your business deserves better, get started
              with us today!
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-semibold text-white bg-[#2563EB] hover:bg-blue-700 dark:bg-[#3B82F6] dark:hover:bg-blue-600 shadow-lg shadow-blue-500/25 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact#schedule"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full font-semibold text-[#111827] dark:text-white border border-blue-300 dark:border-blue-800 bg-white/80 dark:bg-gray-900/80 hover:bg-blue-50/70 dark:hover:bg-gray-800/80 backdrop-blur-xs transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
                <span>Schedule a free call</span>
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-6 pt-2 border-t border-gray-100 dark:border-gray-800/80 text-xs sm:text-sm text-[#4B5563] dark:text-[#9CA3AF]"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
                <span>Enterprise Quality</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
                <span>Rapid Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
                <span>24/7 Support</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Lightweight Animated Mesh & Geometric Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center w-full min-h-[360px] sm:min-h-[460px]"
          >
            {/* Outer Glowing Rings */}
            <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
              {/* Outer pulsing ring */}
              <div className="absolute inset-0 rounded-full border border-blue-400/30 dark:border-blue-500/20 animate-[spin_40s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-dashed border-blue-300/40 dark:border-blue-500/30 animate-[spin_30s_linear_infinite_reverse]" />
              <div className="absolute inset-12 rounded-full border border-blue-500/20 dark:border-blue-400/20" />

              {/* Central Glowing Mesh Orb */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-[#2563EB] via-blue-500 to-indigo-600 shadow-[0_0_80px_rgba(37,99,235,0.45)] dark:shadow-[0_0_90px_rgba(59,130,246,0.35)] flex items-center justify-center overflow-hidden p-1">
                {/* Internal animated mesh backdrop */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4),transparent_60%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.15)_0%,transparent_100%)]" />

                {/* SVG Geometric Grid pattern inside orb */}
                <svg
                  className="w-full h-full opacity-35 animate-[spin_60s_linear_infinite]"
                  viewBox="0 0 200 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="100" cy="100" r="80" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="100" cy="100" r="60" stroke="white" strokeWidth="1" />
                  <circle cx="100" cy="100" r="40" stroke="white" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="20" y1="100" x2="180" y2="100" stroke="white" strokeWidth="1" />
                  <line x1="100" y1="20" x2="100" y2="180" stroke="white" strokeWidth="1" />
                  <polygon points="100,30 165,140 35,140" stroke="white" strokeWidth="1" fill="none" />
                </svg>

                {/* Core Brand Badge */}
                <div className="relative z-10 text-center px-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center mx-auto mb-2 shadow-inner">
                    <Sparkles className="w-6 h-6 text-white animate-pulse" />
                  </div>
                  <span className="text-white font-bold text-lg sm:text-xl tracking-tight block drop-shadow-sm">
                    Braniax
                  </span>
                  <span className="text-blue-100 text-xs font-medium tracking-widest uppercase">
                    Solutions
                  </span>
                </div>
              </div>

              {/* Floating Feature Card 1 (Top Right) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 -right-4 sm:top-4 sm:-right-6 bg-white/95 dark:bg-gray-900/90 backdrop-blur-md border border-blue-200 dark:border-blue-900/80 rounded-2xl p-3.5 shadow-xl shadow-blue-950/5 flex items-center gap-3 z-20"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950/70 text-[#2563EB] dark:text-[#3B82F6] flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#111827] dark:text-white">High Velocity</p>
                  <p className="text-[11px] text-[#4B5563] dark:text-[#9CA3AF]">4x Faster Build</p>
                </div>
              </motion.div>

              {/* Floating Feature Card 2 (Bottom Left) */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -left-4 sm:bottom-4 sm:-left-6 bg-white/95 dark:bg-gray-900/90 backdrop-blur-md border border-blue-200 dark:border-blue-900/80 rounded-2xl p-3.5 shadow-xl shadow-blue-950/5 flex items-center gap-3 z-20"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950/70 text-[#2563EB] dark:text-[#3B82F6] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#111827] dark:text-white">Reliability</p>
                  <p className="text-[11px] text-[#4B5563] dark:text-[#9CA3AF]">99.9% Uptime</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
