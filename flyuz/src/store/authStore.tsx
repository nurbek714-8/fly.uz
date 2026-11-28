import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AuthState, User, LoginCredentials, RegisterData } from '../types';

interface AuthStore extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
  updateUser: (data: Partial<User>) => void;
  checkAuth: () => Promise<void>;
}

const MOCK_USERS: (User & { password: string })[] = [
  {
    id: '1',
    firstName: 'Test',
    lastName: 'User',
    email: 'test@flyuz.uz',
    phone: '+998901234567',
    password: 'password123',
    role: 'user',
    avatar: undefined,
    nationality: 'UZ',
    savedPassengers: [],
    paymentMethods: [],
    preferences: {
      language: 'uz',
      currency: 'UZS',
      notifications: {
        email: true,
        sms: true,
        push: true,
        priceAlerts: true,
        flightUpdates: true,
        promotions: false,
      },
      theme: 'system',
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
];

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (credentials) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const user = MOCK_USERS.find(
          (u) => u.email === credentials.email && u.password === credentials.password
        );

        if (!user) {
          set({ isLoading: false });
          throw new Error('Email yoki parol noto\'g\'ri');
        }

        const { password, ...userWithoutPassword } = user;
        const token = 'mock-jwt-token-' + Date.now();

        set({
          user: userWithoutPassword,
          token,
          isAuthenticated: true,
          isLoading: false,
        });
      },

      register: async (data) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (MOCK_USERS.some((u) => u.email === data.email)) {
          set({ isLoading: false });
          throw new Error('Bu email allaqachon ro\'yxatdan o\'tgan');
        }

        const newUser: User = {
          id: String(Date.now()),
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          role: 'user',
          savedPassengers: [],
          paymentMethods: [],
          preferences: {
            language: 'uz',
            currency: 'UZS',
            notifications: {
              email: true,
              sms: true,
              push: true,
              priceAlerts: true,
              flightUpdates: true,
              promotions: false,
            },
            theme: 'system',
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        MOCK_USERS.push({ ...newUser, password: data.password });

        const token = 'mock-jwt-token-' + Date.now();

        set({
          user: newUser,
          token,
          isAuthenticated: true,
          isLoading: false,
        });
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
      },

      setUser: (user) => {
        set({ user, isAuthenticated: !!user });
      },

      updateUser: (data) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, ...data, updatedAt: new Date().toISOString() } });
        }
      },

      checkAuth: async () => {
        const { token, isAuthenticated } = get();
        if (token && !isAuthenticated) {
          const user = MOCK_USERS.find((u) => `mock-jwt-token-${u.id}` === token);
          if (user) {
            const { password, ...userWithoutPassword } = user;
            set({ user: userWithoutPassword, isAuthenticated: true });
          } else {
            set({ token: null, isAuthenticated: false });
          }
        }
      },
    }),
    {
      name: 'flyuz-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);