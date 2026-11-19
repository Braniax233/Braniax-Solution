"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  TrendingUp,
  Globe2,
  Lightbulb,
  Award,
  Handshake,
  ShieldCheck,
  Target,
  Eye,
  Star,
  Quote,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Linkedin,
  Twitter,
  Github,
  CheckCircle,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";
import {
  CORE_PILLARS,
  CORE_VALUES,
  TEAM_MEMBERS,
  TESTIMONIALS,
  FAQS,
  COMPANY_STATS,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  Users: <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  TrendingUp: <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Globe2: <Globe2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
};

const VALUE_ICONS: Record<string, React.ReactNode> = {
  Lightbulb: <Lightbulb className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Award: <Award className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Handshake: <Handshake className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
};

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32 bg-gradient-to-b from-blue-50/60 via-white to-white dark:from-zinc-950 dark:via-[#0A0A0A] dark:to-[#0A0A0A] border-b border-gray-100 dark:border-zinc-900">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-500/10 dark:bg-blue-500/15 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center max-w-4xl mx-auto flex flex-col items-center">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 bg-blue-100/80 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400 border border-blue-200 dark:border-blue-900/60 shadow-xs">
                <Users className="w-3.5 h-3.5" />
                About Us
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.12]">
                Bridging the{" "}
                <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                  Digital Divide
                </span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
                At Braniax Solutions, we believe technology should be an equalizer. We craft
                scalable software, world-class product interfaces, and inspiring motion brand
                experiences that empower forward-thinking organizations worldwide.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Button
                  href="/contact"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="right"
                >
                  Partner With Us
                </Button>
                <Button
                  href="/services"
                  variant="outline"
                  size="lg"
                >
                  Our Services
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Inline Company Stats Bar */}
      <section className="py-12 bg-blue-600 dark:bg-blue-950/60 text-white border-y border-blue-500/30 dark:border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {COMPANY_STATS.map((stat, idx) => (
              <ScrollReveal
                key={stat.label}
                direction="up"
                delay={idx * 0.08}
                className="flex flex-col items-center justify-center"
              >
                <span className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-1">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-medium text-blue-100 uppercase tracking-wider">
                  {stat.label}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <SectionHeader
              badge="PURPOSE &amp; ASPIRATION"
              title={
                <span>
                  Our Mission &amp;{" "}
                  <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                    Global Vision
                  </span>
                </span>
              }
              description="Guided by purpose, driven by technical craftsmanship. Here is what anchors every project we deliver."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Mission Card */}
            <ScrollReveal direction="left" delay={0.1}>
              <div className="h-full rounded-2xl bg-gradient-to-br from-blue-50/70 to-white dark:from-zinc-900 dark:to-zinc-950 border border-blue-200/80 dark:border-blue-900/60 p-8 sm:p-10 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center mb-6 shadow-md shadow-blue-500/25">
                    <Target className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2 block">
                    Our Mission
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Empowering Digital Transformation
                  </h3>
                  <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                    &ldquo;To deliver innovative technology solutions that empower businesses to
                    thrive in the digital age.&rdquo;
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-blue-100 dark:border-zinc-800 flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  <CheckCircle className="w-4 h-4" />
                  <span>Action-oriented &amp; outcome-driven</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Vision Card */}
            <ScrollReveal direction="right" delay={0.2}>
              <div className="h-full rounded-2xl bg-gradient-to-br from-blue-50/70 to-white dark:from-zinc-900 dark:to-zinc-950 border border-blue-200/80 dark:border-blue-900/60 p-8 sm:p-10 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center mb-6 shadow-md shadow-blue-500/25">
                    <Eye className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2 block">
                    Our Vision
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    The Worldwide Standard
                  </h3>
                  <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                    &ldquo;To be the leading technology partner for businesses worldwide, known
                    for excellence, innovation, and reliability.&rdquo;
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-blue-100 dark:border-zinc-800 flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  <CheckCircle className="w-4 h-4" />
                  <span>Sustainable impact across borders</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3 Core Pillars */}
      <section className="py-20 lg:py-28 bg-gray-50/70 dark:bg-zinc-950/70 border-t border-gray-100 dark:border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <SectionHeader
              badge="OUR FOUNDATION"
              title={
                <span>
                  The 3 Core Pillars of{" "}
                  <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                    Braniax Solutions
                  </span>
                </span>
              }
              description="The foundational philosophies that guide our engineering standards, design decisions, and customer relationships."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CORE_PILLARS.map((pillar, idx) => (
              <ScrollReveal
                key={pillar.title}
                direction="up"
                delay={idx * 0.1}
                className="h-full"
              >
                <div className="h-full rounded-2xl bg-white dark:bg-zinc-900 border border-blue-200/80 dark:border-blue-900/40 p-8 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-blue-500 transition-all flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center mb-6">
                      {PILLAR_ICONS[pillar.icon]}
                    </div>
                    <span className="text-xs font-bold font-mono text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-2">
                      Pillar 0{idx + 1}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CEO Word Section */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#0A0A0A] border-t border-gray-100 dark:border-zinc-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
              {/* Background ambient pattern */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none" />
              <Quote className="absolute bottom-6 right-8 w-28 h-28 text-white/10 pointer-events-none" />

              <div className="relative z-10 max-w-3xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/15 text-white border border-white/20 mb-6">
                  Executive Perspective
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white mb-6">
                  &ldquo;We don&apos;t just build software. We engineer digital engines that fuel
                  sustainable, generational growth.&rdquo;
                </h3>
                <p className="text-blue-100 text-base sm:text-lg leading-relaxed mb-8">
                  When we founded Braniax Solutions, we noticed a recurring pattern: ambitious
                  enterprises were often forced to choose between technical depth and design
                  elegance. We established Braniax to bridge that divide. Every product we deploy
                  is engineered for extreme resilience, intuitive usability, and undeniable market
                  distinction.
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center font-bold text-xl text-white">
                    AB
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-white">Alex Braniax</h4>
                    <p className="text-xs text-blue-200">
                      Founder &amp; Chief Executive Officer, Braniax Solutions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 lg:py-28 bg-gray-50/70 dark:bg-zinc-950/70 border-t border-gray-100 dark:border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <SectionHeader
              badge="CULTURE &amp; ETHOS"
              title={
                <span>
                  Our Core{" "}
                  <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                    Values
                  </span>
                </span>
              }
              description="The non-negotiable principles that drive our engineering team, client interactions, and problem-solving methodologies."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {CORE_VALUES.map((val, idx) => (
              <ScrollReveal
                key={val.title}
                direction="up"
                delay={idx * 0.08}
                className="h-full"
              >
                <div className="h-full rounded-2xl bg-white dark:bg-zinc-900 border border-blue-200/80 dark:border-blue-900/40 p-6 sm:p-7 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-blue-500 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center mb-5">
                    {VALUE_ICONS[val.icon]}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#0A0A0A] border-t border-gray-100 dark:border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <SectionHeader
              badge="LEADERSHIP"
              title={
                <span>
                  Meet the{" "}
                  <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                    Leadership Team
                  </span>
                </span>
              }
              description="A multidisciplinary collective of senior engineers, product designers, and brand strategists committed to your success."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map((member, idx) => {
              const initials = member.name
                .split(" ")
                .map((n) => n[0])
                .join("");

              return (
                <ScrollReveal
                  key={member.name}
                  direction="up"
                  delay={idx * 0.08}
                  className="h-full"
                >
                  <div className="h-full rounded-2xl bg-white dark:bg-zinc-900 border border-blue-200/80 dark:border-blue-900/40 p-6 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-blue-500 transition-all flex flex-col justify-between text-center group">
                    <div>
                      {/* Avatar Placeholder Circle */}
                      <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600 to-blue-400 text-white font-bold text-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                        {initials}
                      </div>

                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {member.name}
                      </h3>
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-1 mb-3">
                        {member.role}
                      </p>
                      {member.bio && (
                        <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                          {member.bio}
                        </p>
                      )}
                    </div>

                    {/* Socials */}
                    {member.socialLinks && (
                      <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-center gap-3">
                        {member.socialLinks.linkedin && (
                          <a
                            href={member.socialLinks.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} LinkedIn`}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-zinc-800 transition-colors"
                          >
                            <Linkedin className="w-4 h-4" />
                          </a>
                        )}
                        {member.socialLinks.twitter && (
                          <a
                            href={member.socialLinks.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} Twitter`}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-zinc-800 transition-colors"
                          >
                            <Twitter className="w-4 h-4" />
                          </a>
                        )}
                        {member.socialLinks.github && (
                          <a
                            href={member.socialLinks.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} GitHub`}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-zinc-800 transition-colors"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Marquee / Grid Section */}
      <section className="py-20 lg:py-28 bg-blue-50/40 dark:bg-zinc-950/50 border-t border-gray-100 dark:border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <SectionHeader
              badge="CLIENT TESTIMONIALS"
              title={
                <span>
                  What Our Partners{" "}
                  <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                    Say About Us
                  </span>
                </span>
              }
              description="Authentic feedback from the business leaders, founders, and product directors who build with Braniax Solutions."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <ScrollReveal
                key={t.name}
                direction="up"
                delay={idx * 0.08}
                className="h-full"
              >
                <div className="h-full rounded-2xl bg-white dark:bg-zinc-900 border border-blue-200/80 dark:border-blue-900/40 p-6 sm:p-7 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between">
                  <div>
                    {/* Stars */}
                    <div className="flex items-center gap-1 text-amber-400 mb-4">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base italic leading-relaxed mb-6">
                      &ldquo;{t.text}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-gray-900 dark:text-white">
                        {t.name}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {t.role}, <span className="text-blue-600 dark:text-blue-400">{t.company}</span>
                      </p>
                    </div>
                    <Quote className="w-5 h-5 text-blue-500/30" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#0A0A0A] border-t border-gray-100 dark:border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <SectionHeader
              badge="FREQUENTLY ASKED QUESTIONS"
              title={
                <span>
                  Got Questions?{" "}
                  <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                    We Have Answers.
                  </span>
                </span>
              }
              description="Everything you need to know about starting an engagement, our workflow, and technical capabilities."
            />
          </ScrollReveal>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;

              return (
                <ScrollReveal key={idx} direction="up" delay={idx * 0.05}>
                  <div className="rounded-2xl border border-blue-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 overflow-hidden transition-colors">
                    <button
                      onClick={() => toggleFaq(idx)}
                      type="button"
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold text-base sm:text-lg text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus:outline-none"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={cn(
                          "w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-zinc-800/80">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-blue-600 to-blue-800 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-900/40 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollReveal direction="up">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/15 text-white border border-white/20 mb-6">
              Let&apos;s Build Together
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Ready to take your digital presence to the next level?
            </h2>
            <p className="mt-5 text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
              Join forward-thinking companies that rely on Braniax Solutions for mission-critical
              software, memorable product designs, and impactful motion branding.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button
                href="/contact"
                size="lg"
                className="bg-white text-blue-700 hover:bg-blue-50 hover:text-blue-800 shadow-lg"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Get Started Today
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
