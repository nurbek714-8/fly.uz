// import { ReactNode } from 'react';
import { Button } from '../ui/Button';
import { RefreshCw, AlertTriangle, WifiOff, Server } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message?: string;
  type?: 'default' | 'network' | 'server' | 'not-found' | 'unauthorized';
  onRetry?: () => void;
  onAction?: { label: string; onClick: () => void };
  className?: string;
}

export function ErrorState({
  title,
  message,
  type = 'default',
  onRetry,
  onAction,
  className = '',
}: ErrorStateProps) {
  const configs = {
    default: {
      icon: AlertTriangle,
      defaultTitle: 'Xatolik yuz berdi',
      defaultMessage: 'Nimadir noto\'g\'ri ketdi. Iltimos, qayta urinib ko\'ring.',
    },
    network: {
      icon: WifiOff,
      defaultTitle: 'Internet aloqasi yo\'q',
      defaultMessage: 'Internet ulanishini tekshiring va qayta urinib ko\'ring.',
    },
    server: {
      icon: Server,
      defaultTitle: 'Server xatosi',
      defaultMessage: 'Server hozircha javob bermayapti. Iltimos, biroz keyin qayta urinib ko\'ring.',
    },
    'not-found': {
      icon: AlertTriangle,
      defaultTitle: 'Sahifa topilmadi',
      defaultMessage: 'Siz qidirayotgan sahifa mavjud emas yoki o\'chirilgan.',
    },
    unauthorized: {
      icon: AlertTriangle,
      defaultTitle: 'Ruxsat berilmagan',
      defaultMessage: 'Bu sahifaga kirish uchun tizimga kiring.',
    },
  };

  const config = configs[type];
  const Icon = config.icon;

  return (
    <div className={`flex flex-col items-center justify-center text-center py-12 px-4 ${className}`}>
      <div className="w-16 h-16 rounded-full bg-error-light dark:bg-red-900/30 flex items-center justify-center text-error dark:text-red-400 mb-4">
        <Icon className="w-8 h-8" aria-hidden="true" />
      </div>
      <h3 className="text-heading-md font-semibold text-text-primary dark:text-white mb-2">
        {title || config.defaultTitle}
      </h3>
      <p className="text-body-md text-text-secondary dark:text-navy-400 max-w-sm mb-6">
        {message || config.defaultMessage}
      </p>
      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
        {onRetry && (
          <Button variant="primary" onClick={onRetry} leftIcon={<RefreshCw className="w-4 h-4" />} className="w-full sm:w-auto">
            Qayta urinish
          </Button>
        )}
        {onAction && (
          <Button variant="outline" onClick={onAction.onClick} className="w-full sm:w-auto">
            {onAction.label}
          </Button>
        )}
      </div>
    </div>
  );
}

export const NetworkError = ({ onRetry }: { onRetry: () => void }) => (
  <ErrorState type="network" onRetry={onRetry} />
);

export const ServerError = ({ onRetry }: { onRetry: () => void }) => (
  <ErrorState type="server" onRetry={onRetry} />
);

export const NotFoundError = ({ onAction }: { onAction?: { label: string; onClick: () => void } }) => (
  <ErrorState
    type="not-found"
    onAction={onAction || { label: 'Bosh sahifaga qaytish', onClick: () => window.location.href = '/' }}
  />
);

export const UnauthorizedError = ({ onLogin }: { onLogin: () => void }) => (
  <ErrorState
    type="unauthorized"
    onAction={{ label: 'Tizimga kirish', onClick: onLogin }}
  />
);