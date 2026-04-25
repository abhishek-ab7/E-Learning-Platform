import { cn } from '@/lib/utils';
import React from 'react';

// ─── Types ─────────────────────────────────────────────────────────────────────

interface CardHeaderProps {
  title: string;
  action?: React.ReactNode;
  subtitle?: string;
}

interface CardProps {
  children: React.ReactNode;
  className?: string;
  /** Optional structured header with title + optional action button */
  header?: CardHeaderProps;
  /** Removes the default padding for full-bleed content (e.g. images) */
  noPadding?: boolean;
  /** Adds a hover lift effect */
  hoverable?: boolean;
  /** Make the entire card clickable */
  onClick?: () => void;
}

// ─── Card Header ──────────────────────────────────────────────────────────────

function CardHeader({ title, subtitle, action }: CardHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4 border-b border-outline-variant">
      <div>
        <h3 className="text-base font-semibold text-on-surface font-headline tracking-tight">
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm text-on-surface-variant mt-0.5">{subtitle}</p>
        )}
      </div>
      {action && (
        <div className="shrink-0">{action}</div>
      )}
    </div>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────

/**
 * Surface card component — white/elevated surface with rounded corners,
 * subtle shadow, and optional header slot with title + action.
 *
 * @example
 * <Card header={{ title: "My Courses", action: <Button size="sm">Add</Button> }}>
 *   <p>Content here</p>
 * </Card>
 */
export default function Card({
  children,
  className,
  header,
  noPadding = false,
  hoverable = false,
  onClick,
}: CardProps) {
  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag
      className={cn(
        'bg-surface-container rounded-xl shadow-sm border border-outline-variant/40',
        'text-left w-full',
        hoverable && 'transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer',
        onClick && 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
        className
      )}
      onClick={onClick}
    >
      {header && <CardHeader {...header} />}
      <div className={cn(!noPadding && 'p-6')}>
        {children}
      </div>
    </Tag>
  );
}

// Named exports for composability
export { CardHeader };
