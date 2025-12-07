import { supabase } from './supabase';

// Development configuration
const DEV_MODE = true;
const DEV_USER = {
  id: '123e4567-e89b-12d3-a456-426614174000',
  email: 'dev@example.com',
  role: 'admin'
};

interface AuthResult {
  success: boolean;
  error?: string;
  user?: any;
  role?: string;
}

export const handleSignup = async (
  email: string,
  password: string,
  username: string,
  isSuperAdmin: boolean = false
): Promise<AuthResult> => {
  if (DEV_MODE) {
    return {
      success: true,
      user: DEV_USER,
      role: isSuperAdmin ? 'admin' : 'user'
    };
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
          role: isSuperAdmin ? 'admin' : 'user'
        }
      }
    });

    if (error) throw error;
    if (!data.user) throw new Error('No user data returned');

    return {
      success: true,
      user: data.user,
      role: isSuperAdmin ? 'admin' : 'user'
    };
  } catch (error: any) {
    console.error('Signup error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

export const handleLogin = async (
  email: string, 
  password: string,
  isSuperAdmin: boolean = false
): Promise<AuthResult> => {
  if (DEV_MODE) {
    return {
      success: true,
      user: DEV_USER,
      role: isSuperAdmin ? 'admin' : 'user'
    };
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;
    if (!data.user) throw new Error('No user data returned');

    // Get user role from profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .single();

    // Verify super admin access if requested
    if (isSuperAdmin && profile?.role !== 'admin') {
      throw new Error('Super admin access required');
    }

    return {
      success: true,
      user: data.user,
      role: profile?.role || 'user'
    };
  } catch (error: any) {
    console.error('Login error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

export const handleSignOut = async () => {
  if (DEV_MODE) {
    return { success: true };
  }

  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { success: true };
  } catch (error: any) {
    console.error('Signout error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};