"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  ExternalLink,
  CircleDollarSign,
  Activity,
  GraduationCap,
  ShoppingBag,
  Building2,
  Cpu,
  Layers,
  CheckCircle2,
  Check,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { CASE_STUDIES, INDUSTRY_SOLUTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const INDUSTRY_ICONS: Record<string, React.ReactNode> = {
  CircleDollarSign: <CircleDollarSign className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Activity: <Activity className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  GraduationCap: <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  ShoppingBag: <ShoppingBag className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Building2: <Building2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Cpu: <Cpu className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
};

const FILTER_TABS = [
  "All",
  "Innovative Software Solutions",
  "Product Designs",
  "Motion Designs",
  "Brand Development",
];

export default function SolutionsPage() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredCaseStudies =
    activeTab === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter(
          (cs) =>
            cs.category.toLowerCase().includes(activeTab.toLowerCase()) ||
            activeTab.toLowerCase().includes(cs.category.toLowerCase())
        );

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32 bg-gradient-to-b from-blue-50/60 via-white to-white dark:from-zinc-950 dark:via-[#0A0A0A] dark:to-[#0A0A0A] border-b border-gray-100 dark:border-zinc-900">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-500/10 dark:bg-blue-500/15 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center max-w-4xl mx-auto flex flex-col items-center">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 bg-blue-100/80 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400 border border-blue-200 dark:border-blue-900/60 shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                Solutions
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.12]">
                Industry Solutions &amp;{" "}
                <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                  Proven Case Studies
                </span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
                Discover how Braniax Solutions solves real-world challenges across diverse
                sectors through engineering excellence, award-winning design, and compelling visual
                storytelling.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Button
                  href="/contact"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="right"
                >
                  Discuss Your Solution
                </Button>
                <Button
                  href="#case-studies"
                  variant="outline"
                  size="lg"
                >
                  View Case Studies
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Case Studies Section with Interactive Filter Tabs */}
      <section id="case-studies" className="py-20 lg:py-28 bg-white dark:bg-[#0A0A0A] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <SectionHeader
              badge="FEATURED WORK"
              title={
                <span>
                  Real Projects.{" "}
                  <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                    Measurable Impact.
                  </span>
                </span>
              }
              description="Explore selected engagements where our software solutions, motion teasers, and UI/UX product designs drove tangible growth for our clients."
            />
          </ScrollReveal>

          {/* Filter Tabs */}
          <div className="flex items-center justify-center flex-wrap gap-2 mb-12 sm:mb-16">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer",
                    isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/20 font-semibold"
                      : "bg-gray-100 dark:bg-zinc-900 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-zinc-800 border border-gray-200/80 dark:border-zinc-800"
                  )}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Case Studies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCaseStudies.map((study, idx) => (
              <ScrollReveal
                key={study.title}
                direction="up"
                delay={idx * 0.08}
                className="h-full"
              >
                <div className="h-full rounded-2xl bg-white dark:bg-zinc-900 border border-blue-200/80 dark:border-blue-900/40 p-6 sm:p-7 shadow-xs hover:shadow-xl hover:-translate-y-1.5 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    {/* Top Meta */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-900/50">
                        {study.category}
                      </span>
                      {study.badge && (
                        <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
                          {study.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {study.title}
                    </h3>

                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                      {study.description}
                    </p>

                    {/* Highlights */}
                    {study.features && (
                      <div className="mb-6 space-y-2">
                        {study.features.map((feat, fIdx) => (
                          <div
                            key={fIdx}
                            className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-300"
                          >
                            <Check className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    {/* Tools / Tech Stack */}
                    <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 flex flex-wrap gap-1.5 mb-4">
                      {study.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-gray-50 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 border border-gray-200/60 dark:border-zinc-700/60"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:gap-2.5 transition-all"
                    >
                      <span>Inquire about similar solution</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Industry Solutions Grid */}
      <section className="py-20 lg:py-32 bg-gray-50/70 dark:bg-zinc-950/70 border-t border-gray-100 dark:border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <SectionHeader
              badge="SPECIALIZED EXPERTISE"
              title={
                <span>
                  Tailored for{" "}
                  <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                    Your Industry
                  </span>
                </span>
              }
              description="Every sector faces unique regulatory, operational, and customer experience demands. We engineer tailored solutions built to address the specific needs of your vertical."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {INDUSTRY_SOLUTIONS.map((sol, idx) => (
              <ScrollReveal
                key={sol.slug}
                direction="up"
                delay={idx * 0.08}
                className="h-full"
              >
                <div className="h-full rounded-2xl bg-white dark:bg-zinc-900 border border-blue-200/70 dark:border-blue-900/40 p-6 sm:p-8 shadow-xs hover:shadow-xl hover:-translate-y-1.5 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                        {typeof sol.icon === "string"
                          ? INDUSTRY_ICONS[sol.icon] || <Cpu className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                          : React.createElement(sol.icon as React.ComponentType<{ className?: string }>, { className: "w-6 h-6 text-blue-600 dark:text-blue-400" })}
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-900/40">
                        {sol.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {sol.title}
                    </h3>
                    <p className="text-xs font-medium text-gray-400 dark:text-gray-500 mb-4">
                      {sol.industry}
                    </p>

                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                      {sol.description}
                    </p>

                    {/* Features list */}
                    <ul className="space-y-2 mb-6">
                      {sol.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-gray-100 dark:border-zinc-800">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 group-hover:gap-2 transition-all"
                    >
                      <span>Consult industry specialist</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-blue-600 to-blue-800 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-900/40 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollReveal direction="up">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/15 text-white border border-white/20 mb-6">
              Custom Architectural Inquiries
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Looking for a custom solution tailored to your enterprise?
            </h2>
            <p className="mt-5 text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
              We partner with industry pioneers to engineer bespoke systems, robust digital
              products, and strategic brand experiences.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button
                href="/contact"
                size="lg"
                className="bg-white text-blue-700 hover:bg-blue-50 hover:text-blue-800 shadow-lg"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Schedule Architecture Consultation
              </Button>
              <Button
                href="/services"
                variant="outline"
                size="lg"
                className="border-white/50 text-white hover:bg-white/10 hover:border-white"
              >
                Explore Full Services
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
