import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          timezone: string;
          created_at: string;
          updated_at: string;
          subscription_tier: string;
          subscription_expires_at: string | null;
        };
        Insert: {
          id?: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          timezone?: string;
          created_at?: string;
          updated_at?: string;
          subscription_tier?: string;
          subscription_expires_at?: string | null;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          timezone?: string;
          created_at?: string;
          updated_at?: string;
          subscription_tier?: string;
          subscription_expires_at?: string | null;
        };
      };
      habits: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string | null;
          category: string | null;
          color: string;
          icon: string;
          frequency_type: string;
          frequency_value: any;
          reminder_enabled: boolean;
          reminder_time: string | null;
          target_value: number;
          target_unit: string;
          is_active: boolean;
          created_at: string;
          updated_at: string;
          order_index: number;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          description?: string | null;
          category?: string | null;
          color?: string;
          icon?: string;
          frequency_type?: string;
          frequency_value?: any;
          reminder_enabled?: boolean;
          reminder_time?: string | null;
          target_value?: number;
          target_unit?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
          order_index?: number;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          description?: string | null;
          category?: string | null;
          color?: string;
          icon?: string;
          frequency_type?: string;
          frequency_value?: any;
          reminder_enabled?: boolean;
          reminder_time?: string | null;
          target_value?: number;
          target_unit?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
          order_index?: number;
        };
      };
      habit_completions: {
        Row: {
          id: string;
          habit_id: string;
          user_id: string;
          completed_at: string;
          completion_date: string;
          value: number;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          habit_id: string;
          user_id: string;
          completed_at?: string;
          completion_date: string;
          value?: number;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          habit_id?: string;
          user_id?: string;
          completed_at?: string;
          completion_date?: string;
          value?: number;
          notes?: string | null;
          created_at?: string;
        };
      };
      habit_streaks: {
        Row: {
          id: string;
          habit_id: string;
          user_id: string;
          current_streak: number;
          longest_streak: number;
          last_completion_date: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          habit_id: string;
          user_id: string;
          current_streak?: number;
          longest_streak?: number;
          last_completion_date?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          habit_id?: string;
          user_id?: string;
          current_streak?: number;
          longest_streak?: number;
          last_completion_date?: string | null;
          updated_at?: string;
        };
      };
    };
  };
};
