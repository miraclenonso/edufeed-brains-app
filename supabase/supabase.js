import 'react-native-url-polyfill/auto'
import { createClient } from '@supabase/supabase-js'
import AsyncStorage from "@react-native-async-storage/async-storage";

const supabaseUrl = 'https://kjhusfsyryvxsggssymc.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtqaHVzZnN5cnl2eHNnZ3NzeW1jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk4NTIxNjEsImV4cCI6MjA2NTQyODE2MX0.qRg36RzapyIeyHCFk73k5mh88njXipY5ovEhHuVfh90'

const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export default supabase