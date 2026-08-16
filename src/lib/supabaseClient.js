
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://cllqkuuksxbpvkinedfn.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNsbHFrdXVrc3hicHZraW5lZGZuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY5MTI0NDEsImV4cCI6MjA2MjQ4ODQ0MX0.hqSV9ZQtjA1T1nd05KPBf-DPt8AaQJ_D37w3BYM-tv4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
