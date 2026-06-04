import { create } from 'zustand';

export type UserRole = 'patient' | 'doctor';

interface UserProfile {
  uid: string;
  email: string;
  role: UserRole;
  displayName?: string;
  verificationStatus?: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

interface AuthState {
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,

  login: async (email: string, password: string) => {
    set({ loading: true, error: null });
    
    // Mock login - just simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password.length >= 6) {
          const mockUser: UserProfile = {
            uid: 'mock-user-123',
            email,
            role: 'patient',
            createdAt: new Date().toISOString(),
          };
          set({ user: mockUser, loading: false });
          resolve();
        } else {
          set({ error: 'Invalid credentials', loading: false });
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  },

  register: async (email: string, password: string, role: UserRole) => {
    set({ loading: true, error: null });
    
    // Mock register
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password.length >= 6) {
          const mockUser: UserProfile = {
            uid: 'mock-user-123',
            email,
            role,
            verificationStatus: role === 'doctor' ? 'pending' : 'approved',
            createdAt: new Date().toISOString(),
          };
          set({ user: mockUser, loading: false });
          resolve();
        } else {
          set({ error: 'Invalid data', loading: false });
          reject(new Error('Invalid data'));
        }
      }, 1000);
    });
  },

  logout: () => {
    set({ user: null });
  },

  clearError: () => set({ error: null }),
}));