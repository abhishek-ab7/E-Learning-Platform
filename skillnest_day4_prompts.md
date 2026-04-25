# SkillNest — Day 4 Prompts for Google Antigravity
## Design System + Core Component Library | Day 4 | 6 Phases
## + Targeted Stitch Prompt (components not covered in Day 3)

---

## 🧠 MODEL GUIDE — Day 4

| Phase | Task | Model |
|---|---|---|
| Phase 1 | Tailwind config tokens + Inter font global setup | **Gemini 2.5 Flash** |
| Phase 2 | Button + Input — final production versions (upgrade from Day 3 stubs) | **Gemini 2.5 Pro High** |
| Phase 3 | Card component + Badge component (6 variants) | **Gemini 2.5 Pro High** |
| Phase 4 | Modal component with focus trap | **Gemini 2.5 Pro High** |
| Phase 5 | Sidebar component + TopNav component | **Gemini 2.5 Pro High** |
| Phase 6 | Skeleton component + /dev/components showcase page | **Gemini 2.5 Pro Low** |
| Any phase fails 2x | Review + debug | **Claude Sonnet 4.6 Thinking** |

---

## CONTEXT BLOCK (paste at top of EVERY prompt)

```
PROJECT CONTEXT:
- Project: SkillNest Education — multi-role online learning platform
- Frontend repo: skillnest-frontend (standalone, NOT a monorepo)
- Stack: Next.js 14 (App Router), TypeScript (strict), Tailwind CSS
- Days 1–3 COMPLETE: Setup, Railway backend, auth frontend (login/register/OTP), Zustand store
- Today is Day 4: Building the full Design System and Core Component Library

WHAT EXISTS FROM DAY 3 (do not recreate, only upgrade if noted):
  components/ui/Button.tsx     ← basic version exists, will be upgraded in Phase 2
  components/ui/Input.tsx      ← basic version exists, will be upgraded in Phase 2
  components/ui/Textarea.tsx   ← exists, keep as-is
  components/auth/ProtectedRoute.tsx ← exists, do not touch
  lib/utils.ts                 ← cn() helper exists

BRAND TOKENS (from tailwind.config.ts — already set up):
  primary:        #7C3AED
  primary-dark:   #6D28D9
  primary-light:  #EDE9FE
  success:        #10B981
  warning:        #F59E0B
  error:          #EF4444
  instructor:     #F97316
  admin:          #475569
  surface:        #F8FAFC
  body-text:      #1E293B
  meta-text:      #64748B
```

---
---

# PHASE 1 — Tailwind Config Tokens + Inter Font Global Setup

> 🤖 **USE: Gemini 2.5 Flash**

---

PROMPT:

```
[PASTE PROJECT CONTEXT BLOCK ABOVE FIRST]

TASK: Extend tailwind.config.ts with all remaining SkillNest brand tokens, confirm Inter font is globally applied, and add utility CSS classes in globals.css. This is the foundation every component depends on.

─────────────────────────────────────────
STEP 1 — REPLACE tailwind.config.ts with the COMPLETE version below
─────────────────────────────────────────

import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // ── Brand primaries ──────────────────────────
        primary: {
          DEFAULT: '#7C3AED',
          dark:    '#6D28D9',
          light:   '#EDE9FE',
        },
        // ── Semantic status ──────────────────────────
        success:    '#10B981',
        warning:    '#F59E0B',
        error:      '#EF4444',
        // ── Portal accents ───────────────────────────
        instructor: '#F97316',
        admin:      '#475569',
        // ── Surfaces & text ──────────────────────────
        surface:     '#F8FAFC',
        'body-text': '#1E293B',
        'meta-text': '#64748B',
        // ── Extended semantic backgrounds ────────────
        'success-bg':    '#ECFDF5',
        'success-border':'#A7F3D0',
        'warning-bg':    '#FFFBEB',
        'warning-border':'#FDE68A',
        'error-bg':      '#FFF1F2',
        'error-border':  '#FECDD3',
        'primary-bg':    '#EDE9FE',
        'primary-border':'#C4B5FD',
        'admin-bg':      '#F1F5F9',
        'admin-border':  '#E2E8F0',
        'instructor-bg': '#FFF7ED',
        'instructor-border': '#FED7AA',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'xs':   ['12px', { lineHeight: '16px' }],
        'sm':   ['13px', { lineHeight: '20px' }],
        'base': ['14px', { lineHeight: '22px' }],
        'md':   ['15px', { lineHeight: '24px' }],
        'lg':   ['16px', { lineHeight: '24px' }],
        'xl':   ['18px', { lineHeight: '28px' }],
        '2xl':  ['20px', { lineHeight: '28px' }],
        '3xl':  ['24px', { lineHeight: '32px' }],
        '4xl':  ['28px', { lineHeight: '36px' }],
        '5xl':  ['32px', { lineHeight: '40px' }],
      },
      spacing: {
        // 4px base grid — already covered by Tailwind defaults
        // Extra semantic spacing:
        'sidebar':    '256px',
        'topbar':     '64px',
        'content-max':'1200px',
      },
      borderRadius: {
        'sm':   '6px',
        DEFAULT:'8px',
        'md':   '10px',
        'lg':   '12px',
        'xl':   '14px',
        '2xl':  '16px',
        '3xl':  '20px',
        'full': '9999px',
      },
      boxShadow: {
        'card':    '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-md': '0 4px 12px rgba(0,0,0,0.08)',
        'card-lg': '0 8px 24px rgba(0,0,0,0.10)',
        'modal':   '0 20px 60px rgba(0,0,0,0.14)',
        'dropdown':'0 8px 24px rgba(0,0,0,0.08)',
        'focus':   '0 0 0 3px rgba(124,58,237,0.20)',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
      },
      animation: {
        'pulse-slow': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow':  'spin 1s linear infinite',
        'fade-in':    'fadeIn 200ms ease-out',
        'slide-up':   'slideUp 200ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      zIndex: {
        'dropdown': '50',
        'modal':    '100',
        'toast':    '200',
      },
    },
  },
  plugins: [],
};

export default config;

─────────────────────────────────────────
STEP 2 — UPDATE app/globals.css
─────────────────────────────────────────

Replace app/globals.css with the following:

@tailwind base;
@tailwind components;
@tailwind utilities;

/* ── Base resets ────────────────────────────────────── */
@layer base {
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    scroll-behavior: smooth;
  }

  body {
    @apply bg-white text-body-text font-sans text-base;
  }

  /* Focus ring for keyboard navigation — never remove outline entirely */
  :focus-visible {
    @apply outline-none ring-2 ring-primary ring-offset-2;
  }

  /* Remove default focus ring (we use :focus-visible) */
  :focus:not(:focus-visible) {
    outline: none;
  }

  /* Scrollbar styling */
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  ::-webkit-scrollbar-track {
    @apply bg-surface;
  }
  ::-webkit-scrollbar-thumb {
    @apply bg-gray-200 rounded-full;
  }
  ::-webkit-scrollbar-thumb:hover {
    @apply bg-meta-text;
  }
}

/* ── Utility component classes ────────────────────────── */
@layer components {
  /* Page title */
  .page-title {
    @apply text-4xl font-bold text-body-text;
  }

  /* Section heading */
  .section-heading {
    @apply text-xl font-semibold text-body-text;
  }

  /* Card base */
  .card {
    @apply bg-white rounded-lg border border-gray-100 shadow-card;
  }

  /* Divider */
  .divider {
    @apply h-px bg-gray-100 w-full;
  }

  /* Meta text helper */
  .text-meta {
    @apply text-xs text-meta-text;
  }
}

─────────────────────────────────────────
STEP 3 — CONFIRM Inter font in app/layout.tsx
─────────────────────────────────────────

Confirm app/layout.tsx already has Inter loaded with weights 400, 500, 600, 700.
If it only has some weights, update to include ALL FOUR:

import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

The body className must include: ${inter.variable} font-sans
Confirm this is already set. If not, update layout.tsx now.

─────────────────────────────────────────
QUALITY STANDARDS
─────────────────────────────────────────

1. Colour tokens must EXACTLY match the spec hex values — do not approximate
2. Inter font must be loaded via next/font/google — never a CDN <link> tag
3. All 4 weights (400, 500, 600, 700) must be explicitly listed in the font config
4. :focus-visible ring uses the primary purple token
5. npm run type-check passes with zero errors
6. npm run build passes with zero errors

─────────────────────────────────────────
DELIVERABLE
─────────────────────────────────────────

Updated files:
  tailwind.config.ts  (complete token set)
  app/globals.css     (base reset + utility classes)
  app/layout.tsx      (confirm all 4 Inter weights)

Confirm: npm run dev starts without Tailwind errors.
Confirm: colour tokens available (test by adding a div with class "bg-primary" — should show purple).
```

---

# PHASE 2 — Button + Input: Final Production Versions

> 🤖 **USE: Gemini 2.5 Pro (High Thinking)**

---

PROMPT:

```
[PASTE PROJECT CONTEXT BLOCK ABOVE FIRST]

PHASE 1 COMPLETE: Tailwind tokens and Inter font fully configured.

NOTE: Basic Button and Input components were created in Day 3 Phase 3. Today we REPLACE those stubs with fully production-grade, fully typed versions that support all states and variants. This is Quality Required.

TASK: Replace components/ui/Button.tsx and components/ui/Input.tsx with the complete final versions.

─────────────────────────────────────────
REPLACE components/ui/Button.tsx — FULL VERSION
─────────────────────────────────────────

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'instructor' | 'admin';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

// ─── Variant styles ───────────────────────────────────────────────────────────

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white hover:bg-primary-dark active:bg-primary-dark ' +
    'focus-visible:ring-primary disabled:bg-primary/40',
  secondary:
    'bg-white text-body-text border border-gray-200 hover:bg-surface ' +
    'active:bg-gray-100 focus-visible:ring-primary disabled:text-meta-text disabled:border-gray-100',
  danger:
    'bg-error text-white hover:bg-red-600 active:bg-red-700 ' +
    'focus-visible:ring-error disabled:bg-error/40',
  ghost:
    'bg-transparent text-primary hover:bg-primary-light active:bg-primary-light/80 ' +
    'focus-visible:ring-primary disabled:text-meta-text',
  instructor:
    'bg-instructor text-white hover:bg-orange-600 active:bg-orange-700 ' +
    'focus-visible:ring-instructor disabled:bg-instructor/40',
  admin:
    'bg-admin text-white hover:bg-slate-700 active:bg-slate-800 ' +
    'focus-visible:ring-admin disabled:bg-admin/40',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm:  'h-8  px-3 text-xs  gap-1.5 rounded',
  md:  'h-10 px-4 text-sm  gap-2   rounded',
  lg:  'h-12 px-6 text-md  gap-2.5 rounded-md',
};

// ─── Component ────────────────────────────────────────────────────────────────

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={cn(
          // Base
          'inline-flex items-center justify-center font-medium',
          'transition-all duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-60',
          'active:scale-[0.98]',
          // Variant
          variantStyles[variant],
          // Size
          sizeStyles[size],
          // Full width
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {/* Loading spinner */}
        {isLoading && (
          <svg
            className="animate-spin h-4 w-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12" cy="12" r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}
        {/* Left icon (not shown during loading) */}
        {!isLoading && leftIcon && (
          <span className="shrink-0" aria-hidden="true">{leftIcon}</span>
        )}
        {/* Label */}
        {children && <span>{children}</span>}
        {/* Right icon */}
        {rightIcon && (
          <span className="shrink-0 ml-auto" aria-hidden="true">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;

─────────────────────────────────────────
REPLACE components/ui/Input.tsx — FULL VERSION
─────────────────────────────────────────

import { forwardRef, InputHTMLAttributes, useId } from 'react';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  prefixIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
  /** Renders a clickable button inside the suffix slot */
  suffixAction?: {
    icon: React.ReactNode;
    label: string;
    onClick: () => void;
  };
  containerClassName?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      prefixIcon,
      suffixIcon,
      suffixAction,
      containerClassName,
      className,
      id,
      required,
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    const hasError = !!error;

    return (
      <div className={cn('flex flex-col gap-1.5', containerClassName)}>
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-body-text select-none"
          >
            {label}
            {required && (
              <span className="text-error ml-0.5" aria-hidden="true">*</span>
            )}
          </label>
        )}

        {/* Input wrapper */}
        <div className="relative flex items-center">
          {/* Prefix icon */}
          {prefixIcon && (
            <span
              className="absolute left-3 text-meta-text pointer-events-none"
              aria-hidden="true"
            >
              {prefixIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            required={required}
            disabled={disabled}
            aria-invalid={hasError ? 'true' : undefined}
            aria-describedby={
              hasError ? errorId : helperText ? helperId : undefined
            }
            className={cn(
              // Base
              'w-full h-10 rounded text-sm text-body-text bg-white',
              'border px-3 placeholder:text-meta-text',
              'transition-colors duration-150',
              // Focus
              'focus:outline-none focus:ring-2 focus:ring-offset-0',
              // Normal state
              !hasError &&
                'border-gray-200 focus:border-primary focus:ring-primary/20',
              // Error state
              hasError &&
                'border-error focus:border-error focus:ring-error/20',
              // Disabled state
              disabled &&
                'bg-surface text-meta-text cursor-not-allowed border-gray-100',
              // Icon padding
              prefixIcon && 'pl-10',
              (suffixIcon || suffixAction) && 'pr-10',
              className
            )}
            {...props}
          />

          {/* Suffix icon or action */}
          {suffixAction ? (
            <button
              type="button"
              onClick={suffixAction.onClick}
              aria-label={suffixAction.label}
              className="absolute right-3 text-meta-text hover:text-body-text transition-colors"
              tabIndex={-1}
            >
              {suffixAction.icon}
            </button>
          ) : suffixIcon ? (
            <span
              className="absolute right-3 text-meta-text pointer-events-none"
              aria-hidden="true"
            >
              {suffixIcon}
            </span>
          ) : null}
        </div>

        {/* Error message */}
        {hasError && (
          <p id={errorId} role="alert" className="text-xs text-error flex items-center gap-1">
            <svg className="w-3 h-3 shrink-0" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M6 1a5 5 0 100 10A5 5 0 006 1zm-.75 3a.75.75 0 011.5 0v2.5a.75.75 0 01-1.5 0V4zm.75 5a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd"/>
            </svg>
            {error}
          </p>
        )}

        {/* Helper text (only shown when no error) */}
        {helperText && !hasError && (
          <p id={helperId} className="text-xs text-meta-text">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;

─────────────────────────────────────────
QUALITY STANDARDS
─────────────────────────────────────────

1. Button: all 6 variants (primary, secondary, danger, ghost, instructor, admin)
2. Button: all 3 sizes (sm, md, lg) with correct height tokens (h-8, h-10, h-12)
3. Button: loading spinner replaces leftIcon during isLoading
4. Button: active:scale-[0.98] micro-interaction on press
5. Button: disabled state uses opacity-60 + cursor-not-allowed
6. Input: useId() generates a stable accessible ID for label/input linkage
7. Input: aria-invalid="true" set on error state
8. Input: aria-describedby links to error OR helper text element
9. Input: suffixAction creates a focusable button (show/hide password pattern)
10. Error message includes an icon — not color alone (accessibility)
11. npm run type-check passes with zero errors

─────────────────────────────────────────
DELIVERABLE
─────────────────────────────────────────

2 files REPLACED (not new — replacing Day 3 stubs):
  components/ui/Button.tsx
  components/ui/Input.tsx

Confirm Day 3 auth pages (login, register, OTP) still render without errors after the replacement.
npm run type-check passes with zero errors.
```

---

# PHASE 3 — Card Component + Badge Component

> 🤖 **USE: Gemini 2.5 Pro (High Thinking)**

---

PROMPT:

```
[PASTE PROJECT CONTEXT BLOCK ABOVE FIRST]

PHASES 1 & 2 COMPLETE: Tailwind tokens set, Button and Input upgraded to final versions.

TASK: Build the Card component (flexible container with optional header) and the Badge component (6 semantic status variants). Both are Quality Required.

─────────────────────────────────────────
CREATE components/ui/Card.tsx
─────────────────────────────────────────

import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

// ─── Card Root ────────────────────────────────────────────────────────────────

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Adds extra padding — default true */
  padded?: boolean;
  /** Removes the border */
  borderless?: boolean;
  /** Removes the shadow */
  flat?: boolean;
  /** Adds hover lift effect */
  hoverable?: boolean;
}

export function Card({
  padded = true,
  borderless = false,
  flat = false,
  hoverable = false,
  children,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-lg',
        !borderless && 'border border-gray-100',
        !flat     && 'shadow-card',
        padded    && 'p-5',
        hoverable && 'transition-shadow duration-200 hover:shadow-card-md hover:-translate-y-0.5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// ─── Card Header ─────────────────────────────────────────────────────────────

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  /** Optional element rendered on the right side of the header (e.g. a Button or link) */
  action?: React.ReactNode;
}

export function CardHeader({
  title,
  subtitle,
  action,
  className,
  ...props
}: CardHeaderProps) {
  return (
    <div
      className={cn('flex items-start justify-between gap-4', className)}
      {...props}
    >
      <div className="min-w-0">
        <h3 className="text-lg font-semibold text-body-text truncate">{title}</h3>
        {subtitle && (
          <p className="text-sm text-meta-text mt-0.5">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

// ─── Card Divider ─────────────────────────────────────────────────────────────

export function CardDivider({ className }: { className?: string }) {
  return <div className={cn('-mx-5 h-px bg-gray-100 my-4', className)} />;
}

// ─── Card Footer ─────────────────────────────────────────────────────────────

interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  /** If true, adds a top border and negative-margin to bleed to card edges */
  bordered?: boolean;
}

export function CardFooter({ bordered = false, children, className, ...props }: CardFooterProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3',
        bordered && '-mx-5 -mb-5 px-5 py-4 border-t border-gray-100 mt-4',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// ─── Default export ───────────────────────────────────────────────────────────

// Attach sub-components for dot-notation usage: <Card.Header />, <Card.Footer />
Card.Header = CardHeader;
Card.Divider = CardDivider;
Card.Footer = CardFooter;

export default Card;

─────────────────────────────────────────
CREATE components/ui/Badge.tsx
─────────────────────────────────────────

import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

// These variant names must match the exact lesson/course status values used in the app
export type BadgeVariant =
  | 'completed'     // #10B981 — course/lesson completed, quiz passed
  | 'in-progress'   // #F59E0B — lesson in progress, pending review
  | 'not-started'   // #64748B — lesson not started
  | 'published'     // #7C3AED — course published/live
  | 'draft'         // #94A3B8 — course saved as draft
  | 'failed'        // #EF4444 — quiz failed, content flagged
  | 'instructor'    // #F97316 — instructor badge / portal marker
  | 'admin';        // #475569 — admin badge / portal marker

export type BadgeSize = 'sm' | 'md';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant: BadgeVariant;
  size?: BadgeSize;
  /** Renders a small dot prefix */
  dot?: boolean;
}

// ─── Variant styles ───────────────────────────────────────────────────────────

const variantStyles: Record<BadgeVariant, string> = {
  'completed':    'bg-success-bg   text-success    border-success-border',
  'in-progress':  'bg-warning-bg   text-warning    border-warning-border',
  'not-started':  'bg-admin-bg     text-meta-text  border-admin-border',
  'published':    'bg-primary-bg   text-primary    border-primary-border',
  'draft':        'bg-surface      text-meta-text  border-gray-200',
  'failed':       'bg-error-bg     text-error      border-error-border',
  'instructor':   'bg-instructor-bg text-instructor border-instructor-border',
  'admin':        'bg-admin-bg     text-admin      border-admin-border',
};

const dotStyles: Record<BadgeVariant, string> = {
  'completed':   'bg-success',
  'in-progress': 'bg-warning',
  'not-started': 'bg-meta-text',
  'published':   'bg-primary',
  'draft':       'bg-meta-text',
  'failed':      'bg-error',
  'instructor':  'bg-instructor',
  'admin':       'bg-admin',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'text-xs px-2 py-0.5 rounded gap-1',
  md: 'text-sm px-2.5 py-1 rounded-sm gap-1.5',
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function Badge({
  variant,
  size = 'sm',
  dot = false,
  children,
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-medium border',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn('w-1.5 h-1.5 rounded-full shrink-0', dotStyles[variant])}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

─────────────────────────────────────────
QUALITY STANDARDS
─────────────────────────────────────────

1. Card uses dot-notation sub-components: Card.Header, Card.Divider, Card.Footer
2. Card.Header has a title + optional subtitle + optional right-side action slot
3. Card.Divider bleeds to card edges (negative margins -mx-5) matching the 20px card padding
4. Badge variant names match the exact status values used in lesson/course APIs
5. Badge colour pairs: text and background use the semantic token colours — never raw hex inline
6. All semantic background tokens (success-bg, warning-bg, etc.) must be defined in tailwind.config.ts (done in Phase 1)
7. npm run type-check passes with zero errors

─────────────────────────────────────────
DELIVERABLE
─────────────────────────────────────────

2 new files:
  components/ui/Card.tsx
  components/ui/Badge.tsx

Quick visual test in /dev/components (will be built in Phase 6):
  Card with title + action, Card without header, Card with footer
  All 8 Badge variants rendered side by side
```

---

# PHASE 4 — Modal Component with Focus Trap

> 🤖 **USE: Gemini 2.5 Pro (High Thinking)**

---

PROMPT:

```
[PASTE PROJECT CONTEXT BLOCK ABOVE FIRST]

PHASES 1–3 COMPLETE: Tailwind tokens, Button, Input, Card, Badge all done.

TASK: Build the Modal component with focus trap, backdrop close, close button, and composable slot architecture. This is Quality Required — focus trap is mandatory.

─────────────────────────────────────────
STEP 1 — Install focus-trap-react
─────────────────────────────────────────

Run: npm install focus-trap-react
Run: npm install --save-dev @types/focus-trap-react

If focus-trap-react types are bundled, skip the @types install.

─────────────────────────────────────────
CREATE components/ui/Modal.tsx
─────────────────────────────────────────

'use client';

import { useEffect, useCallback, useId, HTMLAttributes } from 'react';
import { createPortal } from 'react-dom';
import FocusTrap from 'focus-trap-react';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Modal title — used in the header and for aria-labelledby */
  title?: string;
  /** Sub-title or description below the title */
  description?: string;
  size?: ModalSize;
  /** If true, clicking the backdrop does NOT close the modal */
  preventBackdropClose?: boolean;
  /** If true, pressing Escape does NOT close the modal */
  preventEscapeClose?: boolean;
  children: React.ReactNode;
  className?: string;
}

// ─── Size map ─────────────────────────────────────────────────────────────────

const sizeMap: Record<ModalSize, string> = {
  sm:   'max-w-sm',
  md:   'max-w-md',
  lg:   'max-w-lg',
  xl:   'max-w-2xl',
  full: 'max-w-[95vw]',
};

// ─── Modal Root ───────────────────────────────────────────────────────────────

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  size = 'md',
  preventBackdropClose = false,
  preventEscapeClose = false,
  children,
  className,
}: ModalProps) {
  const titleId = useId();

  // Close on Escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!preventEscapeClose && e.key === 'Escape') onClose();
    },
    [onClose, preventEscapeClose]
  );

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener('keydown', handleKeyDown);
    // Lock body scroll while modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  // Render into body via portal so z-index stacking is clean
  return createPortal(
    <FocusTrap
      focusTrapOptions={{
        allowOutsideClick: true,
        escapeDeactivates: false, // We handle Escape ourselves
      }}
    >
      <div className="fixed inset-0 z-modal flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby={title ? titleId : undefined}>
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
          onClick={preventBackdropClose ? undefined : onClose}
          aria-hidden="true"
        />

        {/* Panel */}
        <div
          className={cn(
            'relative w-full bg-white rounded-2xl shadow-modal',
            'animate-slide-up',
            'flex flex-col max-h-[90vh]',
            sizeMap[size],
            className
          )}
        >
          {/* Header */}
          {title && (
            <div className="flex items-start justify-between gap-4 p-6 pb-4 shrink-0">
              <div className="min-w-0">
                <h2
                  id={titleId}
                  className="text-xl font-semibold text-body-text"
                >
                  {title}
                </h2>
                {description && (
                  <p className="text-sm text-meta-text mt-1">{description}</p>
                )}
              </div>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className={cn(
                  'shrink-0 w-8 h-8 flex items-center justify-center rounded-md',
                  'text-meta-text hover:text-body-text hover:bg-surface',
                  'transition-colors duration-150',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                )}
              >
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M2 2l12 12M14 2L2 14"/>
                </svg>
              </button>
            </div>
          )}

          {/* If no title, still show a standalone close button */}
          {!title && (
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-md text-meta-text hover:text-body-text hover:bg-surface transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M2 2l12 12M14 2L2 14"/>
              </svg>
            </button>
          )}

          {/* Content (scrollable) */}
          <div className="overflow-y-auto flex-1 px-6 pb-2">
            {children}
          </div>
        </div>
      </div>
    </FocusTrap>,
    document.body
  );
}

// ─── Modal sub-components ──────────────────────────────────────────────────────

interface ModalBodyProps extends HTMLAttributes<HTMLDivElement> {}
export function ModalBody({ children, className, ...props }: ModalBodyProps) {
  return (
    <div className={cn('py-2', className)} {...props}>
      {children}
    </div>
  );
}

interface ModalFooterProps extends HTMLAttributes<HTMLDivElement> {
  /** Right-aligns children */
  align?: 'left' | 'right' | 'between';
}
export function ModalFooter({
  align = 'right',
  children,
  className,
  ...props
}: ModalFooterProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 px-6 py-5 pt-4 border-t border-gray-100 shrink-0 mt-2',
        align === 'right'   && 'justify-end',
        align === 'left'    && 'justify-start',
        align === 'between' && 'justify-between',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// ─── Convenience: Confirm dialog ─────────────────────────────────────────────

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'primary';
  isLoading?: boolean;
}

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  isLoading = false,
}: ConfirmModalProps) {
  // Import Button inline to avoid circular deps
  const Button = require('@/components/ui/Button').default;
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} description={description} size="sm">
      <ModalFooter>
        <Button variant="secondary" size="md" onClick={onClose} disabled={isLoading}>
          {cancelLabel}
        </Button>
        <Button variant={variant} size="md" isLoading={isLoading} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </ModalFooter>
    </Modal>
  );
}

Modal.Body = ModalBody;
Modal.Footer = ModalFooter;

export default Modal;

─────────────────────────────────────────
QUALITY STANDARDS
─────────────────────────────────────────

1. CRITICAL: FocusTrap must prevent Tab/Shift+Tab from leaving the modal — keyboard nav stays inside
2. Escape key closes the modal (unless preventEscapeClose is true)
3. Clicking backdrop closes the modal (unless preventBackdropClose is true)
4. Body scroll is locked while modal is open (overflow: hidden on document.body)
5. Modal renders via createPortal into document.body — never inline in the component tree
6. aria-modal="true" and role="dialog" are set on the panel
7. aria-labelledby links the dialog to its h2 title
8. Close button has aria-label="Close modal"
9. Animation: backdrop fades in, panel slides up (using animate-fade-in + animate-slide-up tokens)
10. npm run type-check passes with zero errors

─────────────────────────────────────────
DELIVERABLE
─────────────────────────────────────────

1 new file: components/ui/Modal.tsx
Exports: Modal (default), ModalBody, ModalFooter, ConfirmModal

Manual test:
  Open a modal — confirm Tab key cycles through modal's buttons only (not page behind)
  Press Escape — confirm modal closes
  Click backdrop — confirm modal closes
  Scroll page behind with modal open — body should not scroll
```

---

# PHASE 5 — Sidebar Component + TopNav Component

> 🤖 **USE: Gemini 2.5 Pro (High Thinking)**

---

PROMPT:

```
[PASTE PROJECT CONTEXT BLOCK ABOVE FIRST]

PHASES 1–4 COMPLETE: All tokens, Button, Input, Card, Badge, Modal exist.

TASK: Build the Sidebar component (with collapsed mobile state) and the TopNav component (with notifications bell + avatar dropdown). Both are Quality Required.

─────────────────────────────────────────
IMPORTANT CONTEXT FOR SIDEBAR
─────────────────────────────────────────

The Sidebar must work across all 3 portals WITHOUT modification.
The portal-specific accent color is passed as a prop (not hardcoded).
Default accent: primary (#7C3AED) for student, instructor orange (#F97316), admin slate (#475569).

─────────────────────────────────────────
CREATE components/layout/Sidebar.tsx
─────────────────────────────────────────

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string | number;  // e.g. notification count
  badgeVariant?: 'primary' | 'error' | 'warning';
}

export interface SidebarProps {
  items: NavItem[];
  /** Portal-specific accent. Defaults to primary purple. */
  accentClass?: string;
  /** Portal-specific active background. Defaults to primary-light. */
  activeBgClass?: string;
  /** Header: user name, role label, and optional avatar URL */
  user: {
    name: string;
    role: 'student' | 'instructor' | 'admin';
    avatar?: string | null;
  };
  onLogout?: () => void;
}

// ─── Portal accent presets ────────────────────────────────────────────────────

export const PORTAL_ACCENTS = {
  student:    { text: 'text-primary',    bg: 'bg-primary-bg',    border: 'border-primary' },
  instructor: { text: 'text-instructor', bg: 'bg-instructor-bg', border: 'border-instructor' },
  admin:      { text: 'text-admin',      bg: 'bg-admin-bg',      border: 'border-[#E2E8F0]' },
} as const;

// ─── Avatar initials helper ───────────────────────────────────────────────────

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function Sidebar({ items, user, onLogout }: SidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const accent = PORTAL_ACCENTS[user.role];

  const SidebarContent = () => (
    <aside className="flex flex-col h-full bg-white border-r border-gray-100">
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-gray-100 shrink-0">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm">
            SN
          </span>
          <span className="text-lg font-bold text-body-text">SkillNest</span>
        </Link>
      </div>

      {/* User info */}
      <div className="px-4 py-4 border-b border-gray-100 shrink-0">
        <div className="flex items-center gap-3">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover shrink-0"
            />
          ) : (
            <div className={cn('w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold shrink-0', accent.bg, accent.text)}>
              {getInitials(user.name)}
            </div>
          )}
          <div className="min-w-0">
            <p className="text-sm font-semibold text-body-text truncate">{user.name}</p>
            <p className={cn('text-xs font-medium capitalize', accent.text)}>{user.role}</p>
          </div>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto py-3 px-2" role="navigation" aria-label="Main navigation">
        {items.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium',
                'transition-colors duration-150 group relative',
                'border-l-[3px]',
                isActive
                  ? `${accent.text} ${accent.bg} ${accent.border}`
                  : 'text-meta-text hover:text-body-text hover:bg-surface border-transparent'
              )}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className={cn('w-4 h-4 shrink-0', isActive ? accent.text : 'text-meta-text group-hover:text-body-text')} aria-hidden="true">
                {item.icon}
              </span>
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge !== undefined && (
                <span className={cn(
                  'text-xs font-semibold px-1.5 py-0.5 rounded-full min-w-[18px] text-center',
                  item.badgeVariant === 'error'   ? 'bg-error-bg text-error' :
                  item.badgeVariant === 'warning' ? 'bg-warning-bg text-warning' :
                  `${accent.bg} ${accent.text}`
                )}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      {onLogout && (
        <div className="px-2 py-3 border-t border-gray-100 shrink-0">
          <button
            onClick={onLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm font-medium text-meta-text hover:text-error hover:bg-error-bg transition-colors duration-150 border-l-[3px] border-transparent"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
            </svg>
            Log out
          </button>
        </div>
      )}
    </aside>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:flex w-sidebar shrink-0 h-screen sticky top-0 flex-col">
        <SidebarContent />
      </div>

      {/* Mobile: hamburger button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 w-10 h-10 bg-white rounded-lg shadow-card-md border border-gray-100 flex items-center justify-center"
        aria-label="Open navigation"
      >
        <svg className="w-5 h-5 text-body-text" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M3 12h18M3 6h18M3 18h18"/>
        </svg>
      </button>

      {/* Mobile: drawer overlay */}
      {mobileOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 z-40 bg-black/40 animate-fade-in"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="lg:hidden fixed left-0 top-0 bottom-0 z-50 w-sidebar animate-slide-up">
            <SidebarContent />
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-md text-meta-text hover:bg-surface"
              aria-label="Close navigation"
            >
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M2 2l12 12M14 2L2 14"/>
              </svg>
            </button>
          </div>
        </>
      )}
    </>
  );
}

─────────────────────────────────────────
CREATE components/layout/TopNav.tsx
─────────────────────────────────────────

'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────────────────────────

interface Notification {
  id: string;
  message: string;
  time: string;
  read: boolean;
  href?: string;
}

interface DropdownItem {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  variant?: 'default' | 'danger';
}

export interface TopNavProps {
  /** Page title shown in the top bar */
  pageTitle?: string;
  notifications?: Notification[];
  onMarkAllRead?: () => void;
  user: {
    name: string;
    role: 'student' | 'instructor' | 'admin';
    avatar?: string | null;
  };
  dropdownItems?: DropdownItem[];
}

function getInitials(name: string): string {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function TopNav({ pageTitle, notifications = [], onMarkAllRead, user, dropdownItems = [] }: TopNavProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (avatarRef.current && !avatarRef.current.contains(e.target as Node)) setAvatarOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center px-6 gap-4 sticky top-0 z-30">
      {/* Page title */}
      {pageTitle && (
        <h1 className="text-xl font-semibold text-body-text flex-1 truncate lg:block hidden">
          {pageTitle}
        </h1>
      )}
      <div className="flex-1 lg:hidden" />

      {/* Right side controls */}
      <div className="flex items-center gap-2">
        {/* Notification bell */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => { setNotifOpen((o) => !o); setAvatarOpen(false); }}
            className={cn(
              'relative w-9 h-9 flex items-center justify-center rounded-md',
              'text-meta-text hover:text-body-text hover:bg-surface',
              'transition-colors duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
            )}
            aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
            </svg>
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-error text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {/* Notifications dropdown */}
          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-dropdown border border-gray-100 animate-slide-up z-dropdown overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <span className="text-sm font-semibold text-body-text">Notifications</span>
                {unreadCount > 0 && (
                  <button onClick={onMarkAllRead} className="text-xs text-primary hover:underline">
                    Mark all as read
                  </button>
                )}
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-sm text-meta-text">No notifications</p>
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={cn(
                        'px-4 py-3 border-b border-gray-50 last:border-0',
                        !n.read && 'bg-primary-bg/30'
                      )}
                    >
                      <div className="flex items-start gap-2">
                        {!n.read && (
                          <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                        )}
                        <div className={cn(!n.read && 'pl-0', n.read && 'pl-[14px]')}>
                          <p className="text-sm text-body-text">{n.message}</p>
                          <p className="text-xs text-meta-text mt-0.5">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Avatar + dropdown */}
        <div ref={avatarRef} className="relative">
          <button
            onClick={() => { setAvatarOpen((o) => !o); setNotifOpen(false); }}
            className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-haspopup="menu"
            aria-expanded={avatarOpen}
          >
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-primary-bg text-primary text-xs font-semibold flex items-center justify-center">
                {getInitials(user.name)}
              </div>
            )}
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-body-text leading-tight">{user.name}</p>
              <p className="text-xs text-meta-text capitalize leading-tight">{user.role}</p>
            </div>
            <svg className="w-4 h-4 text-meta-text hidden md:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>

          {/* Avatar dropdown */}
          {avatarOpen && dropdownItems.length > 0 && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-dropdown border border-gray-100 animate-slide-up z-dropdown overflow-hidden" role="menu">
              {dropdownItems.map((item, i) => (
                item.href ? (
                  <Link
                    key={i}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setAvatarOpen(false)}
                    className={cn(
                      'flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors',
                      item.variant === 'danger'
                        ? 'text-error hover:bg-error-bg'
                        : 'text-body-text hover:bg-surface'
                    )}
                  >
                    {item.icon && <span className="w-4 h-4 shrink-0">{item.icon}</span>}
                    {item.label}
                  </Link>
                ) : (
                  <button
                    key={i}
                    role="menuitem"
                    onClick={() => { item.onClick?.(); setAvatarOpen(false); }}
                    className={cn(
                      'flex items-center gap-2.5 px-4 py-2.5 text-sm w-full text-left transition-colors',
                      item.variant === 'danger'
                        ? 'text-error hover:bg-error-bg'
                        : 'text-body-text hover:bg-surface'
                    )}
                  >
                    {item.icon && <span className="w-4 h-4 shrink-0">{item.icon}</span>}
                    {item.label}
                  </button>
                )
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

─────────────────────────────────────────
QUALITY STANDARDS
─────────────────────────────────────────

1. Sidebar active state: left 3px border + tinted bg — accent changes per portal via prop
2. Sidebar works on mobile via a drawer with backdrop overlay
3. Sidebar nav items use usePathname() for exact active detection — no hardcoded 'active' prop
4. TopNav notification bell shows unread count badge — disappears when count is 0
5. TopNav dropdowns close on outside click using useRef + mousedown listener
6. TopNav avatar dropdown uses role="menu" and role="menuitem" for accessibility
7. No portal-specific colors hardcoded — all driven by user.role prop
8. npm run type-check passes with zero errors

─────────────────────────────────────────
DELIVERABLE
─────────────────────────────────────────

2 new files:
  components/layout/Sidebar.tsx
  components/layout/TopNav.tsx

Manual test:
  Resize window below lg breakpoint — mobile hamburger appears
  Click hamburger — sidebar drawer slides in
  Click outside or press X — drawer closes
  Notification bell with count > 0 shows red badge
  Click outside notification dropdown — it closes
```

---

# PHASE 6 — Skeleton Component + /dev/components Showcase Page

> 🤖 **USE: Gemini 2.5 Pro (Low Thinking)**

---

PROMPT:

```
[PASTE PROJECT CONTEXT BLOCK ABOVE FIRST]

PHASES 1–5 COMPLETE: All tokens, Button, Input, Card, Badge, Modal, Sidebar, TopNav exist.

TASK: Build the Skeleton component (animated loading placeholders) and the /dev/components showcase page that renders all components in all states.

─────────────────────────────────────────
CREATE components/ui/Skeleton.tsx
─────────────────────────────────────────

import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

// ─── Base Skeleton ─────────────────────────────────────────────────────────────

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Width as Tailwind class e.g. "w-32", "w-full" */
  width?: string;
  /** Height as Tailwind class e.g. "h-4", "h-12" */
  height?: string;
  /** Makes the skeleton a circle (avatar style) */
  circle?: boolean;
  /** Disables the pulse animation */
  animated?: boolean;
}

export function Skeleton({
  width = 'w-full',
  height = 'h-4',
  circle = false,
  animated = true,
  className,
  ...props
}: SkeletonProps) {
  return (
    <div
      className={cn(
        'bg-gray-100',
        animated && 'animate-pulse-slow',
        circle ? 'rounded-full' : 'rounded',
        width,
        height,
        className
      )}
      aria-hidden="true"
      {...props}
    />
  );
}

// ─── Skeleton: Course Card ─────────────────────────────────────────────────────

export function CourseCardSkeleton() {
  return (
    <div className="bg-white rounded-lg border border-gray-100 shadow-card overflow-hidden" aria-busy="true" aria-label="Loading course">
      {/* Cover image */}
      <Skeleton height="h-40" className="rounded-none" />
      <div className="p-4 space-y-3">
        {/* Category badge */}
        <Skeleton width="w-20" height="h-5" />
        {/* Title — 2 lines */}
        <div className="space-y-2">
          <Skeleton height="h-4" />
          <Skeleton width="w-4/5" height="h-4" />
        </div>
        {/* Instructor */}
        <div className="flex items-center gap-2">
          <Skeleton circle width="w-6" height="h-6" />
          <Skeleton width="w-28" height="h-3" />
        </div>
        {/* Rating + stats */}
        <div className="flex items-center gap-2">
          <Skeleton width="w-24" height="h-3" />
          <Skeleton width="w-16" height="h-3" />
        </div>
        {/* Price */}
        <Skeleton width="w-20" height="h-5" />
        {/* Button */}
        <Skeleton height="h-10" className="rounded-md" />
      </div>
    </div>
  );
}

// ─── Skeleton: Lesson Row ──────────────────────────────────────────────────────

export function LessonRowSkeleton() {
  return (
    <div className="flex items-center gap-3 py-3 px-4" aria-busy="true" aria-label="Loading lesson">
      {/* Checkbox/icon */}
      <Skeleton circle width="w-5" height="h-5" />
      {/* Title */}
      <Skeleton className="flex-1" height="h-4" />
      {/* Duration */}
      <Skeleton width="w-12" height="h-3" />
    </div>
  );
}

// ─── Skeleton: Avatar ──────────────────────────────────────────────────────────

export function AvatarSkeleton({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' | 'xl' }) {
  const sizeMap = { sm: 'w-8 h-8', md: 'w-10 h-10', lg: 'w-12 h-12', xl: 'w-16 h-16' };
  return <Skeleton circle width={sizeMap[size].split(' ')[0]} height={sizeMap[size].split(' ')[1]} />;
}

// ─── Skeleton: Stats Card ──────────────────────────────────────────────────────

export function StatsCardSkeleton() {
  return (
    <div className="bg-white rounded-lg border border-gray-100 shadow-card p-5 space-y-3">
      <div className="flex items-center justify-between">
        <Skeleton width="w-24" height="h-4" />
        <Skeleton circle width="w-8" height="h-8" />
      </div>
      <Skeleton width="w-20" height="h-7" />
      <Skeleton width="w-32" height="h-3" />
    </div>
  );
}

// ─── Skeleton: Table Row ───────────────────────────────────────────────────────

export function TableRowSkeleton({ cols = 4 }: { cols?: number }) {
  return (
    <div className="flex items-center gap-4 py-4 px-5 border-b border-gray-50">
      <div className="flex items-center gap-3 flex-1">
        <Skeleton circle width="w-8" height="h-8" />
        <Skeleton width="w-32" height="h-4" />
      </div>
      {Array.from({ length: cols - 1 }).map((_, i) => (
        <Skeleton key={i} width="w-20" height="h-4" />
      ))}
    </div>
  );
}

export default Skeleton;

─────────────────────────────────────────
CREATE app/dev/components/page.tsx
─────────────────────────────────────────

'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Card, CardHeader, CardDivider, CardFooter } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Modal, ModalBody, ModalFooter as MFooter, ConfirmModal } from '@/components/ui/Modal';
import Skeleton, {
  CourseCardSkeleton, LessonRowSkeleton, AvatarSkeleton, StatsCardSkeleton, TableRowSkeleton
} from '@/components/ui/Skeleton';

// NOTE: This page is for development preview only — do NOT link it in the main navigation.
// Access it at: http://localhost:3000/dev/components

export default function ComponentShowcase() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <div className="min-h-screen bg-surface p-8">
      <div className="max-w-[1200px] mx-auto space-y-16">

        <header>
          <h1 className="text-4xl font-bold text-body-text">SkillNest Component Library</h1>
          <p className="text-meta-text mt-2">All components in all states and variants — for development reference only.</p>
        </header>

        {/* ─── BUTTONS ─────────────────────────────────────────────────── */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-body-text">Buttons</h2>
          <p className="text-sm text-meta-text">6 variants × 3 sizes</p>

          {/* Variants at md size */}
          <div className="flex flex-wrap gap-3 p-6 bg-white rounded-lg border border-gray-100">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="instructor">Instructor</Button>
            <Button variant="admin">Admin</Button>
            <Button variant="primary" disabled>Disabled</Button>
            <Button variant="primary" isLoading>Loading</Button>
          </div>

          {/* Sizes */}
          <div className="flex flex-wrap items-center gap-3 p-6 bg-white rounded-lg border border-gray-100">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button size="md" fullWidth>Full Width</Button>
          </div>
        </section>

        {/* ─── INPUTS ──────────────────────────────────────────────────── */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-body-text">Inputs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-white rounded-lg border border-gray-100">
            <Input label="Default" placeholder="Placeholder text" helperText="This is helper text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
            <Input label="Required field" placeholder="Required" required />
            <Input label="Error state" placeholder="Something went wrong" error="This field is required" value="" onChange={() => {}} />
            <Input label="Disabled" placeholder="Disabled input" disabled value="Disabled value" onChange={() => {}} />
            <Input
              label="Password with toggle"
              type={passwordVisible ? 'text' : 'password'}
              placeholder="Enter password"
              suffixAction={{
                icon: <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
                label: passwordVisible ? 'Hide password' : 'Show password',
                onClick: () => setPasswordVisible((v) => !v),
              }}
            />
          </div>
        </section>

        {/* ─── BADGES ──────────────────────────────────────────────────── */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-body-text">Badges</h2>
          <div className="flex flex-wrap gap-3 p-6 bg-white rounded-lg border border-gray-100">
            <Badge variant="completed">Completed</Badge>
            <Badge variant="in-progress" dot>In Progress</Badge>
            <Badge variant="not-started" dot>Not Started</Badge>
            <Badge variant="published">Published</Badge>
            <Badge variant="draft">Draft</Badge>
            <Badge variant="failed">Failed</Badge>
            <Badge variant="instructor">Instructor</Badge>
            <Badge variant="admin">Admin</Badge>
          </div>
          <div className="flex flex-wrap gap-3 p-6 bg-white rounded-lg border border-gray-100">
            <Badge variant="completed" size="md">Completed (md)</Badge>
            <Badge variant="in-progress" size="md" dot>In Progress (md)</Badge>
            <Badge variant="published" size="md">Published (md)</Badge>
          </div>
        </section>

        {/* ─── CARDS ───────────────────────────────────────────────────── */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-body-text">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader title="Basic card" subtitle="Without header component" />
              <CardDivider />
              <p className="text-sm text-meta-text">Card body content goes here.</p>
            </Card>
            <Card hoverable>
              <CardHeader title="Hoverable card" action={<Button size="sm">Action</Button>} />
              <p className="text-sm text-meta-text mt-3">Hover this card to see the lift effect.</p>
            </Card>
            <Card>
              <p className="text-sm text-meta-text">No header card — just content and footer.</p>
              <CardFooter bordered>
                <Button size="sm" variant="secondary">Cancel</Button>
                <Button size="sm">Confirm</Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* ─── MODALS ──────────────────────────────────────────────────── */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-body-text">Modals</h2>
          <div className="flex gap-4 p-6 bg-white rounded-lg border border-gray-100">
            <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
            <Button variant="danger" onClick={() => setConfirmOpen(true)}>Open Confirm Dialog</Button>
          </div>
          <Modal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Example Modal"
            description="This modal has a title, description, body content, and footer actions."
          >
            <ModalBody>
              <p className="text-sm text-meta-text">Modal body content. Try pressing Tab — focus should stay inside this modal. Press Escape to close.</p>
              <Input label="Input inside modal" placeholder="Focus trap test" className="mt-4" />
            </ModalBody>
            <MFooter>
              <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button onClick={() => setModalOpen(false)}>Save changes</Button>
            </MFooter>
          </Modal>
          <ConfirmModal
            isOpen={confirmOpen}
            onClose={() => setConfirmOpen(false)}
            onConfirm={() => { alert('Confirmed!'); setConfirmOpen(false); }}
            title="Delete this item?"
            description="This action cannot be undone. The item will be permanently deleted."
            confirmLabel="Delete"
            cancelLabel="Keep it"
            variant="danger"
          />
        </section>

        {/* ─── SKELETONS ───────────────────────────────────────────────── */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-body-text">Skeleton Loaders</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <CourseCardSkeleton />
            <CourseCardSkeleton />
            <StatsCardSkeleton />
            <StatsCardSkeleton />
          </div>
          <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
            {[1,2,3,4].map((i) => <LessonRowSkeleton key={i} />)}
          </div>
          <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
            {[1,2,3].map((i) => <TableRowSkeleton key={i} cols={4} />)}
          </div>
          <div className="flex items-center gap-4 p-6 bg-white rounded-lg border border-gray-100">
            <AvatarSkeleton size="sm" />
            <AvatarSkeleton size="md" />
            <AvatarSkeleton size="lg" />
            <AvatarSkeleton size="xl" />
          </div>
        </section>

      </div>
    </div>
  );
}

─────────────────────────────────────────
QUALITY STANDARDS
─────────────────────────────────────────

1. Skeleton uses animate-pulse-slow — the 1.5s cycle defined in tailwind.config.ts Phase 1
2. All skeleton shapes have aria-hidden="true" and parent has aria-busy="true"
3. CourseCardSkeleton exactly mirrors the dimensions of the real CourseCard (not yet built)
4. Showcase page accessible at /dev/components — not linked from main nav
5. All components rendered with multiple variants/states on the showcase page
6. Modal focus trap confirmed on the showcase page by tabbing around
7. npm run type-check passes with zero errors
8. npm run lint passes with zero ESLint errors

─────────────────────────────────────────
DELIVERABLE
─────────────────────────────────────────

2 new files:
  components/ui/Skeleton.tsx (+ exports CourseCardSkeleton, LessonRowSkeleton, AvatarSkeleton, StatsCardSkeleton, TableRowSkeleton)
  app/dev/components/page.tsx

Visit http://localhost:3000/dev/components — all components render without errors.
npm run type-check and npm run lint both pass.
```

---
---

# TARGETED STITCH MCP PROMPT
# Components NOT covered in Day 3 Stitch prompt
# (Only use this if the Day 3 designs didn't include these)

> 🤖 **USE: Gemini 2.5 Pro (High Thinking) — in a Stitch MCP session**
> **Only run this if your Day 3 Stitch designs did not include the Sidebar, TopNav, Modals, and Skeleton states**

---

STITCH PROMPT — COPY EVERYTHING BELOW:

```
You are continuing the SkillNest premium UI design system. The main screens (auth, student portal, instructor portal, admin portal, homepage, course detail) were designed previously.

Today, design the COMPONENT DETAILS that are missing from the main screens — specifically the interactive states, sub-components, and micro-patterns that power the full system.

Use the same design tokens as established:
  Primary Purple: #7C3AED | Primary Dark: #6D28D9 | Primary Light: #EDE9FE
  Success: #10B981 | Warning: #F59E0B | Error: #EF4444
  Instructor: #F97316 | Admin: #475569
  Surface: #F8FAFC | Body Text: #1E293B | Meta Text: #64748B
  Font: Inter | Border Radius: 8px buttons, 12px cards, 16px modals

━━━━━━━━━━━━━━━━━━━━━━━━
COMPONENT 1 — SIDEBAR (all 3 portals side by side)
━━━━━━━━━━━━━━━━━━━━━━━━

Design 3 sidebar variants side by side on one artboard (1440px):

SIDEBAR A — Student Portal (purple accent):
  Width: 256px, white bg, right border 1px #F1F5F9
  Top: SkillNest logo (purple square "SN" + wordmark)
  User section: avatar (initials purple bg) + name + "Student" in purple
  Nav items (show active + inactive states):
    Dashboard (active — #EDE9FE bg, #7C3AED text + icon, 3px left border purple)
    My Learning (inactive — #64748B text)
    Live Sessions (inactive + "LIVE" red badge — 2px wide, 16px height)
    Course Chat (inactive + unread count badge "3")
    Certificates (inactive)
    Profile (inactive)
  Bottom: Log out (inactive, red hover state shown as variant)

SIDEBAR B — Instructor Portal (orange accent):
  Same structure but:
  - Active item: #FFF7ED bg, #F97316 text + icon, 3px left border #F97316
  - User section: "Instructor" badge in orange
  - Nav items: Dashboard, My Courses, Create Course (+icon), Live Sessions, Students, Earnings, Analytics, Profile
  - Show "Create Course" item with a + icon and slightly bolder label

SIDEBAR C — Admin Portal (slate accent):
  Same structure but:
  - Active item: #F1F5F9 bg, #475569 text + icon, 3px left border #475569
  - User section: "Admin" badge in slate
  - Nav items: Dashboard, Instructor Approvals (badge "5" — pending count, amber), User Management, Course Management, Revenue, Categories & Tags, Announcements, Settings

MOBILE STATE (390px wide artboard — show just the Student sidebar):
  Collapsed: only the hamburger button (36×36px, top-left, white bg, shadow)
  Open: drawer slides in from left, dark backdrop behind (40% opacity)
  Show the drawer and backdrop on the mobile artboard

━━━━━━━━━━━━━━━━━━━━━━━━
COMPONENT 2 — TOP NAVIGATION BAR (all states)
━━━━━━━━━━━━━━━━━━━━━━━━

Design the TopNav bar on a 1200px artboard showing all states:

STATE A — Default (no notifications):
  Height: 64px, white, bottom border 1px #F1F5F9
  Left: "Dashboard" page title (20px, 600 weight)
  Right: notification bell icon (no badge) + avatar (initials) + name + chevron

STATE B — With unread notifications:
  Same but: notification bell has a red badge with "3" count
  Show the badge as a 16px circle, red (#EF4444), white "3" text, positioned top-right of bell

STATE C — Notification dropdown open:
  Show the dropdown panel (320px wide, white, shadow, rounded-xl):
    Header row: "Notifications" (bold) + "Mark all as read" (purple text link)
    3 notification items:
      Unread: light purple tint (#EDE9FE/30%), small purple dot, message + timestamp
      Unread: same style
      Read: white bg, no dot, message + timestamp (grayed)
    Empty state variant: illustration + "No notifications"

STATE D — Avatar dropdown open:
  Show the dropdown (192px wide, white, shadow, rounded-xl):
    "My Profile" (with person icon)
    "Settings" (with gear icon)
    Divider line
    "Log out" (with logout icon, red text #EF4444)

━━━━━━━━━━━━━━━━━━━━━━━━
COMPONENT 3 — MODAL (all variants)
━━━━━━━━━━━━━━━━━━━━━━━━

Design 3 modal variants on separate artboards:

MODAL A — Standard Modal (448px wide):
  Backdrop: full-screen dark overlay (#000, 40% opacity) + blur
  Panel: white, rounded-2xl (16px), shadow 0 20px 60px rgba(0,0,0,0.14)
  Header: title (20px, 600) + subtitle (14px, gray) + X close button (32×32px, rounded-md)
  Body: content area with an Input inside (to show focus trap context)
  Footer: right-aligned — "Cancel" (secondary) + "Save changes" (primary)
  Show the focus ring on the primary button to indicate keyboard focus inside modal

MODAL B — Confirm/Delete Dialog (360px wide):
  Same backdrop
  Panel: smaller, 360px
  Header: "Delete this item?" + "This action cannot be undone." subtitle
  NO body content area — just header + footer
  Footer: "Keep it" (secondary) + "Delete" (danger/red button)

MODAL C — Large Modal (640px wide):
  For forms with more content
  Header + body with multiple Input fields + a Textarea
  Footer with 2 buttons
  Show the scrollbar on the body section (indicating it's scrollable)

━━━━━━━━━━━━━━━━━━━━━━━━
COMPONENT 4 — SKELETON LOADERS (loading states)
━━━━━━━━━━━━━━━━━━━━━━━━

Design skeleton loader states on a white artboard showing the loading UI:

SKELETON A — Course Grid Loading (4 cards in a row):
  Each card: same size as real course card (280px wide)
  Cover area: gray rectangle (#E5E7EB), animated shimmer gradient
  Below: skeleton lines for title (2 lines), instructor (1 line), rating (1 line), price (1 line), button (full width)
  Shimmer direction: left-to-right sweep, lighter stripe moving through

SKELETON B — Lesson List Loading (8 rows):
  Each row: 48px height
  Left: circle (20px) + line (60% width) + short line right-aligned (40px)
  Alternating rows have slightly different widths for realism

SKELETON C — Dashboard Stats Cards (4 cards):
  Each: 240px wide, white bg, rounded-lg, shadow
  Inside: small rectangle (80px) + large rectangle (number placeholder, 40px height) + line (label)

SKELETON D — Table Loading (5 rows):
  Each row: 64px height, bottom border
  Columns: circle+text | text | text | badge-shape | button-shape

Shimmer style: use a gradient sweep (transparent → white → transparent) overlaid on the gray base, animated left-to-right at 1.5s.

━━━━━━━━━━━━━━━━━━━━━━━━
COMPONENT 5 — COMPLETE BUTTON + BADGE SPEC SHEET
━━━━━━━━━━━━━━━━━━━━━━━━

One artboard showing every button and badge variant with labels:

BUTTONS (each row = one variant, columns = size sm / md / lg):
  Row 1: Primary — default, hover (bg #6D28D9), pressed (scale 98%), loading (spinner), disabled
  Row 2: Secondary — default, hover (bg #F8FAFC), pressed, loading, disabled
  Row 3: Danger — default, hover, pressed, disabled
  Row 4: Ghost — default, hover (bg #EDE9FE), pressed, disabled
  Row 5: Instructor (orange) — default, hover, pressed, disabled
  Row 6: Admin (slate) — default, hover, pressed, disabled

BADGES (all 8 variants, 2 sizes each, with and without dot):
  Completed | In Progress | Not Started | Published | Draft | Failed | Instructor | Admin

━━━━━━━━━━━━━━━━━━━━━━━━
COMPONENT 6 — TOAST NOTIFICATIONS (4 types)
━━━━━━━━━━━━━━━━━━━━━━━━

Design 4 toast variants, positioned top-right of a 1440px artboard:

  SUCCESS: #ECFDF5 bg, #10B981 left border (4px), #10B981 icon (checkmark), dark title + light message, X close
  ERROR:   #FFF1F2 bg, #EF4444 left border, error circle icon, title + message, X close
  WARNING: #FFFBEB bg, #F59E0B left border, warning triangle icon, title + message, X close
  INFO:    #EDE9FE bg, #7C3AED left border, info circle icon, title + message, X close

  Each toast: 360px wide, white bg with colored left accent, rounded-lg, shadow-dropdown
  Show them stacked with 8px gap

━━━━━━━━━━━━━━━━━━━━━━━━
DESIGN QUALITY REMINDERS
━━━━━━━━━━━━━━━━━━━━━━━━

- Use exact hex values from the token list — never approximate
- All interactive states must be shown (default, hover, active, disabled, loading)
- Show focus rings on at least one focused element per screen (for keyboard accessibility context)
- Sidebar active state: 3px left border + tinted background — this is non-negotiable
- Badge: always has a colored background + matching text + matching border — never just a text color change
- Modal backdrop: the blurred dark overlay is essential — never transparent
- Skeleton: the shimmer sweep should be visible in the static design (show the gradient at mid-sweep)
```

---

## 📎 DAY 4 — ALL FILES CREATED/MODIFIED

```
skillnest-frontend/
├── app/
│   ├── dev/
│   │   └── components/
│   │       └── page.tsx              ← NEW (Phase 6)
│   ├── globals.css                   ← UPDATED (Phase 1)
│   └── layout.tsx                    ← CONFIRMED (Phase 1)
├── components/
│   ├── layout/                       ← NEW DIRECTORY (Phase 5)
│   │   ├── Sidebar.tsx               ← NEW
│   │   └── TopNav.tsx                ← NEW
│   └── ui/
│       ├── Button.tsx                ← REPLACED with full version (Phase 2)
│       ├── Input.tsx                 ← REPLACED with full version (Phase 2)
│       ├── Textarea.tsx              ← unchanged from Day 3
│       ├── Card.tsx                  ← NEW (Phase 3)
│       ├── Badge.tsx                 ← NEW (Phase 3)
│       ├── Modal.tsx                 ← NEW (Phase 4)
│       └── Skeleton.tsx              ← NEW (Phase 6)
└── tailwind.config.ts                ← UPDATED (Phase 1)
```

---

## ⚠️ DAY 4 HARD RULES

1. **Colour tokens match spec exactly.** Never approximate — copy the hex values verbatim.
2. **All props fully TypeScript typed.** No `any`. Interfaces exported from each component file.
3. **Modal focus trap is non-negotiable.** Tab must never escape the open modal.
4. **Badge variants match course/lesson status values.** Names must be: completed, in-progress, not-started, published, draft, failed.
5. **Components work across all 3 portals unchanged.** Portal-specific colors come via props, not hardcoding.
6. **Skeleton shapes mirror real component dimensions.** CourseCardSkeleton must be the same width/height as the real CourseCard.
7. **npm run type-check zero errors.** Merge nothing that breaks TypeScript.
8. **npm run lint zero errors.** No unused imports, no any types, no console.log left in components.
