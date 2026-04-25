import { forwardRef, InputHTMLAttributes, useId } from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  prefixIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
  suffixAction?: {
    icon: React.ReactNode;
    label: string;
    onClick: () => void;
  };
  containerClassName?: string;
}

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
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              "block text-sm font-medium select-none",
              hasError ? "text-error" : "text-on-surface-variant focus-within:text-primary"
            )}
          >
            {label}
            {required && (
              <span className="text-error ml-0.5" aria-hidden="true">*</span>
            )}
          </label>
        )}

        <div className="relative flex items-center group">
          {prefixIcon && (
            <span
              className={cn(
                "absolute left-3 pointer-events-none transition-colors",
                hasError ? "text-error" : "text-outline-variant group-focus-within:text-primary"
              )}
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
              'w-full bg-surface-container text-on-surface border-0 border-b-2 rounded-t-lg px-4 py-3',
              'focus:ring-0 focus:outline-none transition-all placeholder:text-outline/50',
              !hasError && 'border-outline-variant focus:border-primary focus:shadow-[0_4px_20px_rgba(124,58,237,0.1)]',
              hasError && 'border-error text-error',
              disabled && 'opacity-60 cursor-not-allowed',
              prefixIcon && 'pl-10',
              (suffixIcon || suffixAction || hasError) && 'pr-10',
              className
            )}
            {...props}
          />

          {suffixAction ? (
            <button
              type="button"
              onClick={suffixAction.onClick}
              aria-label={suffixAction.label}
              className={cn(
                "absolute right-3 hover:text-on-surface transition-colors",
                hasError ? "text-error" : "text-outline-variant"
              )}
              tabIndex={-1}
            >
              {suffixAction.icon}
            </button>
          ) : suffixIcon ? (
            <span
              className={cn(
                "absolute right-3 pointer-events-none transition-colors",
                hasError ? "text-error" : "text-outline-variant"
              )}
              aria-hidden="true"
            >
              {suffixIcon}
            </span>
          ) : hasError ? (
            <span
              className="absolute right-3 pointer-events-none text-error flex items-center"
              aria-hidden="true"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
              </svg>
            </span>
          ) : null}
        </div>

        {hasError && (
          <p id={errorId} role="alert" className="text-xs text-error flex items-center gap-1">
            {error}
          </p>
        )}

        {helperText && !hasError && (
          <p id={helperId} className="text-xs text-outline-variant">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
