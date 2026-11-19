import React from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Sparkles,
  Linkedin,
  Twitter,
  Github,
  Instagram,
  ArrowUpRight,
} from "lucide-react";
import {
  COMPANY_NAME,
  COMPANY_TAGLINE,
  CONTACT_INFO,
  NAV_LINKS,
  SERVICES,
} from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-gray-950 dark:bg-black text-gray-300 border-t border-gray-800/80 dark:border-white/10 transition-colors">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Socials (Span 4) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5 group">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl text-white tracking-tight">
                  {COMPANY_NAME.split(" ")[0]}
                  <span className="text-blue-500"> {COMPANY_NAME.split(" ")[1]}</span>
                </span>
              </Link>
              <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
                Empowering businesses worldwide with scalable software engineering,
                human-centric UI/UX product design, high-impact motion graphics, and strategic
                branding.
              </p>
              <p className="text-xs font-medium text-blue-400 tracking-wide uppercase">
                {COMPANY_TAGLINE}
              </p>
            </div>

            {/* Social Icons */}
            <div className="pt-6">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                Connect With Us
              </div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-lg bg-gray-900 hover:bg-blue-600 text-gray-400 hover:text-white border border-gray-800 hover:border-blue-500 flex items-center justify-center transition-all duration-200"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter / X"
                  className="w-9 h-9 rounded-lg bg-gray-900 hover:bg-blue-600 text-gray-400 hover:text-white border border-gray-800 hover:border-blue-500 flex items-center justify-center transition-all duration-200"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-lg bg-gray-900 hover:bg-blue-600 text-gray-400 hover:text-white border border-gray-800 hover:border-blue-500 flex items-center justify-center transition-all duration-200"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-lg bg-gray-900 hover:bg-blue-600 text-gray-400 hover:text-white border border-gray-800 hover:border-blue-500 flex items-center justify-center transition-all duration-200"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                {/* Behance SVG */}
                <a
                  href="https://behance.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Behance"
                  className="w-9 h-9 rounded-lg bg-gray-900 hover:bg-blue-600 text-gray-400 hover:text-white border border-gray-800 hover:border-blue-500 flex items-center justify-center transition-all duration-200"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-4.726 3-3.109 0-5.467-2.046-5.467-5.597 0-3.649 2.502-5.403 5.378-5.403 3.01 0 4.887 1.848 4.887 5.093v1.207h-7.618c.097 1.705 1.341 2.806 3.125 2.806 1.488 0 2.457-.751 2.871-1.606l1.55.5zm-4.81-4.707c-.073-1.424-.954-2.222-2.39-2.222-1.428 0-2.333.864-2.484 2.222h4.874zm-11.916 4.707h-4v-10h4.288c2.408 0 3.712 1.139 3.712 2.766 0 1.229-.691 2.062-1.83 2.417 1.41.365 2.22 1.332 2.22 2.645 0 1.716-1.439 2.172-4.39 2.172zm-1.5-6h1.9c1.076 0 1.815-.367 1.815-1.378 0-.961-.741-1.353-1.815-1.353h-1.9v2.731zm0 4.569h2.153c1.233 0 2.061-.418 2.061-1.503 0-1.123-.842-1.536-2.061-1.536h-2.153v3.039z" />
                  </svg>
                </a>
                {/* Dribbble SVG */}
                <a
                  href="https://dribbble.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dribbble"
                  className="w-9 h-9 rounded-lg bg-gray-900 hover:bg-blue-600 text-gray-400 hover:text-white border border-gray-800 hover:border-blue-500 flex items-center justify-center transition-all duration-200"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm10.124 10.638c-.378-.065-2.614-.439-5.234-.144.385-1.045.727-2.115 1.018-3.201 2.408 1.026 3.921 2.417 4.216 3.345zm-6.242-4.148c-.31 1.059-.672 2.096-1.077 3.109-2.22-.656-4.708-.946-7.391-.849.771-1.748 2.083-3.208 3.738-4.137 1.849.529 3.528 1.157 4.73 1.877zm-9.351 1.777c2.617-.089 5.029.197 7.185.834-.336.938-.707 1.873-1.111 2.8-3.411-.841-7.142.146-8.986.721.464-1.792 1.5-3.328 2.912-4.355zm-4.531 6.733c1.782-.544 5.394-1.46 8.795-.623-.235.688-.485 1.373-.751 2.049-3.237 1.051-6.19 3.256-7.469 4.388-1.028-1.636-1.575-3.649-1.575-5.814 0-.001 0 0 0 0zm2.25 7.428c1.196-1.056 3.992-3.111 7.078-4.095 1.258 3.321 1.895 6.643 2.072 7.674-3.551.493-6.953-1.016-9.15-3.579zm10.82 2.378c-.214-1.229-.868-4.498-2.111-7.771 2.477-.321 4.545.021 4.908.083-.34 3.09-2.128 5.753-4.797 7.688z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links (Span 2) */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-blue-400 transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (Span 3) */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-gray-400 hover:text-blue-400 transition-colors flex items-center justify-between group"
                  >
                    <span>{service.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info (Span 3) */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-sm text-gray-400">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-start gap-3 hover:text-blue-400 transition-colors group"
                >
                  <Mail className="w-4 h-4 text-blue-500 mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="flex items-start gap-3 hover:text-blue-400 transition-colors group"
                >
                  <Phone className="w-4 h-4 text-blue-500 mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-500 mt-1 shrink-0" />
                  <span>{CONTACT_INFO.formattedAddress}</span>
                </div>
              </li>
            </ul>

            <div className="mt-5 p-3 rounded-xl bg-gray-900/80 border border-gray-800">
              <p className="text-xs text-blue-400 font-medium">⚡ Guaranteed Response</p>
              <p className="text-xs text-gray-400 mt-0.5">We respond to all inquiries within 24 hours.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© 2024 Braniax Solutions. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-blue-400 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-gray-700">•</span>
            <Link href="/terms" className="hover:text-blue-400 transition-colors">
              Terms of Service
            </Link>
            <span className="text-gray-700">•</span>
            <Link href="/contact" className="hover:text-blue-400 transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
