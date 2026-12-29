import { redirect } from "next/navigation";

// หน้านี้เคยเป็นสำเนาของ /admin/bills ตอนนี้ใช้หน้าเดียว ลิงก์หรือบุ๊กมาร์กเดิมยังเปิดได้
export default function Page() {
    redirect("/admin/bills");
}
