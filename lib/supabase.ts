
import { createClient } from '@supabase/supabase-js'

// ต้องตั้งใน .env (ดู README) ไม่มีค่าสำรองไปยังโปรเจกต์ Supabase cloud เดิมที่ลบไปแล้ว
const rawSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '/'
// ตั้งเป็น "/" ได้ = ใช้โดเมนเดียวกับหน้าเว็บ (เช่น self-host ผ่าน nginx ที่มี /rest/v1) ไม่ต้อง build ใหม่เมื่อเปลี่ยนที่อยู่
const supabaseUrl = rawSupabaseUrl.startsWith('/')
  ? (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:8000')
  : rawSupabaseUrl
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
