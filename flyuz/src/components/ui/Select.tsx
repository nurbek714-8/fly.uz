import { forwardRef, type SelectHTMLAttributes, useId, useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  options: SelectOption[];
  placeholder?: string;
  fullWidth?: boolean;
  searchable?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, hint, options, placeholder, fullWidth = true, className = '', id, ...props }, ref) => {
    const generatedId = useId();
    const selectId = id || generatedId;

    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label htmlFor={selectId} className="block text-body-sm font-medium text-text-secondary mb-1.5 dark:text-navy-300">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={`
              w-full px-4 py-3 pr-11 rounded-xl border transition-all duration-fast
              bg-white text-text-primary
              focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none
              disabled:bg-navy-50 disabled:cursor-not-allowed dark:disabled:bg-navy-800
              dark:bg-navy-800 dark:border-border-dark dark:text-white
              appearance-none
              ${error ? 'border-error focus:border-error focus:ring-error/20' : 'border-border'}
              ${className}
            `}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-navy-400 dark:text-navy-500">
            <ChevronDown className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>
        {error && (
          <p id={`${selectId}-error`} className="mt-1.5 text-body-sm text-error flex items-center gap-1" role="alert">
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={`${selectId}-hint`} className="mt-1.5 text-body-sm text-text-muted">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

interface MultiSelectProps {
  label?: string;
  error?: string;
  hint?: string;
  options: SelectOption[];
  selected: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  maxVisible?: number;
  fullWidth?: boolean;
}

export function MultiSelect({
  label,
  error,
  hint,
  options,
  selected,
  onChange,
  placeholder = 'Tanlang...',
  maxVisible = 3,
  fullWidth = true,
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (buttonRef.current && !buttonRef.current.contains(event.target as Node) &&
          listRef.current && !listRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOption = (value: string) => {
    const newSelected = selected.includes(value)
      ? selected.filter((v) => v !== value)
      : [...selected, value];
    onChange(newSelected);
  };

  const displayText = selected.length === 0
    ? placeholder
    : selected.length <= maxVisible
    ? options.filter((o) => selected.includes(o.value)).map((o) => o.label).join(', ')
    : `${selected.length} ta tanlangan`;

  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {label && (
        <label className="block text-body-sm font-medium text-text-secondary mb-1.5 dark:text-navy-300">
          {label}
        </label>
      )}
      <div className="relative">
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`
            w-full px-4 py-3 pr-11 rounded-xl border transition-all duration-fast
            bg-white text-left
            focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none
            ${error ? 'border-error focus:border-error focus:ring-error/20' : 'border-border'}
            ${selected.length > 0 ? 'text-text-primary' : 'text-text-muted'}
            dark:bg-navy-800 dark:border-border-dark dark:text-white
          `}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        >
          <span className="flex-1 truncate">{displayText}</span>
          <ChevronDown className={`w-5 h-5 text-navy-400 dark:text-navy-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>

        {isOpen && (
          <ul
            ref={listRef}
            className="absolute z-10 mt-1 w-full max-h-60 overflow-auto rounded-xl bg-white border border-border shadow-soft-lg dark:bg-navy-800 dark:border-border-dark"
            role="listbox"
            aria-multiselectable="true"
          >
            {options.map((option) => (
              <li
                key={option.value}
                role="option"
                aria-selected={selected.includes(option.value)}
                onClick={() => !option.disabled && toggleOption(option.value)}
                className={`
                  px-4 py-3 hover:bg-navy-50 dark:hover:bg-navy-700 cursor-pointer transition-colors
                  ${selected.includes(option.value) ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300' : ''}
                  ${option.disabled ? 'opacity-50 cursor-not-allowed' : ''}
                `}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={selected.includes(option.value)}
                    onChange={() => {}}
                    className="w-4 h-4 rounded border-border text-primary-600 focus:ring-primary-500"
                    disabled={option.disabled}
                    aria-hidden="true"
                  />
                  <span>{option.label}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      {error && (
        <p className="mt-1.5 text-body-sm text-error flex items-center gap-1" role="alert">
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
      {hint && !error && (
        <p className="mt-1.5 text-body-sm text-text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}