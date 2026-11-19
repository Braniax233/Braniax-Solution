"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Calendar,
  Linkedin,
  Twitter,
  Github,
  Instagram,
  ArrowRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";
import {
  CONTACT_INFO,
  SERVICE_OPTIONS,
  BUDGET_OPTIONS,
  SOCIAL_LINKS,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  selectedServices: string[];
  budget: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    selectedServices: ["Innovative Software Solutions"],
    budget: "$3,000 - $5,000",
    subject: "New Project Inquiry",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const toggleService = (service: string) => {
    setFormData((prev) => {
      const exists = prev.selectedServices.includes(service);
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((s) => s !== service)
          : [...prev.selectedServices, service],
      };
    });
  };

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!formData.fullName.trim()) {
      errs.fullName = "Please enter your full name.";
    }
    if (!formData.email.trim()) {
      errs.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = "Please provide project details (at least 10 characters).";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        selectedServices: ["Innovative Software Solutions"],
        budget: "$3,000 - $5,000",
        subject: "New Project Inquiry",
        message: "",
      });
    }, 1200);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-b from-blue-50/60 via-white to-white dark:from-zinc-950 dark:via-[#0A0A0A] dark:to-[#0A0A0A] border-b border-gray-100 dark:border-zinc-900">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-500/10 dark:bg-blue-500/15 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center max-w-4xl mx-auto flex flex-col items-center">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 bg-blue-100/80 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400 border border-blue-200 dark:border-blue-900/60 shadow-xs">
                <Mail className="w-3.5 h-3.5" />
                Contact Us
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.12]">
                Let&apos;s Build Something{" "}
                <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                  Great Together
                </span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
                Have an ambitious idea, need a technical partner, or want to modernize your
                existing digital product? Fill out the form below or reach us directly.
              </p>

              {/* Turnaround Promise Pill */}
              <div className="mt-8 inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-blue-500/10 dark:bg-blue-500/15 border border-blue-500/20 text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-400">
                <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Turnaround Promise: We respond to all inquiries within 24 hours.</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Two-Column Contact Section */}
      <section className="py-20 lg:py-32 bg-white dark:bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Interactive Project Inquiry Form (Span 7) */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="left">
                <div className="rounded-3xl bg-white dark:bg-zinc-900 border border-blue-200/80 dark:border-blue-900/40 p-6 sm:p-10 shadow-xl shadow-blue-500/5">
                  <div className="mb-8">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      Send a Message
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Tell us about your organization, goals, and timeline.
                    </p>
                  </div>

                  {isSuccess ? (
                    <div className="p-8 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-500/25">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Inquiry Received!
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out to Braniax Solutions. Our team is already
                        reviewing your project details and will be in touch within 24 hours.
                      </p>
                      <Button
                        onClick={() => setIsSuccess(false)}
                        variant="outline"
                        size="sm"
                        className="mt-4"
                      >
                        Submit Another Inquiry
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Name & Email Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="fullName"
                            className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2"
                          >
                            Full Name <span className="text-blue-600">*</span>
                          </label>
                          <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            value={formData.fullName}
                            onChange={(e) =>
                              setFormData({ ...formData, fullName: e.target.value })
                            }
                            placeholder="Alex Morgan"
                            className={cn(
                              "w-full px-4 py-3 rounded-xl border bg-white dark:bg-zinc-800/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all",
                              errors.fullName
                                ? "border-red-500 focus:ring-red-500"
                                : "border-gray-300 dark:border-zinc-700"
                            )}
                          />
                          {errors.fullName && (
                            <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2"
                          >
                            Email Address <span className="text-blue-600">*</span>
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            placeholder="alex@company.com"
                            className={cn(
                              "w-full px-4 py-3 rounded-xl border bg-white dark:bg-zinc-800/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all",
                              errors.email
                                ? "border-red-500 focus:ring-red-500"
                                : "border-gray-300 dark:border-zinc-700"
                            )}
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Phone & Subject Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2"
                          >
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                            placeholder="+1 (555) 000-0000"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="budget"
                            className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2"
                          >
                            Estimated Budget
                          </label>
                          <select
                            id="budget"
                            name="budget"
                            value={formData.budget}
                            onChange={(e) =>
                              setFormData({ ...formData, budget: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800/80 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                          >
                            {BUDGET_OPTIONS.map((opt) => (
                              <option key={opt} value={opt} className="bg-white dark:bg-zinc-900">
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Service Needed: Multi-select Pills */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2.5">
                          Services Needed (Select all that apply)
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {SERVICE_OPTIONS.map((srv) => {
                            const isSelected = formData.selectedServices.includes(srv);
                            return (
                              <button
                                key={srv}
                                type="button"
                                onClick={() => toggleService(srv)}
                                className={cn(
                                  "px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer text-left border",
                                  isSelected
                                    ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                                    : "bg-gray-50 dark:bg-zinc-800/60 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-zinc-700 hover:border-blue-400"
                                )}
                              >
                                {srv}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Project Details Textarea */}
                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2"
                        >
                          Project Details &amp; Objectives <span className="text-blue-600">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          placeholder="Please describe your product concept, target audience, core deliverables, and ideal timeline..."
                          className={cn(
                            "w-full px-4 py-3 rounded-xl border bg-white dark:bg-zinc-800/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-y",
                            errors.message
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 dark:border-zinc-700"
                          )}
                        />
                        {errors.message && (
                          <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {/* Submit Button */}
                      <div>
                        <Button
                          type="submit"
                          size="lg"
                          fullWidth
                          disabled={isSubmitting}
                          icon={<Send className="w-4 h-4" />}
                          iconPosition="right"
                        >
                          {isSubmitting ? "Transmitting..." : "Send Project Inquiry"}
                        </Button>
                      </div>

                      <div className="flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <ShieldCheck className="w-4 h-4 text-blue-500" />
                        <span>Your data is protected by strict confidentiality &amp; non-disclosure.</span>
                      </div>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Contact Info Cards Stacked Vertically (Span 5) */}
            <div className="lg:col-span-5 space-y-5">
              <ScrollReveal direction="right" delay={0.1}>
                {/* Email Card */}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="block p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-blue-200/80 dark:border-blue-900/40 shadow-xs hover:shadow-lg hover:border-blue-500 transition-all duration-200 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        Email Us
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mt-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {CONTACT_INFO.email}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        General inquiries &amp; RFP submissions
                      </p>
                    </div>
                  </div>
                </a>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={0.2}>
                {/* Phone Card */}
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="block p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-blue-200/80 dark:border-blue-900/40 shadow-xs hover:shadow-lg hover:border-blue-500 transition-all duration-200 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        Call Direct
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mt-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {CONTACT_INFO.phone}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Direct client strategy &amp; support desk
                      </p>
                    </div>
                  </div>
                </a>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={0.3}>
                {/* Location Card */}
                <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-blue-200/80 dark:border-blue-900/40 shadow-xs">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        Headquarters
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mt-0.5">
                        {CONTACT_INFO.formattedAddress}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Innovation District campus
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={0.4}>
                {/* Working Hours Card */}
                <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-blue-200/80 dark:border-blue-900/40 shadow-xs">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        Operational Hours
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mt-0.5">
                        {CONTACT_INFO.workingHours}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Engineering emergency on-call 24/7
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Schedule a call CTA Card */}
              <ScrollReveal direction="right" delay={0.5}>
                <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <Calendar className="w-5 h-5 text-blue-200" />
                    <h4 className="font-bold text-base text-white">
                      Prefer to schedule a call?
                    </h4>
                  </div>
                  <p className="text-xs text-blue-100 leading-relaxed mb-4">
                    Book a direct 30-minute discovery video session with our solutions
                    architecture team.
                  </p>
                  <Button
                    size="sm"
                    className="bg-white text-blue-700 hover:bg-blue-50 hover:text-blue-800 w-full"
                    icon={<ArrowRight className="w-3.5 h-3.5" />}
                    iconPosition="right"
                    onClick={() => {
                      alert("Opening booking schedule. Our team will contact you directly!");
                    }}
                  >
                    Schedule 30-min Video Call
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Follow Us / Social Links Section */}
      <section className="py-16 bg-gray-50/70 dark:bg-zinc-950/70 border-t border-gray-100 dark:border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="up">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Follow Our Journey
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-6">
              Stay connected with our design explorations, technical write-ups, and product updates
              across our community channels.
            </p>

            <div className="flex items-center justify-center gap-3 flex-wrap">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400 transition-all text-xs font-medium inline-flex items-center gap-2 shadow-2xs"
                >
                  <span>{item.name}</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
