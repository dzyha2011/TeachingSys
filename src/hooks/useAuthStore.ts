import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../../shared/types';
import { signIn, signUp, signOut, getCurrentUser, updateProfile } from '../lib/auth';
import type { SignInData, SignUpData } from '../lib/auth';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  
  // Actions
  login: (data: SignInData) => Promise<{ success: boolean; error?: string }>;
  register: (data: SignUpData) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  initializeAuth: () => Promise<void>;
  updateUserProfile: (updates: Partial<User>) => Promise<{ success: boolean; error?: string }>;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      isAuthenticated: false,

      login: async (data: SignInData) => {
        set({ isLoading: true });
        try {
          const result = await signIn(data);
          if (result.success && result.user) {
            set({ 
              user: result.user, 
              isAuthenticated: true, 
              isLoading: false 
            });
            return { success: true };
          } else {
            set({ isLoading: false });
            return { 
              success: false, 
              error: result.error || '登录失败' 
            };
          }
        } catch (error) {
          set({ isLoading: false });
          return { 
            success: false, 
            error: error instanceof Error ? error.message : '登录失败' 
          };
        }
      },

      register: async (data: SignUpData) => {
        set({ isLoading: true });
        try {
          const result = await signUp(data);
          if (result.success && result.user) {
            set({ 
              user: result.user, 
              isAuthenticated: true, 
              isLoading: false 
            });
            return { success: true };
          } else {
            set({ isLoading: false });
            return { 
              success: false, 
              error: result.error || '注册失败' 
            };
          }
        } catch (error) {
          set({ isLoading: false });
          return { 
            success: false, 
            error: error instanceof Error ? error.message : '注册失败' 
          };
        }
      },

      logout: async () => {
        set({ isLoading: true });
        try {
          await signOut();
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false 
          });
        } catch (error) {
          console.error('登出失败:', error);
          set({ isLoading: false });
        }
      },

      initializeAuth: async () => {
        set({ isLoading: true });
        try {
          const user = await getCurrentUser();
          set({ 
            user, 
            isAuthenticated: !!user, 
            isLoading: false 
          });
        } catch (error) {
          console.error('初始化认证失败:', error);
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false 
          });
        }
      },

      updateUserProfile: async (updates: Partial<User>) => {
        const { user } = get();
        if (!user) {
          return { success: false, error: '用户未登录' };
        }

        set({ isLoading: true });
        try {
          const result = await updateProfile(user.id, updates);
          if (result.success) {
            const updatedUser = { ...user, ...updates };
            set({ 
              user: updatedUser, 
              isLoading: false 
            });
            return { success: true };
          } else {
            set({ isLoading: false });
            return { 
              success: false, 
              error: result.error || '更新资料失败' 
            };
          }
        } catch (error) {
          set({ isLoading: false });
          return { 
            success: false, 
            error: error instanceof Error ? error.message : '更新资料失败' 
          };
        }
      },

      setUser: (user: User | null) => {
        set({ user, isAuthenticated: !!user });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);