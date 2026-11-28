import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface PageContainerProps {
  children: ReactNode;
  className?: string;
  showHeader?: boolean;
  showFooter?: boolean;
}

export function PageContainer({
  children,
  className = '',
  showHeader = true,
  showFooter = true,
}: PageContainerProps) {
  return (
    <div className={`min-h-screen flex flex-col ${className}`}>
      {showHeader && <Header />}
      <main className="flex-1 pt-16 lg:pt-14">
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  );
}

interface AuthPageContainerProps {
  children: ReactNode;
  className?: string;
}

export function AuthPageContainer({ children, className = '' }: AuthPageContainerProps) {
  return (
    <div className={`min-h-screen flex ${className}`}>
      <div className="w-full max-w-md mx-auto px-4 py-12 lg:py-20">
        {children}
      </div>
    </div>
  );
}

interface BookingPageContainerProps {
  children: ReactNode;
  className?: string;
  showStepper?: boolean;
  currentStep?: number;
}

export function BookingPageContainer({
  children,
  className = '',
  showStepper = true,
  currentStep = 0,
}: BookingPageContainerProps) {
  const steps = [
    { id: 'flight', label: 'Reys', icon: '✈' },
    { id: 'seats', label: 'O\'rindiq', icon: '💺' },
    { id: 'passengers', label: 'Yo\'lovchilar', icon: '👥' },
    { id: 'addons', label: 'Xizmatlar', icon: '🎒' },
    { id: 'checkout', label: 'To\'lov', icon: '💳' },
  ];

  return (
    <PageContainer className={className}>
      {showStepper && (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-4">
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-0.5 bg-navy-200 dark:bg-navy-700" aria-hidden="true" />
            <div className="flex items-center justify-between relative z-10">
              {steps.map((step, index) => (
                <div key={step.id} className="flex flex-col items-center">
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center text-body-sm font-medium transition-all duration-fast
                    ${index < currentStep
                      ? 'bg-primary-600 text-white'
                      : index === currentStep
                      ? 'bg-primary-600 text-white ring-4 ring-primary-200 dark:ring-primary-900'
                      : 'bg-navy-100 text-navy-400 dark:bg-navy-800 dark:text-navy-500'
                    }
                  `}>
                    {index < currentStep ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      step.icon
                    )}
                  </div>
                  <span className={`
                    mt-2 text-caption font-medium text-center max-w-[70px]
                    ${index <= currentStep ? 'text-text-primary dark:text-white' : 'text-text-muted dark:text-navy-500'}
                  `}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {children}
      </div>
    </PageContainer>
  );
}