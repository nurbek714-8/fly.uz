import type { ReactNode } from 'react';
import { Button } from '../ui/Button';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  };
  className?: string;
}

export function EmptyState({ icon, title, description, action, className = '' }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center py-12 px-4 ${className}`}>
      {icon && (
        <div className="w-16 h-16 rounded-full bg-navy-100 dark:bg-navy-800 flex items-center justify-center text-navy-400 dark:text-navy-500 mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-heading-md font-semibold text-text-primary dark:text-white mb-2">
        {title}
      </h3>
      {description && (
        <p className="text-body-md text-text-secondary dark:text-navy-400 max-w-sm mb-6">
          {description}
        </p>
      )}
      {action && (
        <Button variant={action.variant || 'primary'} onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}

const SearchIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const TicketIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
  </svg>
);

const LoadingIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
  </svg>
);

export const EmptyFlights = ({ onSearchChange }: { onSearchChange: () => void }) => (
  <EmptyState
    icon={<SearchIcon />}
    title="Reys topilmadi"
    description="Sizning qidiruv me'yorlaringizga mos keluvchi reyslar yo'q. Qidiruv parametrlarini o'zgartiring yoki boshqa sana tanlang."
    action={{ label: "Qidiruvni o'zgartirish", onClick: onSearchChange, variant: 'primary' }}
  />
);

export const EmptyBookings = ({ onBookFlight }: { onBookFlight: () => void }) => (
  <EmptyState
    icon={<TicketIcon />}
    title="Hozircha buyurtmalaringiz yo'q"
    description="Siz hali hech qanday aviachipta sotib olmagansiz. Birinchi sayohatingizni bugun boshlang!"
    action={{ label: 'Chipta qidirish', onClick: onBookFlight, variant: 'primary' }}
  />
);

export const EmptySeatSelection = () => (
  <EmptyState
    icon={<LoadingIcon />}
    title="O'rindiqlar yuklanmoqda"
    description="Iltimos, samolyot o'rindiqlar xritasi yuklanishini kuting."
  />
);