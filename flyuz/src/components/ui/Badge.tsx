import { forwardRef, type HTMLAttributes } from 'react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'outline' | 'neutral';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'neutral', size = 'md', dot = false, className = '', children, ...props }, ref) => {
    const variantClasses = {
      primary: 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300',
      success: 'bg-success-light text-success dark:bg-green-900/30 dark:text-green-400',
      warning: 'bg-warning-light text-warning dark:bg-yellow-900/30 dark:text-yellow-400',
      error: 'bg-error-light text-error dark:bg-red-900/30 dark:text-red-400',
      outline: 'border border-border bg-transparent dark:border-border-dark text-text-secondary dark:text-navy-400',
      neutral: 'bg-navy-100 text-navy-700 dark:bg-navy-700 dark:text-navy-300',
    };

    const sizeClasses = {
      sm: 'px-2 py-0.5 text-caption gap-1',
      md: 'px-2.5 py-1 text-caption gap-1.5',
      lg: 'px-3 py-1.5 text-body-sm gap-2',
    };

    return (
      <span
        ref={ref}
        className={`
          inline-flex items-center font-medium rounded-full
          ${variantClasses[variant]}
          ${sizeClasses[size]}
          ${className}
        `}
        {...props}
      >
        {dot && (
          <span
            className="w-1.5 h-1.5 rounded-full bg-current opacity-70"
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';