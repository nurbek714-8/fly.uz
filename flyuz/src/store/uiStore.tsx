import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { createContext, useContext, type ReactNode, useEffect } from 'react';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}

interface UIState {
  toasts: Toast[];
  mobileMenuOpen: boolean;
  searchModalOpen: boolean;
  language: 'uz' | 'ru' | 'en';
  currency: 'UZS' | 'USD' | 'EUR';
  theme: 'light' | 'dark' | 'system';
  sidebarOpen: boolean;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setSearchModalOpen: (open: boolean) => void;
  setLanguage: (lang: 'uz' | 'ru' | 'en') => void;
  setCurrency: (currency: 'UZS' | 'USD' | 'EUR') => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      toasts: [],
      mobileMenuOpen: false,
      searchModalOpen: false,
      language: 'uz',
      currency: 'UZS',
      theme: 'system',
      sidebarOpen: false,

      addToast: (toast) => {
        const id = Date.now().toString();
        set((state) => ({
          toasts: [...state.toasts, { ...toast, id }],
        }));
        if (toast.duration !== 0) {
          setTimeout(() => {
            set((state) => ({
              toasts: state.toasts.filter((t) => t.id !== id),
            }));
          }, toast.duration || 4000);
        }
      },

      removeToast: (id) => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      },

      setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
      setSearchModalOpen: (open) => set({ searchModalOpen: open }),
      setLanguage: (language) => set({ language }),
      setCurrency: (currency) => set({ currency }),
      setTheme: (theme) => set({ theme }),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
    }),
    {
      name: 'flyuz-ui',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        language: state.language,
        currency: state.currency,
        theme: state.theme,
      }),
    }
  )
);

interface UIContextType {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

const UIContext = createContext<UIContextType | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const { toasts, addToast, removeToast } = useUIStore();

  useEffect(() => {
    const savedTheme = localStorage.getItem('flyuz-ui');
    if (savedTheme) {
      try {
        const parsed = JSON.parse(savedTheme);
        if (parsed.state?.theme) {
          document.documentElement.classList.toggle('dark', parsed.state.theme === 'dark');
        }
      } catch {}
    }
  }, []);

  return (
    <UIContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
}