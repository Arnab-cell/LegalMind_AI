// Temporary mock Supabase client until full integration is set up
import { createClient } from '@supabase/supabase-js';

// These will be replaced with actual Supabase credentials when integration is complete
const supabaseUrl = 'https://placeholder.supabase.co';
const supabaseKey = 'placeholder-key';

// Mock client for development
const mockClient = {
  auth: {
    signUp: async ({ email, password, options }: any) => {
      console.log('Mock signUp:', { email, options });
      return { data: { user: { id: '1', email, user_metadata: options?.data } }, error: null };
    },
    signInWithPassword: async ({ email, password }: any) => {
      console.log('Mock signIn:', { email });
      return { 
        data: { 
          user: { 
            id: '1', 
            email, 
            user_metadata: { 
              full_name: 'Demo User',
              law_firm: 'Demo Law Firm',
              practice_area: 'Corporate Law'
            } 
          } 
        }, 
        error: null 
      };
    },
    signOut: async () => {
      console.log('Mock signOut');
      return { error: null };
    },
    getSession: async () => {
      console.log('Mock getSession');
      return { data: { session: null }, error: null };
    },
    onAuthStateChange: (callback: any) => {
      console.log('Mock onAuthStateChange');
      return { data: { subscription: { unsubscribe: () => {} } } };
    }
  },
  from: (table: string) => ({
    insert: async (data: any) => {
      console.log(`Mock insert into ${table}:`, data);
      return { data, error: null };
    },
    select: (columns: string) => ({
      eq: (column: string, value: any) => ({
        order: (column: string, options: any) => ({
          limit: (count: number) => ({
            then: async (callback: any) => {
              console.log(`Mock select from ${table}`);
              return callback({ data: [], error: null });
            }
          })
        })
      })
    })
  })
};

export const supabase = mockClient as any;