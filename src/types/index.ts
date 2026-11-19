import type { LucideIcon } from 'lucide-react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export type Theme = 'light' | 'dark';

export type ScrollDirection = 'up' | 'down';

export interface ScrollPosition {
  scrollY: number;
  scrollDirection: ScrollDirection;
}

export interface NavItem {
  name: string;
  label?: string;
  href: string;
  icon: LucideIcon | string;
}

export type NavLink = NavItem;

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  asChild?: boolean;
  shiny?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  children?: ReactNode;
}

export interface Service {
  title: string;
  description: string;
  slug: string;
  pills: string[];
  image: string;
  icon?: string | LucideIcon;
  features?: string[];
}

export interface Metric {
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: string | LucideIcon;
  details?: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  avatar?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio?: string;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    website?: string;
  };
}

export interface Solution {
  title: string;
  category: string;
  description: string;
  tools: string[];
  slug?: string;
  image?: string;
  features?: string[];
  badge?: string;
}

export interface IndustrySolution {
  title: string;
  industry: string;
  slug: string;
  description: string;
  features: string[];
  icon: string | LucideIcon;
  badge?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string | LucideIcon;
}

export interface ContactAddress {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: ContactAddress;
  formattedAddress: string;
  workingHours?: string;
  supportEmail?: string;
}

export interface ProjectInquiry {
  fullName: string;
  email: string;
  company?: string;
  budget?: string;
  service?: string;
  message: string;
}
