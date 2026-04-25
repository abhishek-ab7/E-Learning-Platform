'use client';

import { useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';

// ─── Types ─────────────────────────────────────────────────────────────────────

interface ModalProps {
  /** Controls open/close state */
  isOpen: boolean;
  /** Called when the modal should close (backdrop click, close button, Escape key) */
  onClose: () => void;
  /** Title shown in the modal header */
  title: string;
  /** Content area */
  children: React.ReactNode;
  /** Optional footer with action buttons */
  actions?: React.ReactNode;
  /** Modal width class. Defaults to max-w-lg */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** If true, clicking the backdrop does NOT close the modal */
  preventBackdropClose?: boolean;
}

// ─── Size map ─────────────────────────────────────────────────────────────────

const SIZE_CLASSES: Record<NonNullable<ModalProps['size']>, string> = {
  sm:   'max-w-sm',
  md:   'max-w-lg',
  lg:   'max-w-2xl',
  xl:   'max-w-4xl',
  full: 'max-w-full mx-4',
};

// ─── Focus trap helper ────────────────────────────────────────────────────────

const FOCUSABLE_SELECTORS = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

// ─── Modal ────────────────────────────────────────────────────────────────────

/**
 * Accessible modal dialog with:
 * - Backdrop overlay (click to close)
 * - Close button in header
 * - Escape key to close
 * - Focus trap (keyboard navigation stays inside modal)
 * - Scroll lock on body while open
 * - Portal render to avoid z-index conflicts
 *
 * @example
 * <Modal isOpen={open} onClose={() => setOpen(false)} title="Confirm Action">
 *   <p>Are you sure?</p>
 * </Modal>
 */
export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  actions,
  size = 'md',
  preventBackdropClose = false,
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  // ── Escape key handler ──────────────────────────────────────────────────────
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      // Focus trap — cycle through focusable elements inside modal
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS)
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last  = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    },
    [isOpen, onClose]
  );

  // ── Lifecycle effects ───────────────────────────────────────────────────────
  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isOpen) {
      // Lock body scroll
      document.body.style.overflow = 'hidden';
      // Move focus into modal on open
      requestAnimationFrame(() => {
        const focusable = dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTORS);
        focusable?.focus();
      });
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // ── Render via portal to avoid z-index issues ───────────────────────────────
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={preventBackdropClose ? undefined : onClose}
        aria-hidden="true"
      />

      {/* Dialog panel */}
      <div
        ref={dialogRef}
        className={cn(
          'relative w-full bg-surface-container rounded-2xl shadow-2xl border border-outline-variant/30',
          'flex flex-col max-h-[90vh]',
          'animate-in zoom-in-95 duration-200',
          SIZE_CLASSES[size]
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant shrink-0">
          <h2
            id="modal-title"
            className="text-lg font-semibold text-on-surface font-headline tracking-tight"
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
            aria-label="Close modal"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Content — scrollable */}
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>

        {/* Footer actions */}
        {actions && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-outline-variant shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
