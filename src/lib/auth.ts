import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from './supabase';
import type { User as SupabaseUser, Session } from '@supabase/supabase-js';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  avatarUrl?: string;
  phone?: string;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  session: Session | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User) => void;
  initialize: () => Promise<void>;
  createUserProfile: (supabaseUser: SupabaseUser, session: Session) => Promise<User>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      session: null,
      isAuthenticated: false,
      isLoading: false,

      initialize: async () => {
        console.log('🚀 Initializing Supabase auth...');
        set({ isLoading: true });
        
        try {
          const { data: { session }, error } = await supabase.auth.getSession();
          
          if (error) {
            console.error('Error getting session:', error);
            set({ isLoading: false });
            return;
          }

          if (session?.user) {
            const user = await get().createUserProfile(session.user, session);
            set({
              user,
              session,
              isAuthenticated: true,
              isLoading: false,
            });
          } else {
            set({ isLoading: false });
          }
        } catch (error) {
          console.error('Initialize error:', error);
          set({ isLoading: false });
        }
      },

      createUserProfile: async (supabaseUser: SupabaseUser, session: Session): Promise<User> => {
        const { data: existingProfile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', supabaseUser.id)
          .single();

        if (existingProfile) {
          return {
            id: existingProfile.id,
            email: existingProfile.email,
            firstName: existingProfile.first_name || '',
            lastName: existingProfile.last_name || '',
            role: existingProfile.role || 'user',
            avatarUrl: existingProfile.avatar_url,
            createdAt: existingProfile.created_at,
          };
        }

        const newProfile = {
          id: supabaseUser.id,
          email: supabaseUser.email || '',
          first_name: supabaseUser.user_metadata?.first_name || supabaseUser.user_metadata?.full_name?.split(' ')[0] || '',
          last_name: supabaseUser.user_metadata?.last_name || supabaseUser.user_metadata?.full_name?.split(' ').slice(1).join(' ') || '',
          avatar_url: supabaseUser.user_metadata?.avatar_url || supabaseUser.user_metadata?.picture,
          role: 'user',
        };

        const { data: profile, error } = await supabase
          .from('profiles')
          .insert(newProfile)
          .select()
          .single();

        if (error) {
          console.error('Error creating profile:', error);
          return {
            id: supabaseUser.id,
            email: supabaseUser.email || '',
            firstName: newProfile.first_name,
            lastName: newProfile.last_name,
            role: 'user',
            avatarUrl: newProfile.avatar_url,
            createdAt: new Date().toISOString(),
          };
        }

        return {
          id: profile.id,
          email: profile.email,
          firstName: profile.first_name || '',
          lastName: profile.last_name || '',
          role: profile.role,
          avatarUrl: profile.avatar_url,
          createdAt: profile.created_at,
        };
      },

      login: async (email: string, password: string) => {
        console.log('🔐 Supabase login attempt for:', email);
        set({ isLoading: true });
        
        try {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

          if (error) {
            set({ isLoading: false });
            throw new Error(error.message);
          }

          if (data.user && data.session) {
            const user = await get().createUserProfile(data.user, data.session);
            console.log('✅ Supabase login successful:', user.email);
            set({
              user,
              session: data.session,
              isAuthenticated: true,
              isLoading: false,
            });
          }
        } catch (error: unknown) {
          console.error('❌ Supabase login failed:', error);
          set({ isLoading: false });
          const errorMessage = error instanceof Error ? error.message : 'فشل في تسجيل الدخول';
          throw new Error(errorMessage);
        }
      },

      register: async (userData) => {
        console.log('🔐 Supabase registration attempt for:', userData.email);
        set({ isLoading: true });
        
        try {
          const { data, error } = await supabase.auth.signUp({
            email: userData.email,
            password: userData.password,
            options: {
              data: {
                first_name: userData.firstName,
                last_name: userData.lastName,
              }
            }
          });

          if (error) {
            set({ isLoading: false });
            throw new Error(error.message);
          }

          if (data.user && data.session) {
            const user = await get().createUserProfile(data.user, data.session);
            console.log('✅ Supabase registration successful:', user.email);
            set({
              user,
              session: data.session,
              isAuthenticated: true,
              isLoading: false,
            });
          } else if (data.user && !data.session) {
            set({ isLoading: false });
            throw new Error('يرجى تأكيد الإيميل لإكمال التسجيل');
          }
        } catch (error: unknown) {
          console.error('❌ Supabase registration failed:', error);
          set({ isLoading: false });
          const errorMessage = error instanceof Error ? error.message : 'فشل في التسجيل';
          throw new Error(errorMessage);
        }
      },

      loginWithGoogle: async () => {
        console.log('🔐 Google login attempt...');
        set({ isLoading: true });
        
        try {
          const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            // لا تحدد redirectTo هنا - ليتم التعامل معه تلقائياً
          });

          if (error) {
            set({ isLoading: false });
            throw new Error(error.message);
          }

          console.log('🔄 Redirecting to Google...');
        } catch (error: unknown) {
          console.error('❌ Google login failed:', error);
          set({ isLoading: false });
          const errorMessage = error instanceof Error ? error.message : 'فشل في تسجيل الدخول بـ Google';
          throw new Error(errorMessage);
        }
      },

      logout: async () => {
        console.log('🚪 Logging out...');
        try {
          await supabase.auth.signOut();
          set({
            user: null,
            session: null,
            isAuthenticated: false,
            isLoading: false,
          });
          console.log('✅ Logout successful');
        } catch (error) {
          console.error('❌ Logout error:', error);
          set({
            user: null,
            session: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },

      setUser: (user: User) => {
        set({ user, isAuthenticated: true });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        session: state.session,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export const initializeAuth = async () => {
  const { initialize } = useAuthStore.getState();
  await initialize();
};

supabase.auth.onAuthStateChange(async (event, session) => {
  const { createUserProfile } = useAuthStore.getState();
  
  console.log('🔄 Auth state changed:', event, session?.user?.email);
  
  if (event === 'SIGNED_OUT' || !session) {
    useAuthStore.setState({
      user: null,
      session: null,
      isAuthenticated: false,
      isLoading: false,
    });
  } else if (event === 'SIGNED_IN' && session?.user) {
    try {
      const user = await createUserProfile(session.user, session);
      useAuthStore.setState({
        user,
        session,
        isAuthenticated: true,
        isLoading: false,
      });
      console.log('✅ User profile updated:', user.email);
    } catch (error) {
      console.error('❌ Error updating user profile:', error);
      const basicUser = {
        id: session.user.id,
        email: session.user.email || '',
        firstName: session.user.user_metadata?.first_name || session.user.user_metadata?.full_name?.split(' ')[0] || '',
        lastName: session.user.user_metadata?.last_name || session.user.user_metadata?.full_name?.split(' ').slice(1).join(' ') || '',
        role: 'user',
        avatarUrl: session.user.user_metadata?.avatar_url || session.user.user_metadata?.picture,
        createdAt: new Date().toISOString(),
      };
      
      useAuthStore.setState({
        user: basicUser,
        session,
        isAuthenticated: true,
        isLoading: false,
      });
    }
  } else if (event === 'TOKEN_REFRESHED' && session) {
    useAuthStore.setState({
      session,
    });
  }
});
