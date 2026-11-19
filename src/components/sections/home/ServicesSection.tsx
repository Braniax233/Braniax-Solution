"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SERVICES } from "@/lib/constants";

// Blue-tinted gradient palettes for placeholder backgrounds
const CARD_GRADIENTS = [
  "from-[#0d1f4d] via-[#152a65] to-[#0a1226]",
  "from-[#11235a] via-[#1b357f] to-[#071330]",
  "from-[#0b2b5c] via-[#103e7d] to-[#051733]",
  "from-[#142852] via-[#1e3c7b] to-[#09152b]",
];

export function ServicesSection() {
  return (
    <section id="services" className="relative w-full py-20 sm:py-28 bg-[#FFFFFF] dark:bg-[#0A0A0A]">
      <div className="container max-w-[1394px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          badge="SERVICES"
          title="What We Do Best"
          description="We combine engineering excellence, human-centered design, and brand storytelling to build world-class digital experiences."
          align="center"
        />

        {/* Sticky Scroll Cards Stack */}
        <div className="relative mt-12 sm:mt-16 space-y-10 sm:space-y-12 pb-16">
          {SERVICES.map((service, index) => {
            const gradient = CARD_GRADIENTS[index % CARD_GRADIENTS.length];
            return (
              <div
                key={service.slug || service.title}
                className="sticky top-[18vh] sm:top-[20vh] w-full max-w-[1394px] mx-auto transition-transform duration-300"
                style={{ zIndex: index + 1 }}
              >
                <div className="group relative w-full h-[clamp(315px,62vw,641px)] rounded-[27px] overflow-hidden border border-blue-300/40 dark:border-blue-800/60 shadow-2xl bg-gray-950 flex flex-col justify-end p-6 sm:p-10 md:p-14">
                  {/* Background Image / Gradient Placeholder with 102% scale on hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${gradient} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
                  >
                    {/* Abstract decorative geometric lines in background */}
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3B82F6_1px,transparent_1px)] [background-size:24px_24px]" />
                    <div className="absolute -right-24 -top-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
                  </div>

                  {/* Dark Gradient Overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.85) 100%)",
                    }}
                  />

                  {/* Top Bar inside Card: Card Number & Indicator */}
                  <div className="absolute top-6 sm:top-10 left-6 sm:left-10 right-6 sm:right-10 flex items-center justify-between z-10 pointer-events-none">
                    <span className="text-xs sm:text-sm font-mono font-medium tracking-wider text-blue-300 uppercase px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
                      0{index + 1} / 0{SERVICES.length}
                    </span>
                    <span className="hidden sm:inline-block text-xs font-medium text-gray-300 uppercase tracking-widest">
                      Braniax Solutions
                    </span>
                  </div>

                  {/* Content Overlay */}
                  <div className="relative z-10 flex flex-col items-start max-w-4xl">
                    {/* Service Title */}
                    <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-[1.15] mb-3 sm:mb-4">
                      {service.title}
                    </h3>

                    {/* Service Description */}
                    <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed max-w-2xl mb-5 sm:mb-7">
                      {service.description}
                    </p>

                    {/* Pill Tags for Sub-Services */}
                    {service.pills && service.pills.length > 0 && (
                      <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6 sm:mb-8">
                        {service.pills.map((pill) => (
                          <span
                            key={pill}
                            className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white/10 text-white backdrop-blur-md border border-white/15 shadow-xs"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* "Learn more" interactive link with animated underline + rotating arrow */}
                    <Link
                      href={`/services/${service.slug || ""}`}
                      className="inline-flex items-center gap-2 text-white font-medium text-sm sm:text-base transition-colors duration-200 group/link"
                    >
                      <span className="relative">
                        Learn more
                        <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-400 transition-all duration-300 ease-out group-hover:w-full" />
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center transition-all duration-300 group-hover:bg-[#2563EB] group-hover:border-[#2563EB]">
                        <ArrowUpRight className="w-4 h-4 text-white transition-transform duration-300 transform group-hover:rotate-45" />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
