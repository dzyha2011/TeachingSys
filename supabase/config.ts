import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
const supabaseServiceKey = import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY || '';

// 前端客户端 - 使用匿名密钥
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// 后端服务端客户端 - 使用服务角色密钥
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

export { supabaseUrl, supabaseAnonKey, supabaseServiceKey };