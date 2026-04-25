import { forwardRef, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  helperText?: string;
  prefixIcon?: React.ReactNode;
  minRows?: number;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, prefixIcon, className, minRows = 3, ...props }, ref) => {
    return (
      <div className="relative group space-y-1.5 w-full">
        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-2 ml-1">
          {label}
          {props.required && <span className="text-error ml-0.5">*</span>}
        </label>
        <div className="relative">
          {prefixIcon && (
            <div className="absolute left-0 top-6 -translate-y-1/2 text-outline-variant group-focus-within:text-primary transition-colors px-3">
              {prefixIcon}
            </div>
          )}
          <textarea
            ref={ref}
            rows={minRows}
            className={cn(
              'custom-input w-full py-4 pr-4 text-on-surface placeholder:text-outline-variant border-x-0 border-t-0 rounded-t-lg focus:ring-0 resize-y min-h-[100px]',
              prefixIcon ? 'pl-10' : 'pl-4',
              error ? 'border-b-error' : '',
              className
            )}
            {...props}
          />
        </div>
        {error && <p className="text-xs text-error mt-1 ml-1">{error}</p>}
        {helperText && !error && <p className="text-xs text-on-surface-variant mt-1 ml-1">{helperText}</p>}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';
export default Textarea;
