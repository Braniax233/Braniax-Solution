'use client';

import React, { forwardRef } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { ButtonProps, ButtonVariant, ButtonSize } from '@/types';

const variantStyles: Record<ButtonVariant, string> = {
  primary: cn(
    'relative overflow-hidden text-white font-medium',
    'bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]',
    'shadow-sm hover:shadow-md hover:shadow-blue-500/25',
    'border border-blue-400/30'
  ),
  secondary: cn(
    'bg-gray-100 text-gray-900 hover:bg-gray-200',
    'dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700',
    'border border-gray-200 dark:border-gray-700'
  ),
  outline: cn(
    'bg-transparent text-[#2563EB] dark:text-[#3B82F6] hover:bg-blue-50/50 dark:hover:bg-blue-950/30',
    'border border-blue-600/40 hover:border-blue-600 dark:border-blue-400/40 dark:hover:border-blue-400'
  ),
  ghost: cn(
    'bg-transparent text-gray-700 hover:text-gray-900 hover:bg-gray-100/80',
    'dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800/80'
  ),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      href,
      asChild = false,
      shiny = true,
      icon,
      iconPosition = 'right',
      fullWidth = false,
      children,
      disabled,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const isPrimary = variant === 'primary';
    const showShine = shiny && isPrimary && !disabled;

    const baseClasses = cn(
      'group inline-flex items-center justify-center rounded-full font-medium',
      'transition-all duration-300 ease-out select-none cursor-pointer',
      'hover:scale-[1.02] active:scale-[0.98]',
      'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed',
      fullWidth && 'w-full',
      variantStyles[variant],
      sizeStyles[size],
      className
    );

    const shineOverlay = showShine ? (
      <span
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        aria-hidden="true"
      >
        <span className="absolute -inset-full animate-[shimmer_3.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg]" />
      </span>
    ) : null;

    const content = (
      <>
        {shineOverlay}
        {icon && iconPosition === 'left' && (
          <span className="relative z-10 inline-flex items-center shrink-0 mr-1.5 transition-transform duration-200 group-hover:-translate-x-0.5">
            {icon}
          </span>
        )}
        <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>
        {icon && iconPosition === 'right' && (
          <span className="relative z-10 inline-flex items-center shrink-0 ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5">
            {icon}
          </span>
        )}
      </>
    );

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<{ className?: string }>, {
        className: cn(baseClasses, (children.props as { className?: string })?.className),
      });
    }

    if (href) {
      const isExternal = href.startsWith('http://') || href.startsWith('https://');
      return (
        <Link
          href={href}
          className={baseClasses}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={baseClasses}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
