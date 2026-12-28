import { compressImage } from '@/lib/utils/image';

const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
const API_URL = rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl}/api`;

// อัปโหลดผ่าน backend (POST /api/uploads) แทน Supabase Storage ที่มือถือไม่มี
// folder ยังรับไว้ให้ผู้เรียกเดิม แต่ backend เก็บทุกรูปไว้ที่เดียว
export async function uploadImage(file: File, _folder: string = 'general'): Promise<string> {
    try {
        const compressed = await compressImage(file, { maxWidth: 800, quality: 0.7 });
        const form = new FormData();
        form.append('file', compressed);

        const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
        const res = await fetch(`${API_URL}/uploads`, {
            method: 'POST',
            credentials: 'include',
            headers: token ? { Authorization: `Bearer ${token}` } : {},
            body: form,
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.message || 'อัปโหลดรูปไม่สำเร็จ');
        }
        const { url } = await res.json();
        // url เป็น /api/uploads/... ถ้า API อยู่คนละโดเมน (เช่น Vercel) ต้องเติมโดเมนของ API ให้รูปแสดงได้
        return API_URL.startsWith('http') ? new URL(url, API_URL).toString() : url;
    } catch (error) {
        console.error('อัปโหลดรูปไม่สำเร็จ:', error);
        throw error;
    }
}

export const uploadProductImage = (file: File) => uploadImage(file, 'products');
