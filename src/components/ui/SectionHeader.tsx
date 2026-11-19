"use client";

import React from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  badge?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center" | "right";
  className?: string;
  badgeClassName?: string;
}

export function SectionHeader({
  badge,
  title,
  description,
  align = "center",
  className,
  badgeClassName,
}: SectionHeaderProps) {
  const alignmentClass =
    align === "center"
      ? "text-center items-center mx-auto"
      : align === "right"
      ? "text-right items-end ml-auto"
      : "text-left items-start mr-auto";

  return (
    <ScrollReveal direction="up" className="w-full">
      <div className={cn("flex flex-col max-w-3xl mb-12 lg:mb-16", alignmentClass, className)}>
        {badge && (
          <span
            className={cn(
              "inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-4",
              "bg-blue-50 text-blue-600 border border-blue-200/80",
              "dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-900/60 shadow-xs",
              badgeClassName
            )}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]" />
            {badge}
          </span>
        )}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111827] dark:text-white leading-[1.15]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed max-w-2xl">
            {description}
          </p>
        )}
      </div>
    </ScrollReveal>
  );
}

export default SectionHeader;
