import { forwardRef, type HTMLAttributes } from 'react';
import { Card } from './Card';

interface LoaderProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'spinner' | 'dots' | 'pulse' | 'bars';
  color?: 'primary' | 'white' | 'secondary';
  text?: string;
  fullScreen?: boolean;
  overlay?: boolean;
}

export const Loader = forwardRef<HTMLDivElement, LoaderProps>(
  (
    {
      size = 'md',
      variant = 'spinner',
      color = 'primary',
      text,
      fullScreen = false,
      overlay = false,
      className = '',
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: 'w-4 h-4',
      md: 'w-8 h-8',
      lg: 'w-12 h-12',
      xl: 'w-16 h-16',
    };

    const colorClasses = {
      primary: 'text-primary-600',
      white: 'text-white',
      secondary: 'text-secondary-500',
    };

    const spinner = (
      <svg
        className={`${sizeClasses[size]} ${colorClasses[color]} animate-spin`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    );

    const dots = (
      <div className="flex gap-1" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={`${colorClasses[color]} rounded-full animate-bounce`}
            style={{
              width: size === 'sm' ? 6 : size === 'md' ? 8 : size === 'lg' ? 12 : 16,
              height: size === 'sm' ? 6 : size === 'md' ? 8 : size === 'lg' ? 12 : 16,
              animationDelay: `${i * 150}ms`,
            }}
          />
        ))}
      </div>
    );

    const pulse = (
      <div
        className={`${colorClasses[color]} rounded-full animate-pulse`}
        style={{
          width: size === 'sm' ? 8 : size === 'md' ? 16 : size === 'lg' ? 24 : 32,
          height: size === 'sm' ? 8 : size === 'md' ? 16 : size === 'lg' ? 24 : 32,
        }}
        aria-hidden="true"
      />
    );

    const bars = (
      <div className="flex gap-1 items-end h-8" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`${colorClasses[color]} w-1 rounded-t animate-[bars_1.2s_infinite_ease-in-out]`}
            style={{ animationDelay: `${i * 100}ms`, height: `${20 + i * 10}%` }}
          />
        ))}
      </div>
    );

    const loaderContent = (
      <div
        ref={ref}
        className={`
          flex flex-col items-center justify-center gap-3
          ${fullScreen ? 'fixed inset-0 z-50' : ''}
          ${overlay ? 'absolute inset-0' : ''}
          ${className}
        `}
        {...props}
        role="status"
        aria-live="polite"
        aria-label="Yuklanmoqda"
      >
        {variant === 'spinner' && spinner}
        {variant === 'dots' && dots}
        {variant === 'pulse' && pulse}
        {variant === 'bars' && bars}
        {text && <p className="text-body-md text-text-secondary dark:text-navy-400 text-center">{text}</p>}
      </div>
    );

    if (fullScreen || overlay) {
      return (
        <div className="relative" style={{ minHeight: fullScreen ? '100vh' : '200px' }}>
          {overlay && (
            <div className="absolute inset-0 bg-white/80 dark:bg-navy-900/80 backdrop-blur-sm z-10 flex items-center justify-center" />
          )}
          {loaderContent}
        </div>
      );
    }

    return loaderContent;
  }
);

Loader.displayName = 'Loader';

export const PageLoader = ({ text = 'Sahifa yuklanmoqda...' }: { text?: string }) => (
  <Loader fullScreen text={text} size="lg" variant="spinner" />
);

export const InlineLoader = ({ text }: { text?: string }) => (
  <Loader variant="dots" size="sm" text={text} />
);

export const ButtonLoader = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) => (
  <Loader size={size} variant="spinner" color="white" />
);

export const Skeleton = ({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={`
      animate-pulse bg-navy-200 dark:bg-navy-700 rounded
      ${className}
    `}
    {...props}
    aria-hidden="true"
  />
);

export const SkeletonText = ({ lines = 3, className = '' }: { lines?: number; className?: string }) => (
  <div className={className}>
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton key={i} className={`h-4 ${i === lines - 1 ? 'w-3/4' : 'w-full'} mb-2`} />
    ))}
  </div>
);

export const SkeletonCard = ({ className = '' }: { className?: string }) => (
  <Card className={className}>
    <Skeleton className="aspect-video w-full mb-4 rounded-xl" />
    <SkeletonText lines={3} />
    <div className="flex gap-2 mt-4">
      <Skeleton className="h-10 w-24 rounded-xl" />
      <Skeleton className="h-10 w-24 rounded-xl" />
    </div>
  </Card>
);