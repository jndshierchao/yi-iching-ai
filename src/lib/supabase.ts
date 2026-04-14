import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface DivinationRecord {
  id?: string;
  user_id: string;
  question: string;
  hexagram_name: string;
  hexagram_id: number;
  gua_ci: string;
  wuxing: string;
  yao_pattern: string;
  moving_yao: string;
  ai_interpretation: string;
  created_at?: string;
}

export async function saveDivination(record: Omit<DivinationRecord, 'id' | 'created_at'>) {
  if (!supabase) {
    console.warn('Supabase not configured, skipping save');
    return null;
  }

  const { data, error } = await supabase
    .from('divinations')
    .insert([record])
    .select()
    .single();

  if (error) {
    console.error('Error saving divination:', error);
    throw error;
  }

  return data;
}

export async function getDivinationHistory(userId: string, limit = 20) {
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from('divinations')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching history:', error);
    return [];
  }

  return data || [];
}
