import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ixopmagvxyykplbdljch.supabase.co'
const supabaseAnonKey = 'sb_publishable_6Y7SKY0tC2fPtnW6yFv0fw_D4SjgH6k'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)