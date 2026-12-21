import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';

// یہاں اپنے Supabase پروجیکٹ کی تفصیلات شامل کریں
const SUPABASE_URL = 'YOUR_SUPABASE_PROJECT_URL_HERE';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: {
      getItem: async (key) => {
        const value = await SecureStore.getItemAsync(key);
        return value || null;
      },
      setItem: async (key, value) => {
        await SecureStore.setItemAsync(key, value);
      },
      removeItem: async (key) => {
        await SecureStore.deleteItemAsync(key);
      },
    },
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
