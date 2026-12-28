const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// ส่ง Bearer token ด้วย เพราะ cookie เป็น SameSite=Lax จึงไม่ถูกส่งเมื่อหน้าเว็บกับ API อยู่คนละโดเมน
function getHeaders() {
    const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
    const headers: any = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
}

export interface StaffLog {
    id: number;
    staff_id: number;
    action: string;
    details: any;
    created_at: string;
    Staff?: {
        name: string;
        username: string;
    };
}

export const getStaffLogs = async (params: {
    page?: number;
    limit?: number;
    staffId?: number;
    action?: string;
}) => {
    const queryParams = new URLSearchParams();
    if (params.page) queryParams.append('page', params.page.toString());
    if (params.limit) queryParams.append('limit', params.limit.toString());
    if (params.staffId) queryParams.append('staffId', params.staffId.toString());
    if (params.action) queryParams.append('action', params.action);

    const res = await fetch(`${BASE_URL}/staff-logs?${queryParams.toString()}`, {
        headers: getHeaders(),
        credentials: 'include'
    });

    if (!res.ok) throw new Error('ดึงบันทึกบุคลากรไม่สำเร็จ');
    return res.json();
};
