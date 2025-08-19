import { supabase } from '../../supabase/config';

// 导出supabase实例供其他模块使用
export { supabase };
import type { User, AuthResponse } from '../../shared/types';

export interface SignUpData {
  email: string;
  password: string;
  username: string;
  fullName: string;
  role?: 'student' | 'teacher' | 'admin';
}

export interface SignInData {
  email: string;
  password: string;
}

/**
 * 用户注册
 */
export async function signUp(data: SignUpData): Promise<AuthResponse> {
  try {
    // 1. 使用Supabase Auth注册用户
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    });

    if (authError) {
      return {
        success: false,
        error: authError.message,
      };
    }

    if (!authData.user) {
      return {
        success: false,
        error: '注册失败，请重试',
      };
    }

    // 2. 在users表中创建用户记录
    const { error: profileError } = await supabase
      .from('users')
      .insert({
        id: authData.user.id,
        email: data.email,
        username: data.username,
        full_name: data.fullName,
        role: data.role || 'student',
      });

    if (profileError) {
      // 如果创建用户记录失败，删除已创建的auth用户
      await supabase.auth.admin.deleteUser(authData.user.id);
      return {
        success: false,
        error: '创建用户资料失败：' + profileError.message,
      };
    }

    return {
      success: true,
      user: {
        id: authData.user.id,
        email: data.email,
        username: data.username,
        fullName: data.fullName,
        role: data.role || 'student',
        avatarUrl: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : '注册失败',
    };
  }
}

/**
 * 用户登录
 */
export async function signIn(data: SignInData): Promise<AuthResponse> {
  try {
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (authError) {
      return {
        success: false,
        error: authError.message,
      };
    }

    if (!authData.user) {
      return {
        success: false,
        error: '登录失败，请重试',
      };
    }

    // 获取用户详细信息
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', authData.user.id)
      .single();

    if (userError || !userData) {
      return {
        success: false,
        error: '获取用户信息失败',
      };
    }

    return {
      success: true,
      user: {
        id: userData.id,
        email: userData.email,
        username: userData.username,
        fullName: userData.full_name,
        role: userData.role,
        avatarUrl: userData.avatar_url,
        createdAt: userData.created_at,
        updatedAt: userData.updated_at,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : '登录失败',
    };
  }
}

/**
 * 用户登出
 */
export async function signOut(): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : '登出失败',
    };
  }
}

/**
 * 获取当前用户
 */
export async function getCurrentUser(): Promise<User | null> {
  try {
    const { data: { user: authUser } } = await supabase.auth.getUser();
    
    if (!authUser) {
      return null;
    }

    const { data: userData, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', authUser.id)
      .single();

    if (error || !userData) {
      return null;
    }

    return {
      id: userData.id,
      email: userData.email,
      username: userData.username,
      fullName: userData.full_name,
      role: userData.role,
      avatarUrl: userData.avatar_url,
      createdAt: userData.created_at,
      updatedAt: userData.updated_at,
    };
  } catch (error) {
    console.error('获取当前用户失败:', error);
    return null;
  }
}

/**
 * 更新用户资料
 */
export async function updateProfile(userId: string, updates: Partial<User>): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase
      .from('users')
      .update({
        username: updates.username,
        full_name: updates.fullName,
        avatar_url: updates.avatarUrl,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId);

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : '更新资料失败',
    };
  }
}