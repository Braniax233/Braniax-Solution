'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_LINKS, COMPANY_INFO } from '@/lib/constants';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  const pathname = usePathname();
  const { scrollY, scrollDirection } = useScrollPosition();
  const { theme, toggleTheme, isDark } = useTheme();

  // Hide navbar on scroll-down past 80px, reveal on scroll-up
  const isHidden = scrollDirection === 'down' && scrollY > 80;

  return (
    <>
      {/* ======================================================== */}
      {/* DESKTOP & TOP NAVBAR (Fixed Top)                         */}
      {/* ======================================================== */}
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 w-full px-4 md:px-6 lg:px-8 py-3 md:py-4',
          'transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform',
          isHidden ? '-translate-y-full' : 'translate-y-0'
        )}
      >
        <div className="relative mx-auto max-w-7xl flex items-center justify-between">
          {/* Logo on Left */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 z-20 focus:outline-none"
            aria-label="Braniax Solutions Homepage"
          >
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-tr from-[#2563EB] to-[#3B82F6] p-[2px] shadow-sm shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-white dark:bg-[#0A0A0A] rounded-[10px] flex items-center justify-center overflow-hidden">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-[#2563EB] dark:text-[#3B82F6]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* Stylized Modern Hexagonal Neural/Tech Mark */}
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
            </div>
            <span className="font-bold text-lg md:text-xl tracking-tight text-gray-900 dark:text-white">
              Braniax
              <span className="text-[#2563EB] dark:text-[#3B82F6]">.</span>
            </span>
          </Link>

          {/* Centered Floating Pill Navbar (Desktop) */}
          <nav
            aria-label="Desktop navigation"
            className="absolute left-1/2 -translate-x-1/2 inset-y-0 hidden lg:flex items-center z-10"
          >
            <div className="p-2 rounded-xl bg-gray-100/90 dark:bg-gray-900/90 backdrop-blur-md border border-gray-200/60 dark:border-gray-800/80 shadow-sm">
              <ul className="relative flex items-center gap-1.5">
                {NAV_LINKS.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);

                  return (
                    <li key={item.href} className="relative">
                      <Link
                        href={item.href}
                        className={cn(
                          'relative z-10 inline-flex items-center justify-center px-3.5 py-2 rounded-lg text-sm transition-colors duration-300 select-none',
                          isActive
                            ? 'text-[#2563EB] dark:text-[#3B82F6] font-medium'
                            : 'text-[#777777] hover:text-gray-900 dark:hover:text-white hover:bg-gray-200/50 dark:hover:bg-gray-800/50'
                        )}
                      >
                        {/* Animated sliding background pill using Framer Motion layoutId */}
                        {isActive && (
                          <motion.span
                            layoutId="desktopActiveNavIndicator"
                            className="absolute inset-0 rounded-lg bg-white dark:bg-gray-800 shadow-sm z-0"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 30,
                            }}
                          />
                        )}

                        <span className="relative z-10 inline-flex items-center">
                          <Icon className="w-[18px] h-[18px] shrink-0" />
                          {/* Active item text label expands with animated max-width + opacity transition (900ms ease-in-out) */}
                          <span
                            className={cn(
                              'hidden lg:inline-block overflow-hidden whitespace-nowrap transition-[max-width,opacity,padding] duration-900 ease-in-out',
                              isActive
                                ? 'max-w-[120px] opacity-100 pl-2 text-[#2563EB] dark:text-[#3B82F6]'
                                : 'max-w-0 opacity-0 pl-0 pointer-events-none'
                            )}
                          >
                            {item.label || (item as { name?: string }).name}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>

          {/* Right Side Controls: Theme Toggle & CTAs */}
          <div className="flex items-center gap-2.5 z-20">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/80 text-[#777777] hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors duration-200 cursor-pointer shadow-sm hover:scale-105 active:scale-95"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-gray-700" />
              )}
            </button>

            {/* CTA Buttons in Pill Container */}
            <div className="p-1 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/80 flex items-center gap-1.5 shadow-sm">
              <Button
                variant="primary"
                size="sm"
                href={COMPANY_INFO.startProjectUrl}
                className="text-xs md:text-sm px-3.5 md:px-4 py-1.5 md:py-2"
              >
                Start a Project
              </Button>
              <Button
                variant="secondary"
                size="sm"
                href={COMPANY_INFO.scheduleCallUrl}
                className="hidden md:inline-flex text-xs md:text-sm px-3.5 md:px-4 py-1.5 md:py-2 border-0 bg-transparent hover:bg-gray-200/60 dark:hover:bg-gray-800/60"
              >
                Schedule call
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* ======================================================== */}
      {/* MOBILE BOTTOM DOCK NAVIGATION (Fixed Bottom-0)           */}
      {/* ======================================================== */}
      <div
        className={cn(
          'fixed bottom-0 inset-x-0 z-50 p-3 pb-safe flex justify-center lg:hidden pointer-events-none',
          'transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform',
          isHidden ? 'translate-y-[150%]' : 'translate-y-0'
        )}
      >
        <nav
          aria-label="Mobile dock navigation"
          className="pointer-events-auto p-1.5 rounded-2xl bg-gray-100/95 dark:bg-gray-900/95 backdrop-blur-xl border border-gray-200/70 dark:border-gray-800/80 shadow-2xl max-w-[95vw]"
        >
          <ul className="relative flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <li key={`mobile-${item.href}`} className="relative">
                  <Link
                    href={item.href}
                    className={cn(
                      'relative z-10 inline-flex items-center justify-center px-3 py-2 rounded-xl text-xs transition-colors duration-300 select-none',
                      isActive
                        ? 'text-[#2563EB] dark:text-[#3B82F6] font-medium'
                        : 'text-[#777777] hover:text-gray-900 dark:hover:text-white'
                    )}
                  >
                    {/* Animated sliding background pill for mobile dock */}
                    {isActive && (
                      <motion.span
                        layoutId="mobileActiveNavIndicator"
                        className="absolute inset-0 rounded-xl bg-white dark:bg-gray-800 shadow-sm z-0"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}

                    <span className="relative z-10 inline-flex items-center">
                      <Icon className="w-[18px] h-[18px] shrink-0" />
                      {/* Active item text expands smoothly on mobile dock as well */}
                      <span
                        className={cn(
                          'inline-block overflow-hidden whitespace-nowrap transition-[max-width,opacity,padding] duration-900 ease-in-out font-medium',
                          isActive
                            ? 'max-w-[80px] opacity-100 pl-1.5 text-[#2563EB] dark:text-[#3B82F6]'
                            : 'max-w-0 opacity-0 pl-0 pointer-events-none'
                        )}
                      >
                        {item.label || (item as { name?: string }).name}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
}

export default Navbar;
